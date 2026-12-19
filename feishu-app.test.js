import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { EventEmitter } from 'node:events'
import { PassThrough } from 'node:stream'
import { createFeishuAppSetup } from './feishu-app.js'

function temporaryFile(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'dsh-context-feishu-app-'))
  t.after(() => { assert.match(path.basename(root), /^dsh-context-feishu-app-/); fs.rmSync(root, { recursive: true, force: true }) })
  return path.join(root, 'private', 'feishu-app.json')
}

function processDouble() {
  const proc = new EventEmitter()
  proc.stdout = new PassThrough()
  proc.stderr = new PassThrough()
  proc.kill = () => { proc.killed = true }
  return proc
}

test('official lark-cli one-click flow exposes only app metadata; secret stays out of snapshots and disk state', async t => {
  const file = temporaryFile(t)
  const spawned = [], calls = []
  let profiles = [], apiMode = 'submitted', proc = null, config = { appId: 'cli_ctx123abc', appSecret: 'DO_NOT_LEAK_SECRET', brand: 'feishu', profile: 'context-hub' }
  const execFileImpl = (bin, args, options, callback) => {
    calls.push(args)
    if (args[0] === 'profile' && args[1] === 'list') return callback(null, JSON.stringify(profiles), '')
    if (args[0] === '--profile' && args[2] === 'config' && args[3] === 'show') return callback(null, JSON.stringify(config), '')
    if (args[0] === 'auth' && args[1] === 'qrcode') {
      const out = args[args.indexOf('--output') + 1]
      fs.writeFileSync(out, Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))
      return callback(null, '', '')
    }
    if (args.includes('api') && args.includes('GET') && args.some(arg => String(arg).endsWith('/app_versions'))) {
      return callback(null, JSON.stringify({ ok: true, identity: 'bot', data: { has_more: false, items: [{ app_name: 'Agent Context Hub', version: '1.0.0', version_id: 'oav_live', status: 1 }] } }), '')
    }
    if (args.includes('api') && args.includes('GET')) {
      return callback(null, JSON.stringify({ ok: true, identity: 'bot', data: { app: { app_id: 'cli_ctx123abc', redirect_urls: ['https://context.example/auth/feishu/callback'] } } }), '')
    }
    if (args.includes('api') && args.includes('POST')) {
      if (apiMode === 'submitted') return callback(null, JSON.stringify({ ok: true, identity: 'bot', data: { version: '1.0.0', version_id: 'oav_version_1' } }), '')
      const failure = new Error('exit 1')
      failure.stdout = JSON.stringify({ code: 210001, msg: 'As the app was not created in our developer console, it cannot be released using this API.' })
      return callback(failure, failure.stdout, '')
    }
    callback(new Error(`unexpected lark-cli args: ${args.join(' ')}`))
  }
  const setup = createFeishuAppSetup({
    appFile: file, cliPath: '/fake/feishu-cli',
    spawnImpl: (bin, args) => { spawned.push({ bin, args }); proc = processDouble(); return proc },
    execFileImpl,
  })
  assert.equal(setup.status().phase, 'idle')
  const pending = await setup.start()
  assert.equal(pending.phase, 'pending')
  assert.equal(spawned.length, 1)
  assert.deepEqual(spawned[0].args.slice(0, 5), ['config', 'init', '--new', '--name', 'context-hub'])
  proc.stderr.write('\u001b[36m打开以下链接配置应用:\u001b[0m\n  https://open.feishu.cn/page/cli?user_code=ABCD-1234\n')
  await new Promise(resolve => setTimeout(resolve, 20))
  const waiting = setup.status()
  assert.equal(waiting.verificationUrl, 'https://open.feishu.cn/page/cli?user_code=ABCD-1234')
  assert.match(waiting.qrDataUrl, /^data:image\/png;base64,/)
  profiles = [{ name: 'context-hub', appId: 'cli_ctx123abc' }]
  proc.emit('close', 0)
  for (let i = 0; i < 40 && setup.status().phase !== 'ready'; i++) await new Promise(resolve => setTimeout(resolve, 25))
  const ready = setup.status()
  assert.equal(ready.phase, 'ready')
  assert.equal(ready.appId, 'cli_ctx123abc')
  assert.equal(ready.appName, 'Agent Context Hub')
  assert.equal(ready.publish.status, 'approved')
  assert.deepEqual(ready.redirectUrls, ['https://context.example/auth/feishu/callback'])
  assert.equal(ready.secretStored, true)
  assert.equal(ready.verificationUrl, null)
  assert.equal(JSON.stringify(ready).includes('DO_NOT_LEAK_SECRET'), false)
  assert.equal(fs.readFileSync(file, 'utf8').includes('DO_NOT_LEAK_SECRET'), false)
  assert.equal(fs.statSync(file).mode & 0o077, 0)
  assert.equal(JSON.stringify(ready).includes('qr.png'), false)

  const submitted = await setup.submitReview()
  assert.equal(submitted.publish.status, 'submitted')
  assert.equal(submitted.publish.versionId, 'oav_version_1')
  const apiCall = calls.find(args => args.includes('api') && args.includes('POST'))
  assert.ok(apiCall.includes('/open-apis/application/v7/applications/cli_ctx123abc/publish'))
  assert.equal(JSON.parse(apiCall[apiCall.indexOf('--data') + 1]).version, '1.0.0')
  assert.equal(apiCall[apiCall.indexOf('--as') + 1], 'bot')
  setup.stop()
})

