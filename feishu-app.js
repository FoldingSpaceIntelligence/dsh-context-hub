/**
 * Create a Dedicated Feishu app through lark-cli's official one-click flow.
 *
 * Only public metadata is persisted here. App Secret stays in lark-cli's own
 * credential storage and is never returned to the browser or written to this
 * plugin's state file.
 */
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { spawn, execFile } from 'node:child_process'

const PROFILE_NAME = 'context-hub'
const BRAND = 'feishu'

export function feishuAppFile(config = {}) {
  return path.resolve(config?.contextHubFeishuAppFile || path.join(os.homedir(), '.dsh', 'agent-context-hub', 'feishu-app.json'))
}

export function resolveLarkCli(config = {}) {
  const explicit = config?.larkCliPath || config?.larkCli || process.env.DSH_LARK_CLI || process.env.LARK_CLI
  if (explicit) return fs.existsSync(explicit) ? explicit : null
  const candidates = []
  if (process.env.DSH_PROFILE_DIR) candidates.push(path.join(process.env.DSH_PROFILE_DIR, 'node_modules', '@larksuite', 'cli', 'bin', 'lark-cli'))
  try {
    for (const name of fs.readdirSync(path.join(os.homedir(), '.dsh', 'profiles'))) {
      candidates.push(path.join(os.homedir(), '.dsh', 'profiles', name, 'node_modules', '@larksuite', 'cli', 'bin', 'lark-cli'))
    }
  } catch { /* no profiles directory */ }
  candidates.push(path.join(os.homedir(), '.local', 'bin', 'lark-cli'), '/usr/local/bin/lark-cli', '/opt/homebrew/bin/lark-cli')
  for (const directory of String(process.env.PATH || '').split(path.delimiter)) {
    if (directory) candidates.push(path.join(directory, 'lark-cli'))
  }
  return candidates.find(candidate => candidate && fs.existsSync(candidate)) || null
}

function cleanError(error) {
  return String(error?.message || error || '未知错误').replace(/Bearer\s+\S+/gi, 'Bearer [redacted]').slice(0, 500)
}

function parseJson(text) {
  const raw = String(text || '').trim()
  try { return JSON.parse(raw) } catch { return null }
}

