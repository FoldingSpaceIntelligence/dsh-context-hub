/**
 * Local client for the Agent Context Hub read-only member view.
 *
 * One gateway session is kept in a private (0600) file outside company ledgers.
 * A Feishu-authenticated human bearer never goes to the browser UI. The hub's
 * current phase intentionally gives every authenticated reader in a network
 * access to all organization graphs and shared context; this client is read-only.
 */
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { randomBytes } from 'node:crypto'

const LOOPBACK = new Set(['localhost', '127.0.0.1', '::1', '[::1]'])

export function normalizeHubEndpoint(raw) {
  const value = String(raw || '').trim()
  if (!value) throw new Error('请填写 Context Hub 网关地址')
  if (value.length > 500) throw new Error('Context Hub 地址过长')
  let url
  try { url = new URL(value) } catch { throw new Error('Context Hub 地址不是有效 URL') }
  if (url.username || url.password) throw new Error('地址不能包含用户名或密码')
  if (url.search || url.hash) throw new Error('地址不能包含查询参数或片段')
  if (url.protocol !== 'https:' && !(url.protocol === 'http:' && LOOPBACK.has(url.hostname))) {
    throw new Error('Context Hub 地址必须是 HTTPS；本机调试可用 http://127.0.0.1 或 http://localhost')
  }
  url.pathname = url.pathname.replace(/\/+$/, '')
  return url.toString().replace(/\/+$/, '')
}

export function hubSessionFile(config = {}) {
  return path.resolve(config?.contextHubSessionFile || path.join(os.homedir(), '.dsh', 'agent-context-hub', 'viewer-session.json'))
}

function cleanErrorMessage(error) {
  return String(error?.message || error || '未知错误').replace(/Bearer\s+\S+/gi, 'Bearer [redacted]').slice(0, 500)
}

function text(value, limit) {
  return typeof value === 'string' ? value.slice(0, limit) : ''
}

function sanitizePerson(value) {
  if (!value || typeof value !== 'object') return null
  return {
    id: text(value.id, 100), kind: 'human', name: text(value.name, 120),
    identityProvider: value.identityProvider === 'feishu' ? 'feishu' : value.identityProvider === 'feishu-dev' ? 'feishu-dev' : '',
    identityLinked: Boolean(value.identityLinked), verified: text(value.verified, 60),
    memberships: Array.isArray(value.memberships) ? value.memberships.slice(0, 50).map(m => ({
      organizationId: text(m.organizationId, 100), role: text(m.role, 40), title: text(m.title, 120),
      departmentId: m.departmentId ? text(m.departmentId, 100) : null, managerId: m.managerId ? text(m.managerId, 100) : null,
      status: text(m.status, 40),
    })) : [],
  }
}

function sanitizeNetwork(value) {
  if (!value || typeof value !== 'object' || !value.id) return null
  return { id: text(value.id, 100), name: text(value.name, 120), joinPolicy: text(value.joinPolicy, 40), createdAt: text(value.createdAt, 40) }
}

function sanitizeOrganizations(raw) {
  if (!Array.isArray(raw)) return []
  return raw.slice(0, 50).map(view => {
    const org = view?.organization || {}
    const depts = Array.isArray(view?.departments) ? view.departments : []
    const people = Array.isArray(view?.people) ? view.people : []
    return {
      organization: { id: text(org.id, 100), name: text(org.name, 120), about: text(org.about, 1000), networkRole: text(org.networkRole, 30) },
      departments: depts.slice(0, 300).map(d => ({ id: text(d.id, 100), name: text(d.name, 120), parentId: d.parentId ? text(d.parentId, 100) : null, organizationId: text(d.organizationId, 100) })),
      people: people.slice(0, 500).map(p => ({
        id: text(p.id, 100), name: text(p.name, 120), identityProvider: text(p.identityProvider, 40),
        identityLinked: Boolean(p.identityLinked),
        membership: p.membership ? {
          organizationId: text(p.membership.organizationId, 100), role: text(p.membership.role, 40), title: text(p.membership.title, 120),
          departmentId: p.membership.departmentId ? text(p.membership.departmentId, 100) : null,
          managerId: p.membership.managerId ? text(p.membership.managerId, 100) : null, status: text(p.membership.status, 40),
        } : null,
      })),
      bots: (Array.isArray(view?.bots) ? view.bots : []).slice(0, 100).map(b => ({
        id: text(b.id, 100), name: text(b.name, 120), provider: text(b.provider, 40), source: text(b.source, 80),
        externalAppId: text(b.externalAppId, 120), ownerPersonId: text(b.ownerPersonId, 100), status: text(b.status, 40),
      })),
      devices: (Array.isArray(view?.devices) ? view.devices : []).slice(0, 200).map(d => ({
        id: text(d.id, 100), deviceId: text(d.deviceId, 100), name: text(d.name, 120), ownerPersonId: text(d.ownerPersonId, 100),
        organizationId: text(d.organizationId, 100), joinMethod: text(d.joinMethod, 60), status: text(d.status, 40),
      })),
    }
  })
}