test('API publication refusal is reported honestly with a manual developer-console route', async t => {
  const file = temporaryFile(t)
  let proc
  const failure = new Error('command failed')
  failure.stdout = JSON.stringify({ code: 210001, msg: 'As the app was not created in our developer console, it cannot be released using this API.' })
  const setup = createFeishuAppSetup({
    appFile: file, cliPath: '/fake/feishu-cli',
    spawnImpl: () => { proc = processDouble(); return proc },
    execFileImpl: (_bin, args, _options, callback) => {
      if (args[0] === 'profile' && args[1] === 'list') return callback(null, '[]', '')
      if (args.includes('api')) return callback(failure, failure.stdout, '')
      callback(null, '', '')
    },
  })
  await setup.start()
  proc.stderr.write('https://open.feishu.cn/page/cli?user_code=TEST-0001\n')
  proc.emit('close', 1)
  const failed = setup.status()
  assert.equal(failed.phase, 'failed')
  assert.match(failed.error, /未完成/)

  // A fresh setup with an already created profile adopts it without starting another process.
  let spawnCount = 0
  const adopted = createFeishuAppSetup({
    appFile: file, cliPath: '/fake/feishu-cli',
    spawnImpl: () => { spawnCount++; return processDouble() },
    execFileImpl: (_bin, args, _options, callback) => {
      if (args[0] === 'profile' && args[1] === 'list') return callback(null, JSON.stringify([{ name: 'context-hub' }]), '')
      if (args[0] === '--profile' && args[3] === 'show') return callback(null, JSON.stringify({ appId: 'cli_existing42', brand: 'feishu' }), '')
      if (args[0] === 'auth') { const out = args[args.indexOf('--output') + 1]; fs.writeFileSync(out, 'png'); return callback(null, '', '') }
      if (args.includes('api')) return callback(failure, failure.stdout, '')
      callback(new Error('unexpected'))
    },
  })
  const adoptedSnapshot = await adopted.start()
  assert.equal(spawnCount, 0, 'existing dedicated profile is adopted instead of creating a duplicate app')
  assert.equal(adoptedSnapshot.appId, 'cli_existing42')
  const manual = await adopted.submitReview()
  assert.equal(manual.publish.status, 'manual_required')
  assert.match(manual.publish.message, /开发者后台/)
  assert.equal(manual.reviewUrl, 'https://open.feishu.cn/app/cli_existing42/version')
  assert.equal(JSON.stringify(manual).includes('appSecret'), false)
})
