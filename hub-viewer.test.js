import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { createHubViewer, normalizeHubEndpoint } from './hub-viewer.js'

const TOKEN = `ucn_${'a'.repeat(32)}`

function fakeHub(options = {}) {
  const state = { approved: false }
  const calls = []
  const networks = options.networks || [{ id: 'net_abcd1234', name: 'Partner Network', joinPolicy: 'invite-only', createdAt: '2026-12-19T00:00:00.000Z', counts: { organizations: 1, people: 2, sharedItems: 3 } }]
  const fetchImpl = async (rawUrl, init = {}) => {
    const url = new URL(rawUrl)
    const method = init.method || 'GET'
    const headers = init.headers || {}
    const body = init.body ? JSON.parse(init.body) : undefined
    calls.push({ pathname: url.pathname, method, headers, body })
    const reply = (status, value) => new Response(JSON.stringify(value), { status, headers: { 'content-type': 'application/json' } })
    if (url.pathname === '/v1/health') return reply(200, { ok: true, service: 'unified-context-gateway', version: options.version || '0.4.0', auth: { provider: 'feishu', configured: true, mode: 'feishu-oauth' } })
    if (url.pathname === '/v1/networks') return reply(200, { ok: true, networks })
    if (url.pathname === '/v1/auth/feishu/start' && method === 'POST') {
      assert.equal(body.action, 'login')
      assert.equal(body.networkId, networks[0].id)
      return reply(200, { ok: true, flowId: 'flow_viewer_1', userCode: 'ABCD1234', verificationUrl: `${url.origin}/auth/feishu/authorize?state=flow_viewer_1`, expiresIn: 600, pollIntervalSec: 2, provider: 'feishu' })
    }
    if (url.pathname === '/v1/auth/feishu/login/poll') {
      if (!state.approved) return reply(200, { ok: true, status: 'pending', expiresIn: 590 })
      return reply(200, { ok: true, status: 'approved', token: TOKEN, network: { id: networks[0].id, name: networks[0].name, joinPolicy: 'invite-only', createdAt: networks[0].createdAt }, person: { id: 'hum_reader1', kind: 'human', name: 'Feishu Reader', identityProvider: 'feishu', identityLinked: true, verified: 'feishu-oauth', memberships: [] }, authMethod: 'feishu-oauth' })
    }
    if (url.pathname === '/v1/organizations') {
      assert.equal(headers.authorization, `Bearer ${TOKEN}`)
      return reply(200, { ok: true, organizations: [{
        organization: { id: 'org_1', name: 'Alpha Co', about: 'Builds tools', networkRole: 'admin', tokenHash: 'drop' },
        departments: [{ id: 'dep_1', organizationId: 'org_1', name: 'Engineering', parentId: null }],
        people: [{ id: 'hum_1', name: 'Alice', identityProvider: 'feishu', identityLinked: true, identityHash: 'drop', membership: { organizationId: 'org_1', role: 'owner', title: 'CEO', departmentId: 'dep_1', managerId: null, status: 'active' } }],
        bots: [{ id: 'bot_1', organizationId: 'org_1', name: 'Alpha Bot', provider: 'feishu', source: 'dsh-feishu-plugin', externalAppId: 'cli_test', ownerPersonId: 'hum_1', status: 'active', tokenHash: 'drop' }],
        devices: [{ id: 'dev_1', deviceId: 'badge-1', name: 'Alice Badge', ownerPersonId: 'hum_1', organizationId: 'org_1', joinMethod: 'feishu-oauth', status: 'active', tokenHash: 'drop' }],
      }] })
    }
    if (url.pathname === '/v1/context') {
      assert.equal(headers.authorization, `Bearer ${TOKEN}`)
      return reply(200, { ok: true, items: [{ id: 'ctx_1', key: 'profile', kind: 'profile', title: 'Alpha Co', content: 'Public company goal', tags: ['agent-company'], sourceMemberId: 'org_1', updatedAt: '2026-12-19T00:00:00.000Z', internal: 'drop' }] })
    }
    return reply(404, { ok: false, error: 'not found' })
  }
  return { fetchImpl, calls, state }
}

function temporaryViewer(t, hub) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'dsh-context-viewer-'))
  t.after(() => { assert.match(path.basename(root), /^dsh-context-viewer-/); fs.rmSync(root, { recursive: true, force: true }) })
  const credentialsFile = path.join(root, 'private', 'viewer-session.json')
  return { root, credentialsFile, viewer: createHubViewer({ credentialsFile, fetchImpl: hub.fetchImpl }) }
}