function sanitizeItems(raw) {
  if (!Array.isArray(raw)) return []
  return raw.slice(-300).map(item => ({
    id: text(item?.id, 100), key: text(item?.key, 100), kind: text(item?.kind, 40), title: text(item?.title, 300),
    content: text(item?.content, 6000), tags: Array.isArray(item?.tags) ? item.tags.slice(0, 20).map(tag => text(tag, 60)) : [],
    sourceMemberId: text(item?.sourceMemberId, 100), updatedAt: text(item?.updatedAt, 50), createdAt: text(item?.createdAt, 50),
  }))
}

export function createHubViewer({ credentialsFile, fetchImpl = fetch, timeoutMs = 15000 } = {}) {
  const file = credentialsFile ? path.resolve(credentialsFile) : hubSessionFile()
  let state = { version: 1, session: null }
  try {
    const parsed = JSON.parse(fs.readFileSync(file, 'utf8'))
    if (parsed?.version === 1 && parsed.session && typeof parsed.session.token === 'string') state.session = parsed.session
  } catch (error) { if (error?.code !== 'ENOENT') state.loadError = cleanErrorMessage(error) }
  let pending = null
  let snapshot = null
  let lastRefresh = null
  let lastError = ''

  const write = () => {
    fs.mkdirSync(path.dirname(file), { recursive: true, mode: 0o700 })
    const temporary = `${file}.${process.pid}.${randomBytes(4).toString('hex')}.tmp`
    fs.writeFileSync(temporary, `${JSON.stringify(state, null, 2)}\n`, { mode: 0o600, flag: 'wx' })
    fs.renameSync(temporary, file)
  }

  async function request(endpoint, pathname, { method = 'GET', body, token } = {}) {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), timeoutMs)
    try {
      const response = await fetchImpl(`${endpoint}${pathname}`, {
        method, signal: controller.signal,
        headers: { accept: 'application/json', ...(body !== undefined ? { 'content-type': 'application/json' } : {}), ...(token ? { authorization: `Bearer ${token}` } : {}) },
        ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
      })
      const raw = await response.text()
      if (raw.length > 4 * 1024 * 1024) throw new Error('Context Hub 响应过大')
      let parsed = null
      try { parsed = raw ? JSON.parse(raw) : {} } catch { throw new Error(`Context Hub 返回非 JSON（HTTP ${response.status}）`) }
      if (!response.ok || parsed?.ok === false) throw new Error(parsed?.error || `Context Hub HTTP ${response.status}`)
      return parsed
    } catch (error) {
      if (error?.name === 'AbortError') throw new Error('Context Hub 请求超时')
      throw error
    } finally { clearTimeout(timer) }
  }

  async function ensureGateway(endpoint) {
    let health
    try { health = await request(endpoint, '/v1/health') } catch (error) { throw new Error(`该入口不是 Agent Context Hub 或服务不可用：${cleanErrorMessage(error)}`) }
    if (!health.ok || health.service !== 'unified-context-gateway') throw new Error('该入口不是 Agent Context Hub')
    const [major = 0, minor = 0] = String(health.version || '0').split('.').map(Number)
    if (!(major >= 1 || (major === 0 && minor >= 4))) throw new Error('这个 Context Hub 版本过旧；需要 v0.4.0 或更新版本才支持飞书成员登录')
    if (!health.auth?.configured) throw new Error('这个 Context Hub 还没有配置飞书登录')
    return health
  }

  function publicState(extra = {}) {
    const session = state.session
    return {
      joined: Boolean(session?.token), endpoint: session?.endpoint || pending?.endpoint || '', network: session?.network || null,
      person: session?.person || null, joinedAt: session?.joinedAt || null, provider: session?.provider || null,
      pending: pending ? { flowId: pending.flowId, verificationUrl: pending.verificationUrl, userCode: pending.userCode, provider: pending.provider, expiresAt: pending.expiresAt } : null,
      snapshot: session?.token ? snapshot : null, lastRefresh: session?.token ? lastRefresh : null,
      lastError: lastError || state.loadError || '', ...extra,
    }
  }

  async function discover(endpointInput) {
    const endpoint = normalizeHubEndpoint(endpointInput)
    await ensureGateway(endpoint)
    const result = await request(endpoint, '/v1/networks')
    if (!Array.isArray(result.networks)) throw new Error('Context Hub 没有返回网络列表')
    return { endpoint, networks: result.networks.slice(0, 100).map(n => ({
      id: text(n.id, 100), name: text(n.name, 120),
      counts: { organizations: Number(n.counts?.organizations) || 0, people: Number(n.counts?.people) || 0, sharedItems: Number(n.counts?.sharedItems) || 0 },
    })).filter(n => n.id) }
  }

  async function begin(endpointInput, networkId) {
    if (state.session?.token) throw new Error('已登录一个 Context Hub；切换前请先退出当前登录')
    const discovered = await discover(endpointInput)
    let chosenId = networkId ? String(networkId) : ''
    if (!chosenId) {
      if (discovered.networks.length === 0) throw new Error('这个 Context Hub 还没有创建任何网络')
      if (discovered.networks.length > 1) throw new Error('这个 Context Hub 有多个网络，请先选择一个网络')
      chosenId = discovered.networks[0].id
    }
    if (!discovered.networks.some(n => n.id === chosenId)) throw new Error('所选网络不存在或已被移除')
    lastError = ''
    let started
    try {
      started = await request(discovered.endpoint, '/v1/auth/feishu/start', { method: 'POST', body: { action: 'login', networkId: chosenId } })
      if (!started.flowId || !started.verificationUrl) throw new Error('Context Hub 没有返回登录流程')
      const authUrl = new URL(started.verificationUrl)
      const sameOrigin = authUrl.origin === new URL(discovered.endpoint).origin
      if (authUrl.protocol !== 'https:' && !(authUrl.protocol === 'http:' && sameOrigin && LOOPBACK.has(authUrl.hostname))) throw new Error('Context Hub 返回了不安全的飞书登录链接')
      const expiresIn = Math.max(60, Math.min(1800, Number(started.expiresIn) || 600))
      pending = { endpoint: discovered.endpoint, flowId: started.flowId, verificationUrl: String(started.verificationUrl), userCode: String(started.userCode || ''), provider: started.provider || 'feishu', expiresAt: Date.now() + expiresIn * 1000 }
    } catch (error) {
      lastError = cleanErrorMessage(error)
      throw error
    }
    return publicState({ started: true })
  }

  async function poll() {
    if (!pending) throw new Error('没有进行中的飞书登录，请重新发起')
    const result = await request(pending.endpoint, `/v1/auth/feishu/login/poll?flowId=${encodeURIComponent(pending.flowId)}`)
    if (result.status === 'pending') return publicState({ authStatus: 'pending' })
    if (result.status !== 'approved') { pending = null; return publicState({ authStatus: result.status || 'expired' }) }
    if (typeof result.token !== 'string' || !/^ucn_[\w-]{20,}$/.test(result.token)) throw new Error('Context Hub 的登录回执无效')
    const network = sanitizeNetwork(result.network)
    const person = sanitizePerson(result.person || result.member)
    if (!network?.id || !person?.id) throw new Error('Context Hub 没有返回完整的登录身份')
    state.session = { endpoint: pending.endpoint, token: result.token, network, person, provider: result.authMethod || pending.provider, joinedAt: new Date().toISOString() }
    pending = null; snapshot = null; lastRefresh = null; lastError = ''
    write()
    return publicState({ authStatus: 'joined' })
  }

  async function refresh() {
    const session = state.session
    if (!session?.token) throw new Error('尚未登录 Context Hub')
    try {
      const [organizationsResult, contextResult] = await Promise.all([
        request(session.endpoint, '/v1/organizations', { token: session.token }),
        request(session.endpoint, '/v1/context', { token: session.token }),
      ])
      snapshot = { organizations: sanitizeOrganizations(organizationsResult.organizations), items: sanitizeItems(contextResult.items) }
      lastRefresh = new Date().toISOString(); lastError = ''
      return publicState({ refreshed: true })
    } catch (error) {
      lastError = cleanErrorMessage(error)
      if (/valid network bearer|HTTP 401/i.test(lastError)) lastError = '登录状态已失效；请退出后重新用飞书登录。'
      throw error
    }
  }

  function disconnect() {
    pending = null; snapshot = null; lastRefresh = null; lastError = ''
    state = { version: 1, session: null }
    write()
    return publicState()
  }

  function status() { return publicState() }

  return { file, status, discover, begin, poll, refresh, disconnect }
}
