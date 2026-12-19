import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'

test('panel renders the signed-in read-only network organization graph and unified context', async () => {
  const manifest = JSON.parse(fs.readFileSync(new URL('./package.json', import.meta.url), 'utf8'))
  assert.equal(fs.readFileSync(new URL('./client.js', import.meta.url), 'utf8').includes(`const clientVersion = '${manifest.version}'`), true, 'client version must match the published package version')
  let module, zh, t
  const slots = {}
  const info = {
    joined: true, endpoint: 'https://context.example', provider: 'feishu-oauth', joinedAt: '2026-12-19T12:00:00.000Z', lastRefresh: '2026-12-19T12:01:00.000Z',
    network: { id: 'net_test1234', name: 'Partner Network' },
    person: { id: 'hum_reader', name: 'Feishu Reader' },
    snapshot: {
      organizations: [{
        organization: { id: 'org_alpha', name: 'Alpha Co', about: 'Robotics company', networkRole: 'admin' },
        departments: [{ id: 'dep_eng', name: 'Engineering', parentId: null }, { id: 'dep_fw', name: 'Firmware', parentId: 'dep_eng' }],
        people: [
          { id: 'hum_alice', name: 'Alice', identityLinked: true, membership: { role: 'owner', title: 'CEO', departmentId: 'dep_eng', managerId: null, status: 'active' } },
          { id: 'hum_chris', name: 'Chris', identityLinked: true, membership: { role: 'employee', title: 'Firmware Engineer', departmentId: 'dep_fw', managerId: 'hum_alice', status: 'active' } },
        ],
        bots: [{ id: 'bot_1', name: 'Alpha Bot', source: 'dsh-feishu-plugin', ownerPersonId: 'hum_alice', status: 'active' }],
        devices: [{ id: 'dev_1', name: 'Chris Badge', deviceId: 'badge-1', ownerPersonId: 'hum_chris', joinMethod: 'feishu-oauth', status: 'active' }],
      }, {
        organization: { id: 'org_beta', name: 'Beta Studio', about: '', networkRole: 'member' }, departments: [], people: [], bots: [], devices: [],
      }],
      items: [{ id: 'ctx_profile', kind: 'profile', title: 'Alpha Co', content: 'Shared public company goal', sourceMemberId: 'org_alpha', tags: ['agent-company'], updatedAt: '2026-12-19T12:00:00.000Z' }],
    },
  }
  let stateValues = [info, 'https://context.example', [], '', '', '', '', false]
  let stateIndex = 0
  const react = {
    useState(initial) { const i = stateIndex++; return [i < stateValues.length ? stateValues[i] : initial, () => {}] },
    useEffect() {},
    createElement(tag, props, ...children) { return { tag, props, children } },
  }
  globalThis.window = { __ModuleLoader__: { load: value => { module = value } } }
  await import('./client.js')
  const plugin = module.factory(() => react)
  plugin.apply({
    effect(fn) { fn() },
    locale: { register(_name, data) { zh = data.zh }, bind: () => t },
    slots: { inject: (_name, fn) => fn(), register(slot, component) { slots[slot.name] = component } },
  })
  t = key => zh[key]
  const page = slots.main({ t })
  const tree = page
  const parts = []
  const walk = node => {
    if (Array.isArray(node)) return node.forEach(walk)
    if (typeof node === 'string' || typeof node === 'number') { parts.push(String(node)); return }
    if (!node || typeof node !== 'object') return
    if (typeof node.tag === 'function' && ['OrganizationCard', 'PersonRow'].includes(node.tag.name)) { walk(node.tag(node.props)); return }
    if (node.props?.children) walk(node.props.children)
    if (node.children) walk(node.children)
  }
  walk(tree)
  const text = parts.join(' ')
  for (const expected of ['Agent Context Hub', 'Partner Network', 'Feishu Reader', '只读视图', '组织架构', '统一上下文 · 网络共享条目', 'Alpha Co', 'Beta Studio', 'Engineering', 'Firmware', 'Chris', 'Firmware Engineer', 'Alpha Bot', '电子工牌', 'Shared public company goal']) {
    assert.equal(text.includes(expected), true, expected)
  }
  assert.equal(JSON.stringify(tree).includes('ucn_'), false)

  let appNode
  const findApp = node => {
    if (Array.isArray(node)) return node.forEach(findApp)
    if (!node || typeof node !== 'object') return
    if (typeof node.tag === 'function' && node.tag.name === 'FeishuAppPanel') { appNode = node; return }
    if (node.children) findApp(node.children)
  }
  findApp(tree)
  assert.ok(appNode, 'the dedicated Feishu app wizard is part of every panel state')
  stateValues = [{
    available: true, phase: 'ready', profileName: 'context-hub', brand: 'feishu', appId: 'cli_demoapp123', appName: 'Agent Context Hub', createdAt: '2026-12-19T12:00:00.000Z',
    verificationUrl: null, qrDataUrl: null, error: '', secretStored: true, appSecret: 'DO_NOT_LEAK',
    reviewUrl: 'https://open.feishu.cn/app/cli_demoapp123/version', consoleUrl: 'https://open.feishu.cn/app/cli_demoapp123', securityUrl: 'https://open.feishu.cn/app/cli_demoapp123/safe', redirectUrls: ['https://context.example/auth/feishu/callback'],
    publish: { status: 'manual_required', message: '这个应用由飞书一键助手创建，飞书 API 不允许代提交发布审核。请打开发布页面完成。' },
  }, '', '', '', false]
  stateIndex = 0
  const appTree = appNode.tag(appNode.props)
  assert.equal(appTree.tag, 'details', 'a bound Feishu app is shown in a native collapsible summary')
  assert.equal(appTree.props.open, undefined, 'a bound Feishu app starts collapsed')
  assert.ok(String(appTree.props.className).includes('ch-app-folded'))
  assert.equal(appTree.children[0].tag, 'summary')
  const appParts = []
  const appButtons = []
  const textIn = node => Array.isArray(node) ? node.map(textIn).join(' ') : typeof node === 'string' ? node : node?.children ? textIn(node.children) : ''
  const walkApp = node => {
    if (Array.isArray(node)) return node.forEach(walkApp)
    if (typeof node === 'string' || typeof node === 'number') { appParts.push(String(node)); return }
    if (!node || typeof node !== 'object') return
    if (node.tag === 'button') appButtons.push(textIn(node.children))
    if (node.children) walkApp(node.children)
  }
  walkApp(appTree)
  const appText = appParts.join(' ')
  const summaryText = textIn(appTree.children[0])
  for (const expected of ['专用飞书应用', 'Agent Context Hub', '应用已创建', '点击展开']) assert.equal(summaryText.includes(expected), true, expected)
  for (const expected of ['专用飞书应用', 'cli_demoapp123', 'lark-cli profile', 'context-hub', '打开发布/审核页面', '打开安全设置', '已登记的回调 URL', 'https://context.example/auth/feishu/callback', 'App Secret', '飞书一键助手创建']) assert.equal(appText.includes(expected), true, expected)
  assert.equal(appText.includes('DO_NOT_LEAK'), false)
  assert.equal(appButtons.includes('提交发布审核'), false, 'manual-only apps do not show a misleading API submit button')
})