export function createFeishuAppSetup({ appFile, cliPath, spawnImpl = spawn, execFileImpl = execFile } = {}) {
  const file = appFile ? path.resolve(appFile) : feishuAppFile()
  let record = null
  try {
    const loaded = JSON.parse(fs.readFileSync(file, 'utf8'))
    if (loaded?.version === 1 && /^cli_[A-Za-z0-9]+$/.test(loaded.appId || '')) record = loaded
  } catch { /* no app metadata yet */ }
  let child = null
  let phase = record?.appId ? 'ready' : 'idle'
  let verificationUrl = ''
  let qrDataUrl = ''
  let error = ''
  let publish = record?.publish || null

  function persist() {
    fs.mkdirSync(path.dirname(file), { recursive: true, mode: 0o700 })
    const temporary = `${file}.${process.pid}.tmp`
    fs.writeFileSync(temporary, `${JSON.stringify({ version: 1, ...record }, null, 2)}\n`, { mode: 0o600, flag: 'w' })
    fs.renameSync(temporary, file)
  }

  function runCli(args, { timeoutMs = 30000, maxBuffer = 4 * 1024 * 1024 } = {}) {
    return new Promise((resolve, reject) => {
      if (!cliPath) { reject(new Error('未找到 lark-cli。请先安装并启用 DSH 的飞书插件，或在插件配置中提供 larkCliPath。')); return }
      execFileImpl(cliPath, args, { timeout: timeoutMs, maxBuffer, encoding: 'utf8' }, (failure, stdout, stderr) => {
        if (failure) { failure.stdout = stdout; failure.stderr = stderr; reject(failure); return }
        resolve({ stdout: String(stdout || ''), stderr: String(stderr || '') })
      })
    })
  }

  function snapshot(extra = {}) {
    return {
      available: Boolean(cliPath), phase, profileName: PROFILE_NAME, brand: BRAND,
      appId: record?.appId || null, appName: record?.appName || null, createdAt: record?.createdAt || null,
      verificationUrl: verificationUrl || null, qrDataUrl: qrDataUrl || null,
      error: error || '', secretStored: Boolean(record?.appId),
      secretStorage: 'lark-cli 本机凭据存储（不显示 App Secret）',
      reviewUrl: record?.appId ? `https://open.feishu.cn/app/${record.appId}/version` : null,
      securityUrl: record?.appId ? `https://open.feishu.cn/app/${record.appId}/safe` : null,
      consoleUrl: record?.appId ? `https://open.feishu.cn/app/${record.appId}` : null,
      redirectUrls: Array.isArray(record?.redirectUrls) ? record.redirectUrls : [],
      publish: publish || { status: 'none' }, ...extra,
    }
  }

  async function syncReviewStatus() {
    if (!record?.appId) return
    try {
      const infoResult = await runCli(['--profile', PROFILE_NAME, 'api', 'GET', `/open-apis/application/v6/applications/${record.appId}`, '--params', JSON.stringify({ lang: 'zh_cn' }), '--as', 'bot'], { timeoutMs: 20000 })
      const infoParsed = parseJson(infoResult.stdout)
      const info = infoParsed?.data?.app || infoParsed?.data || infoParsed?.app || {}
      if (Array.isArray(info.redirect_urls)) {
        record.redirectUrls = info.redirect_urls.filter(value => typeof value === 'string').slice(0, 100)
        persist()
      }
    } catch { /* app metadata refresh is best effort */ }
    try {
      const result = await runCli(['--profile', PROFILE_NAME, 'api', 'GET', `/open-apis/application/v6/applications/${record.appId}/app_versions`, '--params', JSON.stringify({ lang: 'zh_cn', page_size: 10 }), '--as', 'bot'], { timeoutMs: 20000 })
      const parsed = parseJson(result.stdout)
      if (parsed?.ok === false) return
      const items = parsed?.data?.items || parsed?.items || []
      const latest = items[0]
      if (!latest) return
      if (latest.app_name) record.appName = latest.app_name
      const statuses = { 1: 'approved', 2: 'rejected', 3: 'reviewing', 4: 'not_submitted' }
      const status = statuses[latest.status] || 'unknown'
      const message = status === 'approved' ? `版本 ${latest.version || '—'} 已通过飞书审核并发布。`
        : status === 'reviewing' ? `版本 ${latest.version || '—'} 正在飞书审核中。`
          : status === 'rejected' ? `版本 ${latest.version || '—'} 审核被驳回，请到开发者后台查看原因并重新提交。`
            : status === 'not_submitted' ? `版本 ${latest.version || '—'} 已创建，但尚未提交审核。`
              : '飞书返回了未知的审核状态。'
      publish = { status, version: latest.version || '', versionId: latest.version_id || '', message, checkedAt: new Date().toISOString() }
      record.publish = publish
      persist()
    } catch { /* status refresh is best effort; the creation result and appId stay valid */ }
  }

  async function readProfile() {
    const result = await runCli(['--profile', PROFILE_NAME, 'config', 'show'], { timeoutMs: 15000 })
    const info = parseJson(result.stdout)
    if (!info || !/^cli_[A-Za-z0-9]+$/.test(info.appId || '')) throw new Error('lark-cli 已结束，但没有返回有效的 App ID')
    return { appId: info.appId, brand: info.brand || BRAND }
  }

  async function adoptProfile() {
    try {
      const listed = await runCli(['profile', 'list'], { timeoutMs: 10000 })
      const profiles = parseJson(listed.stdout)
      if (!Array.isArray(profiles) || !profiles.some(item => item?.name === PROFILE_NAME)) return false
    } catch { return false }
    const info = await readProfile()
    record = { profileName: PROFILE_NAME, appId: info.appId, brand: info.brand, createdAt: new Date().toISOString(), publish: null }
    persist(); phase = 'ready'; error = ''
    await syncReviewStatus()
    return true
  }

  async function buildQr(url) {
    const directory = fs.mkdtempSync(path.join('/tmp', 'dsh-context-hub-qr-'))
    const output = path.join(directory, 'qr.png')
    try {
      await runCli(['auth', 'qrcode', url, '--output', output, '--size', '220'], { timeoutMs: 12000 })
      const png = fs.readFileSync(output)
      if (png.length > 0 && png.length < 2 * 1024 * 1024) qrDataUrl = `data:image/png;base64,${png.toString('base64')}`
    } catch { /* the link is still usable when optional QR generation is unavailable */ }
    finally { try { fs.rmSync(directory, { recursive: true, force: true }) } catch { /* optional cleanup */ } }
  }

  async function finishCreation() {
    let lastError = null
    for (let attempt = 0; attempt < 6; attempt++) {
      try {
        const info = await readProfile()
        record = { profileName: PROFILE_NAME, appId: info.appId, brand: info.brand, createdAt: new Date().toISOString(), publish: null }
        persist(); publish = null; phase = 'ready'; verificationUrl = ''; qrDataUrl = ''; error = ''
        await syncReviewStatus()
        return
      } catch (failure) { lastError = failure; await new Promise(resolve => setTimeout(resolve, 350)) }
    }
    phase = 'failed'; error = `应用创建流程已结束，但读取 App ID 失败：${cleanError(lastError)}`
  }

  async function start() {
    if (child) return snapshot()
    if (record?.appId) return snapshot()
    if (!cliPath) throw new Error('未找到 lark-cli。请先安装并启用 DSH 的飞书插件，或在插件配置中提供 larkCliPath。')
    phase = 'pending'; error = ''; verificationUrl = ''; qrDataUrl = ''
    if (await adoptProfile()) return snapshot()
    const proc = spawnImpl(cliPath, ['config', 'init', '--new', '--name', PROFILE_NAME, '--lang', 'zh', '--brand', BRAND], { env: process.env, stdio: ['ignore', 'pipe', 'pipe'] })
    child = proc
    let collected = ''
    const onData = chunk => {
      collected += String(chunk)
      const plain = collected.replace(/\u001b\[[0-9;]*m/g, '')
      const match = plain.match(/https:\/\/[^\s]+/)
      if (match && !verificationUrl) {
        verificationUrl = match[0].replace(/[)\].,]+$/, '')
        void buildQr(verificationUrl)
      }
    }
    proc.stdout?.on('data', onData)
    proc.stderr?.on('data', onData)
    proc.on?.('error', failure => { if (child === proc) child = null; if (phase === 'pending') { phase = 'failed'; error = cleanError(failure) } })
    proc.on?.('close', code => {
      if (child === proc) child = null
      if (code === 0 && phase === 'pending') void finishCreation()
      else if (phase === 'pending') { phase = 'failed'; error = `飞书应用创建流程未完成（退出码 ${code ?? 'unknown'}）` }
    })
    return snapshot()
  }

  async function submitReview(options = {}) {
    if (!record?.appId) throw new Error('还没有创建飞书应用')
    const version = String(options.version || '1.0.0').slice(0, 40)
    const remark = String(options.remark || 'Agent Context 网络成员登录与组织上下文查看').slice(0, 500)
    const changelog = String(options.changelog || '创建 Agent Context Hub 专用飞书应用并启用成员登录。').slice(0, 500)
    const body = { version, remark, changelog, mobile_default_ability: 'bot', pc_default_ability: 'bot' }
    try {
      const result = await runCli(['--profile', PROFILE_NAME, 'api', 'POST', `/open-apis/application/v7/applications/${record.appId}/publish`, '--data', JSON.stringify(body), '--as', 'bot'])
      const parsed = parseJson(result.stdout)
      if (!parsed || parsed.ok === false || (parsed.code !== undefined && parsed.code !== 0)) throw Object.assign(new Error(parsed?.msg || parsed?.error?.message || '飞书发布接口没有返回成功'), { parsed })
      const data = parsed.data || parsed
      publish = { status: 'submitted', version: data.version || version, versionId: data.version_id || '', submittedAt: new Date().toISOString(), message: '已提交飞书发布审核。' }
    } catch (failure) {
      const parsed = failure?.parsed || parseJson(failure?.stdout)
      const stderr = parseJson(failure?.stderr)
      const apiError = stderr?.error || parsed?.error || {}
      const message = cleanError(apiError.message || parsed?.msg || failure)
      if ((apiError.code ?? parsed?.code) === 210001 || /developer console|开发者后台|机器人助手/i.test(message)) {
        publish = { status: 'manual_required', message: '这个应用由飞书一键助手创建，飞书 API 不允许代提交发布审核。请点击“打开发布/审核页面”在开发者后台创建版本并提交审核。', attemptedAt: new Date().toISOString() }
      } else publish = { status: 'error', message, attemptedAt: new Date().toISOString() }
    }
    if (record) { record.publish = publish; persist() }
    return snapshot()
  }

  async function refreshReview() {
    if (!record?.appId) throw new Error('还没有可刷新的飞书应用')
    await syncReviewStatus()
    return snapshot()
  }

  function stop() {
    if (child) { try { child.kill('SIGTERM') } catch { /* already gone */ } child = null }
  }

  return { file, status: snapshot, start, submitReview, refreshReview, stop }
}