test('viewer endpoints require HTTPS except loopback and reject credentials or query fragments', () => {
  assert.equal(normalizeHubEndpoint('https://context.example/'), 'https://context.example')
  assert.equal(normalizeHubEndpoint('http://127.0.0.1:8787/'), 'http://127.0.0.1:8787')
  assert.equal(normalizeHubEndpoint('http://localhost:8787/hub/'), 'http://localhost:8787/hub')
  for (const value of ['', 'file:///etc/passwd', 'http://context.example', 'https://user:pass@example.com', 'https://example.com/?token=x', 'https://example.com/#x']) {
    assert.throws(() => normalizeHubEndpoint(value))
  }
})

test('viewer discovers networks, completes Feishu login, reads organization/context without exposing its bearer', async t => {
  const hub = fakeHub()
  const { viewer, credentialsFile } = temporaryViewer(t, hub)
  const discovered = await viewer.discover('https://context.example/')
  assert.equal(discovered.networks.length, 1)
  assert.equal(discovered.networks[0].id, 'net_abcd1234')
  const begin = await viewer.begin('https://context.example/', discovered.networks[0].id)
  assert.equal(begin.joined, false)
  assert.equal(begin.pending.provider, 'feishu')
  assert.match(begin.pending.verificationUrl, /^https:\/\/context\.example\/auth\/feishu\/authorize/)
  assert.equal('token' in begin, false)
  assert.equal(JSON.stringify(begin).includes(TOKEN), false)
  assert.equal((await viewer.poll()).authStatus, 'pending')
  hub.state.approved = true
  const joined = await viewer.poll()
  assert.equal(joined.authStatus, 'joined')
  assert.equal(joined.joined, true)
  assert.equal(joined.person.name, 'Feishu Reader')
  assert.equal(joined.network.name, 'Partner Network')
  assert.equal(JSON.stringify(joined).includes(TOKEN), false, 'the UI contract never includes the bearer')
  assert.equal(fs.statSync(credentialsFile).mode & 0o077, 0, 'local viewer credential file is owner-only')
  assert.equal(fs.readFileSync(credentialsFile, 'utf8').includes(TOKEN), true, 'the session token is kept only in the private local file')
  assert.equal((await viewer.status()).joined, true)
  assert.equal((await viewer.status()).snapshot, null)

  const refreshed = await viewer.refresh()
  assert.equal(refreshed.refreshed, true)
  assert.equal(refreshed.snapshot.organizations.length, 1)
  assert.equal(refreshed.snapshot.organizations[0].people[0].name, 'Alice')
  assert.equal(refreshed.snapshot.organizations[0].bots[0].source, 'dsh-feishu-plugin')
  assert.equal(refreshed.snapshot.items[0].content, 'Public company goal')
  const serialized = JSON.stringify(refreshed)
  for (const dropped of ['tokenHash', 'identityHash', 'internal', TOKEN]) assert.equal(serialized.includes(dropped), false, `${dropped} is not sent to the UI`)
  const organizationCall = hub.calls.find(call => call.pathname === '/v1/organizations')
  assert.equal(organizationCall.headers.authorization, `Bearer ${TOKEN}`)
  assert.equal(JSON.stringify(refreshed).includes('Alpha Co'), true)
  const disconnected = viewer.disconnect()
  assert.equal(disconnected.joined, false)
  assert.equal(fs.readFileSync(credentialsFile, 'utf8').includes(TOKEN), false)
  await assert.rejects(() => viewer.refresh(), /尚未登录/)
})

test('viewer requires an explicit network when the hub has several and rejects pre-login hubs', async t => {
  const multiple = fakeHub({ networks: [{ id: 'net_one1234', name: 'One', counts: {} }, { id: 'net_two1234', name: 'Two', counts: {} }] })
  const first = temporaryViewer(t, multiple)
  await assert.rejects(() => first.viewer.begin('https://context.example/'), /多个网络/)
  const old = temporaryViewer(t, fakeHub({ version: '0.3.0' }))
  await assert.rejects(() => old.viewer.discover('https://context.example/'), /版本过旧/)
})

test('viewer renders organization graph and shared context UI labels and has no bundled server', () => {
  const source = fs.readFileSync(new URL('./client.js', import.meta.url), 'utf8')
  for (const phrase of ['Context Hub', '组织架构', '统一上下文', '飞书登录并查看', '只读视图', '不做组织内细粒度权限隔离', '电子工牌', '飞书机器人']) assert.equal(source.includes(phrase), true, phrase)
  const manifest = JSON.parse(fs.readFileSync(new URL('./package.json', import.meta.url), 'utf8'))
  assert.equal(manifest.name, '@foldingspaceintelligence/dsh-context-hub')
  assert.equal(fs.existsSync(new URL('./server.mjs', import.meta.url)), false)
  for (const entry of manifest.files) assert.equal(entry.startsWith('gateway'), false)
})
