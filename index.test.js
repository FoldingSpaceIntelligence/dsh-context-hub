import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { Readable } from 'node:stream'
import { apply } from './index.js'

function fakeRequest(method, body) {
  const request = Readable.from(body === undefined ? [] : [Buffer.from(JSON.stringify(body))])
  request.method = method
  request.url = '/context-hub/action'
  request.headers = { 'content-type': 'application/json' }
  return request
}
function fakeResponse() {
  return {
    headersSent: false, writableEnded: false, destroyed: false, status: 0, text: '',
    writeHead(status) { this.status = status; this.headersSent = true },
    end(body) { if (body) this.text += String(body); this.writableEnded = true },
  }
}
async function invoke(handler, method, body, peer) {
  const response = fakeResponse()
  await handler(fakeRequest(method, body), response, peer)
  return { status: response.status, json: response.text ? JSON.parse(response.text) : null }
}

test('DSH routes are owner-only and status works without exposing credentials', async t => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'dsh-context-hub-routes-'))
  t.after(() => { assert.match(path.basename(root), /^dsh-context-hub-routes-/); fs.rmSync(root, { recursive: true, force: true }) })
  const routes = new Map()
  const ctx = {
    effect(fn) { const dispose = fn(); return () => dispose?.() },
    webServer: { register(route) { routes.set(route.path, route); return () => {} } },
    logger: { info() {} },
  }
  apply(ctx, { contextHubSessionFile: path.join(root, 'viewer.json') })
  assert.equal(routes.has('/context-hub/status'), true)
  assert.equal(routes.has('/context-hub/action'), true)
  const owner = { principal: { kind: 'owner' } }, guest = { principal: { kind: 'guest' } }
  const statusHandler = routes.get('/context-hub/status').handler
  const actionHandler = routes.get('/context-hub/action').handler
  assert.equal((await invoke(statusHandler, 'GET', undefined, guest)).status, 403)
  assert.equal((await invoke(actionHandler, 'POST', { action: 'discover', endpoint: 'https://example.com' }, guest)).status, 403)
  assert.equal((await invoke(statusHandler, 'POST', undefined, owner)).status, 405)
  const status = await invoke(statusHandler, 'GET', undefined, owner)
  assert.equal(status.status, 200)
  assert.equal(status.json.ok, true)
  assert.equal(status.json.joined, false)
  assert.equal(JSON.stringify(status.json).includes('token'), false)
  const unknown = await invoke(actionHandler, 'POST', { action: 'unknown' }, owner)
  assert.equal(unknown.status, 400)
  assert.match(unknown.json.error, /不支持/)
})
