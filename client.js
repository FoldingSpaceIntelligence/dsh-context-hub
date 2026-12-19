window.__ModuleLoader__.load({
  id: '@foldingspaceintelligence/dsh-context-hub',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const NS = 'context-hub'

    const zh = {
      'panel': 'Context 中枢',
      'title': 'Agent Context 中枢',
      'subtitle': '用飞书身份登录，只读查看一个网络里的公司组织架构和共享上下文。',
      'connect.title': '连接中枢',
      'connect.intro': '填写 Context 中枢网关地址并读取网络。同一个网络里的飞书用户登录后都看到同一份只读视图；当前暂不做细粒度权限隔离。',
      'endpoint': '中枢网关地址',
      'endpointPh': '例如 https://context.example.com，或本机调试 http://127.0.0.1:8787',
      'discover': '读取网络',
      'discovering': '正在读取网络…',
      'chooseNetwork': '选择要进入的网络',
      'networkOption': '{name} · {orgs} 个公司 · {people} 人',
      'noNetworks': '这个中枢还没有创建网络。请先在 Agent Company 的统一上下文里创建或加入一个 Context 网络。',
      'login': '飞书登录并查看',
      'loggingIn': '正在发起飞书登录…',
      'pendingTitle': '等待飞书登录',
      'pendingHint': '打开飞书授权页并完成登录，本页会自动进入只读视图。验证码：',
      'openAuth': '打开飞书授权页',
      'waiting': '等待你在浏览器完成飞书登录…',
      'cancel': '取消',
      'connected': '已登录 Context 中枢',
      'readonly': '只读视图',
      'noIsolation': '同一网络的飞书登录用户都可查看本网络的完整组织架构和共享上下文；当前不做组织内细粒度权限隔离。',
      'devWarning': '当前连接使用开发模式模拟飞书身份，不是真实飞书登录。',
      'network': '网络',
      'identity': '登录身份',
      'feishuIdentity': '飞书身份已匹配',
      'devIdentity': '开发模式身份',
      'joinedAt': '登录时间',
      'lastRefresh': '最近读取',
      'never': '尚未读取',
      'refresh': '刷新数据',
      'refreshing': '正在读取中枢数据…',
      'logout': '退出本地登录',
      'confirmLogout': '确认退出',
      'orgs': '组织架构',
      'shared': '统一上下文 · 网络共享条目',
      'orgCount': '公司',
      'peopleCount': '人员',
      'itemsCount': '共享条目',
      'noOrgs': '网络中还没有公司组织。',
      'noItems': '网络中还没有共享上下文条目。可在 Agent Company 的 Context 网络页同步公司简介。',
      'about': '简介',
      'departments': '部门',
      'people': '人员',
      'bots': '飞书机器人',
      'devices': '电子工牌',
      'noDepartment': '未分配部门',
      'noPeople': '暂无人员',
      'noBots': '暂无机器人',
      'noDevices': '暂无电子工牌',
      'owner': '所有者',
      'employee': '员工',
      'active': '正常',
      'suspended': '已停用',
      'disabled': '已停用',
      'manager': '上级',
      'linked': '飞书已关联',
      'providerFeishu': '飞书 OAuth',
      'providerDev': '开发模式（非真实飞书）',
      'source.feishu-self-built-app': '飞书自建应用',
      'source.feishu-store-app': '飞书商店应用',
      'source.dsh-feishu-plugin': 'DSH 飞书插件',
      'source.manual-import': '手动导入',
      'join.feishu-oauth': '飞书 OAuth 入网',
      'join.development-only': '开发模式入网',
      'join.pairing-code': '旧配对码入网',
      'updated': '更新于',
      'error.load': '读取状态失败',
      'error.action': '操作失败',
      'notice.synced': '已读取最新组织架构与统一上下文。',
      'notice.joined': '飞书登录成功，正在读取组织架构与统一上下文…',
      'notice.loggedOut': '已清除本机保存的中枢登录令牌。',
      'error.expired': '飞书登录已过期，请重新发起。',
    }

    const en = {
      'panel': 'Context Hub',
      'title': 'Agent Context Hub',
      'subtitle': 'Sign in with Feishu to read a network’s organization graph and shared context.',
      'connect.title': 'Connect a hub',
      'connect.intro': 'Enter the Agent Context Hub address and load its networks. Authenticated Feishu users in the same network see the same read-only view; fine-grained access isolation is intentionally deferred.',
      'endpoint': 'Hub gateway address',
      'endpointPh': 'e.g. https://context.example.com, or local debug http://127.0.0.1:8787',
      'discover': 'Load networks',
      'discovering': 'Loading networks…',
      'chooseNetwork': 'Choose a network',
      'networkOption': '{name} · {orgs} companies · {people} people',
      'noNetworks': 'This hub has no networks yet. Create or join one from Agent Company → Unified Context first.',
      'login': 'Sign in with Feishu & view',
      'loggingIn': 'Starting Feishu sign-in…',
      'pendingTitle': 'Waiting for Feishu sign-in',
      'pendingHint': 'Open the Feishu authorization page and finish signing in; this page will enter the read-only view automatically. Code: ',
      'openAuth': 'Open Feishu authorization page',
      'waiting': 'Waiting for sign-in in your browser…',
      'cancel': 'Cancel',
      'connected': 'Signed in to the Context Hub',
      'readonly': 'Read-only',
      'noIsolation': 'Any Feishu-authenticated user in this network can view its complete organization graph and shared context; fine-grained isolation is not enabled in this phase.',
      'devWarning': 'This connection uses a development-only simulated Feishu identity, not real Feishu sign-in.',
      'network': 'Network',
      'identity': 'Signed in as',
      'feishuIdentity': 'Feishu identity matched',
      'devIdentity': 'Development identity',
      'joinedAt': 'Signed in at',
      'lastRefresh': 'Last refresh',
      'never': 'Not loaded yet',
      'refresh': 'Refresh data',
      'refreshing': 'Reading hub data…',
      'logout': 'Sign out locally',
      'confirmLogout': 'Confirm sign-out',
      'orgs': 'Organization graph',
      'shared': 'Unified context · shared network items',
      'orgCount': 'companies',
      'peopleCount': 'people',
      'itemsCount': 'shared items',
      'noOrgs': 'No companies in this network yet.',
      'noItems': 'No shared context items yet. Sync a company profile from Agent Company’s Context network tab.',
      'about': 'About',
      'departments': 'Departments',
      'people': 'People',
      'bots': 'Feishu bots',
      'devices': 'Electronic passports',
      'noDepartment': 'Unassigned department',
      'noPeople': 'No people',
      'noBots': 'No bots',
      'noDevices': 'No passports',
      'owner': 'Owner',
      'employee': 'Employee',
      'active': 'Active',
      'suspended': 'Suspended',
      'disabled': 'Disabled',
      'manager': 'Manager',
      'linked': 'Feishu linked',
      'providerFeishu': 'Feishu OAuth',
      'providerDev': 'Development auth (not real Feishu)',
      'source.feishu-self-built-app': 'Feishu self-built app',
      'source.feishu-store-app': 'Feishu store app',
      'source.dsh-feishu-plugin': 'DSH Feishu plugin',
      'source.manual-import': 'Manual import',
      'join.feishu-oauth': 'Feishu OAuth',
      'join.development-only': 'Development-only',
      'join.pairing-code': 'Legacy pairing code',
      'updated': 'Updated',
      'error.load': 'Failed to read status',
      'error.action': 'Action failed',
      'notice.synced': 'Loaded the latest organization graph and shared context.',
      'notice.joined': 'Feishu sign-in succeeded; loading the organization graph and shared context…',
      'notice.loggedOut': 'Removed the locally saved hub token.',
      'error.expired': 'Feishu sign-in expired. Start again.',
    }

    const CSS = `
.ch-page{min-height:100%;padding:26px 28px 44px;box-sizing:border-box;color:var(--dsw-alias-label-primary);font-size:14px;line-height:1.55}
.ch-inner{max-width:1080px;margin:0 auto}
.ch-head{display:flex;flex-wrap:wrap;gap:12px;align-items:flex-start;margin-bottom:18px}
.ch-head h1{margin:0 0 4px;font-size:26px;line-height:1.25;letter-spacing:-.02em}
.ch-head p{margin:0;color:var(--dsw-alias-label-secondary);max-width:760px}
.ch-badge{display:inline-flex;align-items:center;gap:5px;padding:3px 9px;border-radius:99px;font-size:12px;border:1px solid var(--dsw-alias-border-l1);color:var(--dsw-alias-label-secondary);white-space:nowrap}
.ch-badge.good{color:#147a4b;border-color:color-mix(in srgb,#147a4b 35%,transparent);background:color-mix(in srgb,#147a4b 8%,transparent)}
.ch-card{padding:18px;border:1px solid var(--dsw-alias-border-l1);border-radius:14px;background:var(--dsw-alias-bg-layer-1);margin-bottom:16px}
.ch-form{display:grid;gap:12px}
.ch-form label{display:grid;gap:6px;font-size:12px;font-weight:650}
.ch-input{width:100%;box-sizing:border-box;height:38px;border-radius:9px;border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-2);color:inherit;padding:0 11px;font:inherit}
.ch-actions{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.ch-btn{appearance:none;border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-2);color:inherit;border-radius:8px;height:34px;padding:0 13px;font:inherit;font-weight:600;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;gap:5px;box-sizing:border-box}
.ch-btn:disabled{opacity:.5;cursor:default}
.ch-btn.primary{color:#fff;border-color:#146ef5;background:#146ef5}
.ch-btn.ghost{background:transparent}
.ch-sub{font-size:12px;color:var(--dsw-alias-label-secondary)}
.ch-error{padding:10px 12px;border-radius:9px;margin-bottom:12px;color:#b42318;background:color-mix(in srgb,#b42318 8%,transparent);border:1px solid color-mix(in srgb,#b42318 25%,transparent);overflow-wrap:anywhere}
.ch-notice{padding:10px 12px;border-radius:9px;margin-bottom:12px;color:#147a4b;background:color-mix(in srgb,#147a4b 8%,transparent);border:1px solid color-mix(in srgb,#147a4b 25%,transparent)}
.ch-warn{padding:10px 12px;border-radius:9px;margin-bottom:12px;color:#8d5a00;background:color-mix(in srgb,#b7791f 10%,transparent);border:1px solid color-mix(in srgb,#b7791f 25%,transparent)}
.ch-network-list{display:grid;gap:7px;margin:7px 0 0}
.ch-network{display:flex;align-items:center;gap:8px;padding:9px 10px;border:1px solid var(--dsw-alias-border-l1);border-radius:9px;background:var(--dsw-alias-bg-layer-2);cursor:pointer}
.ch-network.selected{border-color:#146ef5;box-shadow:0 0 0 1px #146ef5 inset}
.ch-network input{margin:0}
.ch-stats{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}
.ch-stat{min-width:120px;flex:1;padding:10px 12px;border:1px solid var(--dsw-alias-border-l1);border-radius:10px;background:var(--dsw-alias-bg-layer-2)}
.ch-stat b{display:block;font-size:20px;line-height:1.2}
.ch-section-title{display:flex;align-items:center;gap:8px;margin:22px 0 10px;font-size:18px}
.ch-org{border:1px solid var(--dsw-alias-border-l1);border-radius:12px;background:var(--dsw-alias-bg-layer-1);margin-bottom:11px;overflow:hidden}
.ch-org > summary{list-style:none;cursor:pointer;padding:13px 15px;display:flex;flex-wrap:wrap;align-items:center;gap:8px}
.ch-org > summary::-webkit-details-marker{display:none}
.ch-org > summary::before{content:'▸';color:var(--dsw-alias-label-secondary)}
.ch-org[open] > summary::before{content:'▾'}
.ch-org-name{font-weight:700;font-size:16px}
.ch-org-body{padding:0 15px 15px;border-top:1px solid var(--dsw-alias-border-l1)}
.ch-org-about{margin:10px 0 0;color:var(--dsw-alias-label-secondary);font-size:12px;overflow-wrap:anywhere}
.ch-cols{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:12px;margin-top:12px}
.ch-block{min-width:0;padding:11px 12px;border:1px solid var(--dsw-alias-border-l1);border-radius:10px;background:var(--dsw-alias-bg-layer-2)}
.ch-block h4{margin:0 0 7px;font-size:12px;color:var(--dsw-alias-label-secondary);letter-spacing:.02em}
.ch-dept{padding:6px 0;border-top:1px dashed var(--dsw-alias-border-l1)}
.ch-dept:first-of-type{border-top:0;padding-top:0}
.ch-dept-name{font-weight:650;font-size:13px}
.ch-dept-sub{font-size:12px;color:var(--dsw-alias-label-secondary);margin-left:6px}
.ch-person{display:flex;flex-wrap:wrap;gap:4px 8px;align-items:baseline;padding:3px 0 3px 9px;border-left:2px solid color-mix(in srgb,#146ef5 30%,transparent);margin:3px 0 3px 5px}
.ch-person b{font-size:12px}
.ch-chip{display:inline-flex;align-items:center;gap:4px;padding:1px 6px;border-radius:99px;background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l1);font-size:11px;color:var(--dsw-alias-label-secondary);white-space:nowrap}
.ch-mini-list{display:grid;gap:5px;margin:0;padding:0;list-style:none}
.ch-mini-list li{font-size:12px;overflow-wrap:anywhere}
.ch-empty{font-size:12px;color:var(--dsw-alias-label-secondary);padding:5px 0}
.ch-context-item{padding:12px 14px;border:1px solid var(--dsw-alias-border-l1);border-radius:11px;background:var(--dsw-alias-bg-layer-1);margin-bottom:9px}
.ch-context-head{display:flex;flex-wrap:wrap;align-items:center;gap:7px;margin-bottom:4px}
.ch-context-title{font-weight:700;overflow-wrap:anywhere}
.ch-context-body{white-space:pre-wrap;overflow-wrap:anywhere;color:var(--dsw-alias-label-secondary);font-size:13px}
.ch-code{font-size:22px;font-weight:700;letter-spacing:.16em;padding:4px 9px;border-radius:8px;background:var(--dsw-alias-bg-layer-2);border:1px solid var(--dsw-alias-border-l1);white-space:nowrap}
.ch-code-inline{font-size:12px;padding:2px 6px;border-radius:6px;background:var(--dsw-alias-bg-layer-2);border:1px solid var(--dsw-alias-border-l1);overflow-wrap:anywhere}
.ch-endpoint{overflow-wrap:anywhere;font-size:12px;color:var(--dsw-alias-label-secondary)}
@media (max-width:760px){.ch-page{padding:18px 14px 34px}.ch-cols{grid-template-columns:minmax(0,1fr)}}
`

    function fmt(value) {
      if (!value) return '—'
      const date = new Date(value)
      if (Number.isNaN(date.getTime())) return String(value)
      return date.toLocaleString()
    }

    function NetworkIcon({ size = 16 }) {
      return h('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true },
        h('circle', { cx: 12, cy: 5, r: 2.2 }), h('circle', { cx: 5, cy: 18, r: 2.2 }), h('circle', { cx: 19, cy: 18, r: 2.2 }),
        h('path', { d: 'M10.7 6.8 6.2 16M13.3 6.8 17.8 16M7.2 18h9.6' }))
    }

    function roleLabel(t, role) {
      if (role === 'owner') return t('owner')
      if (role === 'employee') return t('employee')
      return role || ''
    }

    function statusLabel(t, status) {
      if (status === 'active') return t('active')
      if (status === 'suspended') return t('suspended')
      if (status === 'disabled') return t('disabled')
      return status || ''
    }

    function orderedDepartments(departments) {
      const known = new Set(departments.map(d => d.id))
      const children = new Map()
      for (const dept of departments) {
        const parent = dept.parentId && known.has(dept.parentId) ? dept.parentId : '__root__'
        if (!children.has(parent)) children.set(parent, [])
        children.get(parent).push(dept)
      }
      for (const list of children.values()) list.sort((a, b) => String(a.name).localeCompare(String(b.name)))
      const rows = [], seen = new Set()
      const visit = (parent, depth) => {
        for (const dept of children.get(parent) || []) {
          if (seen.has(dept.id)) continue
          seen.add(dept.id); rows.push({ dept, depth }); visit(dept.id, depth + 1)
        }
      }
      visit('__root__', 0)
      for (const dept of departments) if (!seen.has(dept.id)) rows.push({ dept, depth: 0 })
      return rows
    }

    function PersonRow({ t, person, names }) {
      const m = person.membership || {}
      const helper = m.managerId ? names.get(m.managerId) : ''
      return h('div', { className: 'ch-person' },
        h('b', null, person.name || '—'),
        m.title && h('span', { className: 'ch-sub' }, m.title),
        m.role && h('span', { className: 'ch-chip' }, roleLabel(t, m.role)),
        m.status && m.status !== 'active' && h('span', { className: 'ch-chip' }, statusLabel(t, m.status)),
        person.identityLinked && h('span', { className: 'ch-chip' }, t('linked')),
        helper && h('span', { className: 'ch-sub' }, `${t('manager')}: ${helper}`))
    }

    function OrganizationCard({ t, view }) {
      const org = view.organization || {}
      const departments = view.departments || [], people = view.people || [], bots = view.bots || [], devices = view.devices || []
      const names = new Map(people.map(p => [p.id, p.name]))
      const knownDepartments = new Set(departments.map(d => d.id))
      const rows = orderedDepartments(departments)
      const unassigned = people.filter(p => !p.membership?.departmentId || !knownDepartments.has(p.membership.departmentId))
      const departmentRows = rows.map(({ dept, depth }) => {
        const members = people.filter(p => p.membership?.departmentId === dept.id)
        return h('div', { key: dept.id, className: 'ch-dept', style: { marginLeft: depth * 14 } },
          h('span', { className: 'ch-dept-name' }, dept.name),
          h('span', { className: 'ch-dept-sub' }, `${members.length}`),
          members.map(person => h(PersonRow, { key: person.id, t, person, names })))
      })
      const unassignedBlock = unassigned.length > 0 && h('div', { className: 'ch-dept' },
        h('span', { className: 'ch-dept-name' }, rows.length ? t('noDepartment') : t('people')),
        unassigned.map(person => h(PersonRow, { key: person.id, t, person, names })))
      const botsBlock = bots.length === 0
        ? h('div', { className: 'ch-empty' }, t('noBots'))
        : h('ul', { className: 'ch-mini-list' }, bots.map(bot => h('li', { key: bot.id },
          h('b', null, bot.name), ' · ', t(`source.${bot.source}`), ' · ',
          `${t('owner')}: ${names.get(bot.ownerPersonId) || bot.ownerPersonId}`,
          bot.status !== 'active' ? ` · ${statusLabel(t, bot.status)}` : '')))
      const devicesBlock = devices.length === 0
        ? h('div', { className: 'ch-empty' }, t('noDevices'))
        : h('ul', { className: 'ch-mini-list' }, devices.map(device => h('li', { key: device.id },
          h('b', null, device.name || device.deviceId), ' · ', names.get(device.ownerPersonId) || device.ownerPersonId, ' · ',
          t(`join.${device.joinMethod}`) || device.joinMethod,
          device.status !== 'active' ? ` · ${statusLabel(t, device.status)}` : '')))
      return h('details', { className: 'ch-org', open: true },
        h('summary', null, h('span', { className: 'ch-org-name' }, org.name || '—'),
          h('span', { className: 'ch-chip' }, `${people.length} ${t('peopleCount')}`),
          h('span', { className: 'ch-chip' }, `${departments.length} ${t('departments')}`),
          h('span', { className: 'ch-chip' }, `${bots.length} ${t('bots')}`),
          h('span', { className: 'ch-chip' }, `${devices.length} ${t('devices')}`)),
        h('div', { className: 'ch-org-body' },
          org.about && h('p', { className: 'ch-org-about' }, org.about),
          h('div', { className: 'ch-cols' },
            h('section', { className: 'ch-block' },
              h('h4', null, t('departments'), ' · ', t('people')),
              rows.length === 0 && unassigned.length === 0 && h('div', { className: 'ch-empty' }, t('noPeople')),
              departmentRows, unassignedBlock),
            h('div', { style: { display: 'grid', gap: '10px', alignContent: 'start' } },
              h('section', { className: 'ch-block' }, h('h4', null, t('bots')), botsBlock),
              h('section', { className: 'ch-block' }, h('h4', null, t('devices')), devicesBlock)))))
    }

    function ContextHubPage(props) {
      const t = props.t
      const [info, setInfo] = React.useState(null)
      const [endpoint, setEndpoint] = React.useState('')
      const [networks, setNetworks] = React.useState([])
      const [networkId, setNetworkId] = React.useState('')
      const [busy, setBusy] = React.useState('')
      const [error, setError] = React.useState('')
      const [notice, setNotice] = React.useState('')
      const [confirmLogout, setConfirmLogout] = React.useState(false)

      async function send(payload) {
        const response = await fetch('context-hub/action', { method: 'POST', headers: { 'content-type': 'application/json', accept: 'application/json' }, body: JSON.stringify(payload) })
        const data = await response.json().catch(() => null)
        if (!response.ok || !data?.ok) throw new Error(data?.error || `HTTP ${response.status}`)
        return data
      }
      async function getStatus() {
        const response = await fetch('context-hub/status', { headers: { accept: 'application/json' } })
        const data = await response.json().catch(() => null)
        if (!response.ok || !data?.ok) throw new Error(data?.error || `HTTP ${response.status}`)
        return data
      }
      async function loadStatus() {
        setError('')
        try {
          const payload = await getStatus()
          setInfo(payload)
          if (payload.endpoint) setEndpoint(payload.endpoint)
          if (payload.joined && !payload.snapshot) {
            setBusy('refresh')
            try {
              const fresh = await send({ action: 'refresh' })
              setInfo(fresh); setNotice(t('notice.synced'))
            } catch (e) { setError(String(e?.message || e)) } finally { setBusy('') }
          }
        } catch (e) { setError(String(e?.message || e)) }
      }
      React.useEffect(() => { void loadStatus() }, [])

      async function discoverNow(event) {
        event?.preventDefault?.()
        if (!endpoint.trim() || busy) return
        setBusy('discover'); setError(''); setNotice(''); setNetworks([]); setNetworkId('')
        try {
          const payload = await send({ action: 'discover', endpoint: endpoint.trim() })
          setEndpoint(payload.endpoint || endpoint.trim()); setNetworks(payload.networks || [])
          if (payload.networks?.length === 1) setNetworkId(payload.networks[0].id)
        } catch (e) { setError(String(e?.message || e)) } finally { setBusy('') }
      }

      async function loginNow() {
        if (!networkId || busy) return
        setBusy('begin'); setError(''); setNotice('')
        try { const payload = await send({ action: 'begin', endpoint: endpoint.trim(), networkId }); setInfo(payload) }
        catch (e) { setError(String(e?.message || e)) } finally { setBusy('') }
      }

      async function refreshNow() {
        if (busy) return
        setBusy('refresh'); setError(''); setNotice('')
        try { const payload = await send({ action: 'refresh' }); setInfo(payload); setNotice(t('notice.synced')) }
        catch (e) { setError(String(e?.message || e)); try { setInfo(await getStatus()) } catch { /* keep current error */ } }
        finally { setBusy('') }
      }

      async function logoutNow() {
        if (busy) return
        setBusy('disconnect'); setError(''); setNotice('')
        try {
          const payload = await send({ action: 'disconnect' }); setInfo(payload); setNetworks([]); setNetworkId(''); setEndpoint(''); setConfirmLogout(false); setNotice(t('notice.loggedOut'))
        } catch (e) { setError(String(e?.message || e)) } finally { setBusy('') }
      }

      const pending = info?.pending || null
      const pendingId = pending?.flowId || ''
      React.useEffect(() => {
        if (!pendingId) return
        let stopped = false, timer = null
        const tick = async () => {
          try {
            const payload = await send({ action: 'poll' })
            if (stopped) return
            setInfo(payload)
            if (payload.authStatus === 'joined') {
              setBusy('refresh'); setNotice(t('notice.joined'))
              try {
                const fresh = await send({ action: 'refresh' })
                setInfo(fresh); setNotice(t('notice.synced'))
              } catch (e) { setError(String(e?.message || e)) }
              finally { setBusy('') }
              return
            }
            if (payload.authStatus === 'expired' || payload.authStatus === 'denied') { setError(t('error.expired')); return }
            timer = setTimeout(tick, 1300)
          } catch (e) {
            if (!stopped) { setError(String(e?.message || e)); timer = setTimeout(tick, 3500) }
          }
        }
        timer = setTimeout(tick, 1000)
        return () => { stopped = true; clearTimeout(timer) }
      }, [pendingId])

      if (!info) return h('div', { className: 'ch-page' }, h('style', null, CSS), h('div', { className: 'ch-inner' },
        error && h('div', { className: 'ch-error', role: 'alert' }, error),
        h('div', { className: 'ch-sub', role: 'status' }, t('discovering'))))

      const joined = Boolean(info.joined)
      const snapshot = info.snapshot
      const dev = info.provider === 'feishu-dev'
      const organizations = snapshot?.organizations || []
      const items = snapshot?.items || []
      const peopleCount = organizations.reduce((sum, org) => sum + (org.people?.length || 0), 0)
      const selectedNetwork = networks.find(n => n.id === networkId)

      const header = h('header', { className: 'ch-head' },
        h('span', { className: 'ch-badge', 'aria-hidden': true }, h(NetworkIcon, { size: 18 })),
        h('div', null, h('h1', null, t('title')), h('p', null, t('subtitle'))),
        joined && h('span', { className: 'ch-badge good', style: { marginLeft: 'auto' } }, t('readonly')))

      const pendingCard = pending && h('section', { className: 'ch-card' },
        h('div', { className: 'ch-section-title' }, h('b', null, t('pendingTitle')), h('span', { className: 'ch-chip' }, pending.provider === 'feishu-dev' ? t('providerDev') : t('providerFeishu'))),
        pending.provider === 'feishu-dev' && h('div', { className: 'ch-warn', role: 'note' }, t('devWarning')),
        h('p', { className: 'ch-sub' }, t('pendingHint'), h('span', { className: 'ch-code' }, pending.userCode)),
        h('div', { className: 'ch-actions' },
          h('a', { className: 'ch-btn primary', href: pending.verificationUrl, target: '_blank', rel: 'noopener noreferrer' }, t('openAuth')),
          h('button', { type: 'button', className: 'ch-btn ghost', disabled: !!busy, onClick: logoutNow }, t('cancel'))),
        h('div', { className: 'ch-sub', role: 'status', style: { marginTop: '10px' } }, t('waiting')))

      const connectCard = h('section', { className: 'ch-card' },
        h('h2', { style: { margin: '0 0 5px', fontSize: '18px' } }, t('connect.title')),
        h('p', { className: 'ch-sub', style: { margin: '0 0 14px' } }, t('connect.intro')),
        h('form', { className: 'ch-form', onSubmit: discoverNow },
          h('label', null, t('endpoint'), h('input', { className: 'ch-input', type: 'url', inputMode: 'url', required: true, value: endpoint, onChange: e => { setEndpoint(e.target.value); setNetworks([]); setNetworkId(''); setError(''); setNotice('') }, disabled: !!busy, placeholder: t('endpointPh'), autoComplete: 'off', spellCheck: false })),
          h('div', { className: 'ch-actions' }, h('button', { type: 'submit', className: 'ch-btn primary', disabled: !!busy || !endpoint.trim() }, busy === 'discover' ? t('discovering') : t('discover')))),
        networks.length === 0 && !busy && h('p', { className: 'ch-sub', style: { marginBottom: 0 } }, t('noNetworks')),
        networks.length > 0 && h('div', { style: { marginTop: '15px' } },
          h('div', { className: 'ch-sub' }, t('chooseNetwork')),
          h('div', { className: 'ch-network-list', role: 'radiogroup', 'aria-label': t('chooseNetwork') }, networks.map(net => h('label', { key: net.id, className: 'ch-network' + (networkId === net.id ? ' selected' : '') },
            h('input', { type: 'radio', name: 'context-hub-network', checked: networkId === net.id, onChange: () => setNetworkId(net.id) }),
            h('span', null, t('networkOption').replace('{name}', net.name).replace('{orgs}', String(net.counts.organizations)).replace('{people}', String(net.counts.people)))))),
          h('div', { className: 'ch-actions', style: { marginTop: '12px' } },
            h('button', { type: 'button', className: 'ch-btn primary', disabled: !!busy || !networkId, onClick: loginNow }, busy === 'begin' ? t('loggingIn') : t('login')))),
        networks.length > 0 && selectedNetwork && h('p', { className: 'ch-sub' }, `${t('itemsCount')}: ${selectedNetwork.counts.sharedItems}`))

      const statusCard = h('section', { className: 'ch-card' },
        h('div', { className: 'ch-actions', style: { justifyContent: 'space-between' } },
          h('div', null, h('strong', null, info.network?.name || '—'), h('div', { className: 'ch-endpoint' }, info.endpoint)),
          h('div', { className: 'ch-actions' },
            h('button', { type: 'button', className: 'ch-btn primary', disabled: !!busy, onClick: refreshNow }, busy === 'refresh' ? t('refreshing') : t('refresh')),
            confirmLogout
              ? h(React.Fragment, null, h('button', { type: 'button', className: 'ch-btn', disabled: !!busy, onClick: logoutNow }, t('confirmLogout')), h('button', { type: 'button', className: 'ch-btn ghost', disabled: !!busy, onClick: () => setConfirmLogout(false) }, t('cancel')))
              : h('button', { type: 'button', className: 'ch-btn ghost', disabled: !!busy, onClick: () => setConfirmLogout(true) }, t('logout')))),
        h('div', { className: 'ch-stats' },
          h('div', { className: 'ch-stat' }, h('b', null, String(organizations.length)), t('orgCount')),
          h('div', { className: 'ch-stat' }, h('b', null, String(peopleCount)), t('peopleCount')),
          h('div', { className: 'ch-stat' }, h('b', null, String(items.length)), t('itemsCount')),
          h('div', { className: 'ch-stat' }, h('b', { style: { fontSize: '14px' } }, info.person?.name || '—'), t('identity'))),
        h('div', { className: 'ch-sub' }, `${dev ? t('devIdentity') : t('feishuIdentity')} · ${t('joinedAt')}: ${fmt(info.joinedAt)} · ${t('lastRefresh')}: ${info.lastRefresh ? fmt(info.lastRefresh) : t('never')}`))

      const orgSection = h('section', null,
        h('h2', { className: 'ch-section-title' }, t('orgs'), h('span', { className: 'ch-chip' }, String(organizations.length))),
        organizations.length === 0 && h('div', { className: 'ch-card ch-sub' }, t('noOrgs')),
        organizations.map(view => h(OrganizationCard, { key: view.organization?.id || view.organization?.name, t, view })))

      const itemCards = items.slice().reverse().map(item => h('article', { key: item.id, className: 'ch-context-item' },
        h('div', { className: 'ch-context-head' },
          h('span', { className: 'ch-chip' }, item.kind),
          h('span', { className: 'ch-context-title' }, item.title)),
        h('div', { className: 'ch-sub' }, `${organizations.find(o => o.organization?.id === item.sourceMemberId)?.organization?.name || item.sourceMemberId || '—'} · ${t('updated')} ${fmt(item.updatedAt)}`),
        h('div', { className: 'ch-context-body', style: { marginTop: '6px' } }, item.content),
        item.tags?.length > 0 && h('div', { className: 'ch-actions', style: { marginTop: '7px' } }, item.tags.map(tag => h('span', { key: tag, className: 'ch-chip' }, tag)))))

      const sharedSection = h('section', null,
        h('h2', { className: 'ch-section-title' }, t('shared'), h('span', { className: 'ch-chip' }, String(items.length))),
        items.length === 0 && h('div', { className: 'ch-card ch-sub' }, t('noItems')),
        itemCards)

      const body = joined
        ? [dev && h('div', { key: 'dev', className: 'ch-warn', role: 'note' }, t('devWarning')), statusCard,
          h('div', { key: 'isolation', className: 'ch-warn', role: 'note' }, t('noIsolation')), orgSection, sharedSection]
        : [pending ? pendingCard : connectCard]

      return h('div', { className: 'ch-page' }, h('style', null, CSS), h('div', { className: 'ch-inner' },
        header,
        error && h('div', { className: 'ch-error', role: 'alert' }, error),
        notice && h('div', { className: 'ch-notice', role: 'status' }, notice),
        body))
    }

    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'context-hub: dictionaries')
        const t = ctx.locale.bind(NS)
        ctx.effect(() => ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
          name: 'sidebar.panellist', id: 'context-hub', order: 13, locale: NS, label: () => t('panel'),
        }, NetworkIcon)), 'context-hub: sidebar entry')
        ctx.effect(() => ctx.slots.inject('main', () => ctx.slots.register({
          name: 'main', key: 'context-hub', locale: NS,
        }, ContextHubPage)), 'context-hub: main page')
      },
    }
  },
})
