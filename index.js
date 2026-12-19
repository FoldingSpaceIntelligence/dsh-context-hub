/**
 * DSH host plugin for viewing an Agent Context Hub as a Feishu-authenticated
 * network reader. No company ledger, model context or agent tools are involved.
 */
import { createHubViewer, hubSessionFile } from './hub-viewer.js'
import { createFeishuAppSetup, feishuAppFile, resolveLarkCli } from './feishu-app.js'
import { randomUUID } from 'node:crypto'
import manifest from './package.json' with { type: 'json' }
import { checkForUpdate, resolveUpdateOptions, summarizeUpdateResult, writeUpdateStatus, readUpdateStatus, errorMessage } from './updater.js'

export const name = 'context-hub'
export const inject = ['webServer']

function sendJson(response, status, body) {
  if (response.headersSent || response.writableEnded || response.destroyed) return
  try {
    response.writeHead(status, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' })
    response.end(JSON.stringify(body))
  } catch { /* the client may have disconnected while this plugin reloads */ }
}

async function readJsonBody(request, limit = 32 * 1024) {
  const chunks = []
  let total = 0
  for await (const chunk of request) {
    total += chunk.length
    if (total > limit) throw new Error('request body too large')
    chunks.push(chunk)
  }
  if (!chunks.length) return {}
  const value = JSON.parse(Buffer.concat(chunks).toString('utf8'))
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('invalid request body')
  return value
}

export function apply(ctx, config = {}) {
  const viewer = createHubViewer({ credentialsFile: hubSessionFile(config) })
  const feishuApp = createFeishuAppSetup({ appFile: feishuAppFile(config), cliPath: resolveLarkCli(config) })
  const updateOptions = resolveUpdateOptions(config)
  let updateInFlight = false
  const isOwner = peer => peer?.principal?.kind === 'owner'
  ctx.effect(() => () => feishuApp.stop(), 'context-hub: stop pending Feishu app setup')

  ctx.effect(() => ctx.webServer.register({
    kind: 'exact', auth: 'required', path: '/context-hub/status',
    handler: async (request, response, peer) => {
      if (!isOwner(peer)) return sendJson(response, 403, { ok: false, error: 'owner access required' })
      if (request.method !== 'GET') return sendJson(response, 405, { ok: false, error: 'method not allowed' })
      return sendJson(response, 200, { ok: true, pluginVersion: manifest.version, update: readUpdateStatus(updateOptions.statusFile), ...viewer.status() })
    },
  }), 'context-hub: status')

  ctx.effect(() => ctx.webServer.register({
    kind: 'exact', auth: 'required', path: '/context-hub/update-check',
    handler: async (request, response, peer) => {
      if (!isOwner(peer)) return sendJson(response, 403, { ok: false, error: 'owner access required' })
      if (request.method !== 'GET') return sendJson(response, 405, { ok: false, error: 'method not allowed' })
      try {
        const result = await checkForUpdate({
          name: manifest.name, currentVersion: manifest.version, options: updateOptions, manager: ctx.get('pluginManager'),
        })
        return sendJson(response, 200, result)
      } catch (error) {
        return sendJson(response, 200, { ok: false, error: errorMessage(error), code: error?.code || 'update-check-failed' })
      }
    },
  }), 'context-hub: GET /context-hub/update-check')

  ctx.effect(() => ctx.webServer.register({
    kind: 'exact', auth: 'required', path: '/context-hub/update',
    handler: async (request, response, peer) => {
      if (!isOwner(peer)) return sendJson(response, 403, { ok: false, error: 'owner access required' })
      if (request.method !== 'POST') return sendJson(response, 405, { ok: false, error: 'method not allowed' })
      if (updateInFlight) return sendJson(response, 409, { ok: false, error: '更新正在进行中，请稍候。' })
      updateInFlight = true
      let from = manifest.version
      let target = ''
      try {
        const body = await readJsonBody(request)
        const requested = typeof body?.version === 'string' ? body.version.trim() : ''
        const manager = ctx.get('pluginManager')
        const checked = await checkForUpdate({ name: manifest.name, currentVersion: manifest.version, options: updateOptions, manager })
        from = checked.current
        target = checked.latest
        if (!checked.hasUpdate) return sendJson(response, 200, { ok: true, upToDate: true, current: from, latest: checked.latest })
        if (!checked.canUpdate) return sendJson(response, 409, { ok: false, error: '当前安装方式不支持内置更新。', reasonCode: checked.reasonCode, detail: checked.detail || '' })
        if (requested && requested !== checked.latest) return sendJson(response, 409, { ok: false, error: '更新索引已变化，请重新检查更新。' })
        writeUpdateStatus(updateOptions.statusFile, { phase: 'updating', from, to: target, startedAt: new Date().toISOString() })
        const result = await manager.updateBundle(manifest.name, target, {
          spec: checked.spec,
          requestId: `context-hub-update-${randomUUID()}`,
        })
        const summary = summarizeUpdateResult(result)
        writeUpdateStatus(updateOptions.statusFile, {
          phase: summary.ok ? (summary.restartRequired ? 'restart-required' : 'updated') : 'failed',
          from: summary.from || from, to: summary.to || target, step: summary.step, application: summary.application,
          restartRequired: summary.restartRequired, restored: summary.restored,
          message: summary.message || '', finishedAt: new Date().toISOString(),
        })
        ctx.logger?.[summary.ok ? 'info' : 'warn']?.('context-hub: update result', summary.application, summary.message)
        return sendJson(response, 200, { ...summary, ok: summary.ok, current: from, latest: target })
      } catch (error) {
        writeUpdateStatus(updateOptions.statusFile, { phase: 'failed', from, to: target, message: errorMessage(error), finishedAt: new Date().toISOString() })
        ctx.logger?.warn?.('context-hub: update failed', errorMessage(error))
        return sendJson(response, 400, { ok: false, error: errorMessage(error), code: error?.code || 'update-failed' })
      } finally {
        updateInFlight = false
      }
    },
  }), 'context-hub: POST /context-hub/update')

  ctx.effect(() => ctx.webServer.register({
    kind: 'exact', auth: 'required', path: '/context-hub/action',
    handler: async (request, response, peer) => {
      if (!isOwner(peer)) return sendJson(response, 403, { ok: false, error: 'owner access required' })
      if (request.method !== 'POST') return sendJson(response, 405, { ok: false, error: 'method not allowed' })
      try {
        const body = await readJsonBody(request)
        const action = String(body.action || '')
        if (action === 'discover') return sendJson(response, 200, { ok: true, ...await viewer.discover(body.endpoint) })
        if (action === 'begin') return sendJson(response, 200, { ok: true, ...await viewer.begin(body.endpoint, body.networkId) })
        if (action === 'poll') return sendJson(response, 200, { ok: true, ...await viewer.poll() })
        if (action === 'refresh') return sendJson(response, 200, { ok: true, ...await viewer.refresh() })
        if (action === 'disconnect') return sendJson(response, 200, { ok: true, ...viewer.disconnect() })
        throw new Error('不支持的 Context Hub操作')
      } catch (error) { return sendJson(response, 400, { ok: false, error: String(error?.message || error) }) }
    },
  }), 'context-hub: actions')

  ctx.effect(() => ctx.webServer.register({
    kind: 'exact', auth: 'required', path: '/context-hub/feishu-app',
    handler: async (request, response, peer) => {
      if (!isOwner(peer)) return sendJson(response, 403, { ok: false, error: 'owner access required' })
      if (request.method !== 'GET') return sendJson(response, 405, { ok: false, error: 'method not allowed' })
      return sendJson(response, 200, { ok: true, ...feishuApp.status() })
    },
  }), 'context-hub: Feishu app status')

  ctx.effect(() => ctx.webServer.register({
    kind: 'exact', auth: 'required', path: '/context-hub/feishu-app/action',
    handler: async (request, response, peer) => {
      if (!isOwner(peer)) return sendJson(response, 403, { ok: false, error: 'owner access required' })
      if (request.method !== 'POST') return sendJson(response, 405, { ok: false, error: 'method not allowed' })
      try {
        const body = await readJsonBody(request)
        const action = String(body.action || '')
        if (action === 'start') return sendJson(response, 200, { ok: true, ...await feishuApp.start() })
        if (action === 'submit-review') return sendJson(response, 200, { ok: true, ...await feishuApp.submitReview(body) })
        if (action === 'refresh-review') return sendJson(response, 200, { ok: true, ...await feishuApp.refreshReview() })
        throw new Error('不支持的飞书应用配置操作')
      } catch (error) { return sendJson(response, 400, { ok: false, error: String(error?.message || error) }) }
    },
  }), 'context-hub: Feishu app actions')

  ctx.logger?.info?.('dsh-context-hub ready (read-only network viewer)')
}
