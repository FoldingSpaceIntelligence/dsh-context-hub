import test from 'node:test'
import assert from 'node:assert/strict'

test('panel renders the signed-in read-only network organization graph and unified context', async () => {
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
  const stateValues = [info, 'https://context.example', [], '', '', '', '', false]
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
  for (const expected of ['Agent Context 中枢', 'Partner Network', 'Feishu Reader', '只读视图', '组织架构', '统一上下文 · 网络共享条目', 'Alpha Co', 'Beta Studio', 'Engineering', 'Firmware', 'Chris', 'Firmware Engineer', 'Alpha Bot', '电子工牌', 'Shared public company goal']) {
    assert.equal(text.includes(expected), true, expected)
  }
  assert.equal(JSON.stringify(tree).includes('ucn_'), false)
})
