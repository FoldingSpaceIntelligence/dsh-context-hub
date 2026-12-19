window.__ModuleLoader__.load({
  id: '@foldingspaceintelligence/dsh-context-hub',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const NS = 'context-hub'
    const clientVersion = '0.3.2'

    const zh = {
      'panel': 'Context Hub',
      'title': 'Agent Context Hub',
      'subtitle': '用飞书身份登录，只读查看一个网络里的公司组织架构和共享上下文。',
      'connect.title': '连接 Context Hub',
      'connect.intro': '填写 Context Hub 网关地址并读取网络。同一个网络里的飞书用户登录后都看到同一份只读视图；当前暂不做细粒度权限隔离。',
      'endpoint': 'Context Hub 网关地址',
      'endpointPh': '例如 https://context.example.com，或本机调试 http://127.0.0.1:8787',
      'discover': '读取网络',
      'discovering': '正在读取网络…',
      'chooseNetwork': '选择要进入的网络',
      'networkOption': '{name} · {orgs} 个公司 · {people} 人',
      'noNetworks': '这个 Context Hub 还没有创建网络。请先在 Agent Company 的统一上下文里创建或加入一个 Context 网络。',
      'login': '飞书登录并查看',
      'loggingIn': '正在发起飞书登录…',
      'pendingTitle': '等待飞书登录',
      'pendingHint': '打开飞书授权页并完成登录，本页会自动进入只读视图。验证码：',
      'openAuth': '打开飞书授权页',
      'waiting': '等待你在浏览器完成飞书登录…',
      'cancel': '取消',
      'connected': '已登录 Context Hub',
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
      'refreshing': '正在读取 Context Hub 数据…',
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
      'notice.loggedOut': '已清除本机保存的 Context Hub 登录令牌。',
      'error.expired': '飞书登录已过期，请重新发起。',
      'app.title': '专用飞书应用',
      'app.intro': '用于 Context Hub 的飞书登录。通过官方 lark-cli 一键创建，App ID 自动读取；App Secret 保存在本机 lark-cli 凭据存储，不显示、不写入本插件配置。',
      'app.loading': '正在读取本机飞书应用配置…',
      'app.cliMissing': '未找到 lark-cli。请先启用 DSH 的飞书插件，或在插件配置里提供 larkCliPath。',
      'app.create': '创建专用飞书应用',
      'app.creating': '正在准备飞书创建链接…',
      'app.scanHint': '请在飞书中打开下面的链接或扫码并完成应用创建；完成后这里会自动显示 App ID。',
      'app.pending': '等待你在飞书完成应用创建…',
      'app.failed': '创建流程失败',
      'app.retry': '重试',
      'app.ready': '应用已创建',
      'app.boundHint': '已绑定；点击展开查看 App ID、审核状态与安全设置。',
      'app.appId': 'App ID',
      'app.appName': '应用名称',
      'app.profile': 'lark-cli profile',
      'app.brand': '品牌',
      'app.redirectUrls': '已登记的回调 URL',
      'app.redirectNone': '尚未登记 OAuth 回调 URL。请在开发者后台的安全设置中添加网关的 /auth/feishu/callback。',
      'app.openSecurity': '打开安全设置',
      'app.secretStored': 'App Secret 已保存在本机 lark-cli 凭据存储中，页面不显示。',
      'app.copy': '复制 App ID',
      'app.copied': '已复制',
      'app.copyFailed': '复制失败，请手动选择 App ID。',
      'app.submitReview': '提交发布审核',
      'app.submitting': '正在提交飞书发布审核…',
      'app.openReview': '打开发布/审核页面',
      'app.publishNone': '尚未提交发布审核。',
      'app.publishSubmitted': '已提交审核 · 版本 {version}',
      'app.reviewSubmitted': '已成功向飞书提交发布审核。',
      'app.refreshReview': '刷新审核状态',
      'app.refreshingReview': '正在读取飞书审核状态…',
      'app.reviewRefreshed': '已读取飞书应用的最新审核状态。',
      'app.submitUnavailable': '当前没有可用的 lark-cli，无法提交发布审核。',
      'update.check': '检查更新', 'update.checkAgain': '再次检查', 'update.checking': '正在检查…',
      'update.available': '发现新版本 v{version}', 'update.latest': '已是最新',
      'update.updateTo': '更新到 v{version}', 'update.updating': '正在更新…',
      'update.updatingHint': '正在从 GitHub 安装新版。更新期间「Context Hub」会从侧栏和插件列表短暂消失（可能 1–3 分钟），请等待，不要到「发现」重复点安装。',
      'update.installed': 'v{version} 已安装，正在刷新…', 'update.restartRequired': 'v{version} 已安装，重启 DSH 后生效。',
      'update.lastUpdated': '上次更新 v{from} → v{to} 已完成。',
      'update.lastFailed': '上次更新到 v{to} 未完成：{message}',
      'update.lastIncomplete': '上次更新到 v{to} 没有完成，可重新检查更新；更新期间请勿到「发现」重复安装。',
      'update.failed': '检查更新失败', 'update.failedShort': '操作失败：{message}',
      'update.networkRetry': '连接中断，正在核对新版是否已安装…',
      'update.verifyFailed': '未能确认新版已生效。请完全退出并重新打开 DSH，再到「插件」页确认 @foldingspaceintelligence/dsh-context-hub 的版本。',
      'update.timeout': '等待新版生效超时。请完全退出并重新打开 DSH，并在「插件」页确认只剩新版 Context Hub 插件。',
      'version.mismatch': '前后端版本未对齐：页面 v{client}，宿主 v{host}。请完全退出并重新打开 DSH。',
      'update.reason.registry': '当前为 npm 安装，请到 DSH 的插件页检查版本并更新。',
      'update.reason.not-git': '当前不是固定提交的 Git 安装，无法使用站内一键更新；请按文档从插件索引重新安装。',
      'update.reason.not-installed': 'DSH 没有把本插件列为当前 profile 的安装，无法自动更新。',
      'update.reason.manager-unavailable': 'DSH 插件管理器不可用，无法自动更新。',
      'update.reason.unsupported-source': '更新索引中的版本不是可用的 Git 来源。',
      'update.reason.unknown': '当前安装方式无法使用站内一键更新。',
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
      'app.title': 'Dedicated Feishu app',
      'app.intro': 'Used for Context Hub Feishu sign-in. It is created with the official lark-cli one-click flow; the App ID is read automatically. App Secret stays in lark-cli’s local credential store and is never displayed or saved in this plugin’s settings.',
      'app.loading': 'Reading the local Feishu app configuration…',
      'app.cliMissing': 'lark-cli was not found. Enable DSH’s Feishu plugin first, or provide larkCliPath in the plugin configuration.',
      'app.create': 'Create dedicated Feishu app',
      'app.creating': 'Preparing your Feishu app creation link…',
      'app.scanHint': 'Open the link or scan the code in Feishu to create the app. Its App ID will appear here automatically when finished.',
      'app.pending': 'Waiting for you to finish app creation in Feishu…',
      'app.failed': 'App creation failed',
      'app.retry': 'Retry',
      'app.ready': 'App created',
      'app.boundHint': 'Bound. Expand for the App ID, review status and security settings.',
      'app.appId': 'App ID',
      'app.appName': 'App name',
      'app.profile': 'lark-cli profile',
      'app.brand': 'Brand',
      'app.redirectUrls': 'Registered callback URLs',
      'app.redirectNone': 'No OAuth callback URL is registered. Add the gateway’s /auth/feishu/callback in the developer console’s Security settings.',
      'app.openSecurity': 'Open security settings',
      'app.secretStored': 'App Secret is stored in lark-cli’s local credential store and is not shown on this page.',
      'app.copy': 'Copy App ID',
      'app.copied': 'Copied',
      'app.copyFailed': 'Copy failed. Select and copy the App ID manually.',
      'app.submitReview': 'Submit for release review',
      'app.submitting': 'Submitting Feishu release review…',
      'app.openReview': 'Open release / review page',
      'app.publishNone': 'No release review has been submitted yet.',
      'app.publishSubmitted': 'Submitted for review · version {version}',
      'app.reviewSubmitted': 'Successfully submitted the release review to Feishu.',
      'app.refreshReview': 'Refresh review status',
      'app.refreshingReview': 'Reading Feishu review status…',
      'app.reviewRefreshed': 'Read the latest review status from Feishu.',
      'app.submitUnavailable': 'lark-cli is not available, so the review cannot be submitted.',
      'update.check': 'Check for updates', 'update.checkAgain': 'Check again', 'update.checking': 'Checking…',
      'update.available': 'Version v{version} is available', 'update.latest': 'Up to date',
      'update.updateTo': 'Update to v{version}', 'update.updating': 'Updating…',
      'update.updatingHint': 'Installing the new release from GitHub. The Context Hub panel briefly disappears from the sidebar and plugin list (1–3 minutes). Please wait and do not install again from Discover.',
      'update.installed': 'v{version} installed. Refreshing…', 'update.restartRequired': 'v{version} installed. Restart DSH to apply it.',
      'update.lastUpdated': 'Last update v{from} → v{to} completed.',
      'update.lastFailed': 'Last update to v{to} did not finish: {message}',
      'update.lastIncomplete': 'Last update to v{to} did not finish. Check for updates again, and do not reinstall from Discover while an update is running.',
      'update.failed': 'Update check failed', 'update.failedShort': 'Action failed: {message}',
      'update.networkRetry': 'The connection dropped. Checking whether the new version is installed…',
      'update.verifyFailed': 'Could not confirm the new version. Quit and reopen DSH completely, then confirm the @foldingspaceintelligence/dsh-context-hub version in Plugins.',
      'update.timeout': 'Timed out waiting for the new version. Quit and reopen DSH completely, then confirm in Plugins that only the new Context Hub plugin remains.',
      'version.mismatch': 'Frontend and Host versions differ: page v{client}, Host v{host}. Quit and reopen DSH completely.',
      'update.reason.registry': 'This is an npm installation. Check and update it from the DSH Plugins page.',
      'update.reason.not-git': 'This is not a commit-pinned Git install, so the in-plugin updater cannot replace it. Reinstall from the plugin index as documented.',
      'update.reason.not-installed': 'DSH does not list this plugin as installed in the current profile.',
      'update.reason.manager-unavailable': 'The DSH plugin manager is unavailable.',
      'update.reason.unsupported-source': 'The listed version is not a usable Git source.',
      'update.reason.unknown': 'This installation cannot use the in-plugin updater.',
    }

    const CSS = `
.ch-page{height:100%;overflow-y:auto;overflow-x:hidden;padding:26px 28px 44px;box-sizing:border-box;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font-size:14px;line-height:1.55;overscroll-behavior:contain}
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
.ch-app-head{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.ch-app-head h2{margin:0;font-size:18px}
.ch-app-folded>summary{display:flex;flex-wrap:wrap;align-items:center;gap:8px;cursor:pointer;list-style:none}
.ch-app-folded>summary::-webkit-details-marker{display:none}
.ch-app-folded>summary::before{content:'▸';display:inline-block;font-size:14px;color:var(--dsw-alias-label-secondary);transition:transform .15s}
.ch-app-folded[open]>summary::before{transform:rotate(90deg)}
.ch-app-summary-title{font-size:18px;font-weight:650}
.ch-app-expanded{margin-top:10px}
.ch-app-body{display:flex;flex-wrap:wrap;gap:16px;align-items:flex-start;margin-top:10px}
.ch-app-main{flex:1;min-width:230px}
.ch-app-qr{flex:0 0 auto}
.ch-app-qr img{display:block;width:190px;height:190px;padding:7px;box-sizing:border-box;border-radius:12px;background:#fff;border:1px solid var(--dsw-alias-border-l1)}
.ch-app-meta{display:grid;gap:4px;margin:7px 0}
.ch-app-meta b{font-size:12px;color:var(--dsw-alias-label-secondary);font-weight:600}
.ch-head-tools{display:inline-flex;flex-wrap:wrap;gap:8px;align-items:center;margin-left:auto}
.ch-version{display:inline-block;border:1px solid var(--dsw-alias-border-l1);border-radius:7px;font-size:13px;line-height:1.5;vertical-align:middle;padding:1px 7px;font-variant-numeric:tabular-nums}
.ch-version-button{display:inline-flex;align-items:center;gap:5px;cursor:pointer;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);font-family:inherit}
.ch-version-button:hover:not(:disabled){border-color:var(--dsw-alias-brand-primary);background:color-mix(in srgb,var(--dsw-alias-brand-primary) 8%,var(--dsw-alias-bg-layer-1))}
.ch-version-button:disabled{cursor:default;opacity:.8}
.ch-version-button.available{border-color:var(--dsw-alias-brand-primary);color:var(--dsw-alias-brand-primary);font-weight:600}
.ch-version-icon{font-size:14px;line-height:1}
.ch-update{display:inline-flex;flex-wrap:wrap;align-items:center;gap:6px 8px}
.ch-update-status{max-width:360px;font-size:12px;line-height:1.45;text-align:left;color:var(--dsw-alias-label-secondary);overflow-wrap:anywhere}
.ch-update-status.error{color:var(--dsw-alias-state-error-primary)}
.ch-update-status.warn{color:var(--dsw-alias-state-warn-primary)}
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

    function FeishuAppPanel({ t }) {
      const [app, setApp] = React.useState(null)
      const [busy, setBusy] = React.useState('')
      const [error, setError] = React.useState('')
      const [notice, setNotice] = React.useState('')
      const [copied, setCopied] = React.useState(false)

      async function getApp() {
        const response = await fetch('context-hub/feishu-app', { headers: { accept: 'application/json' } })
        const data = await response.json().catch(() => null)
        if (!response.ok || !data?.ok) throw new Error(data?.error || `HTTP ${response.status}`)
        return data
      }
      async function act(action, extra = {}) {
        setBusy(action); setError(''); setNotice('')
        try {
          const response = await fetch('context-hub/feishu-app/action', { method: 'POST', headers: { 'content-type': 'application/json', accept: 'application/json' }, body: JSON.stringify({ action, ...extra }) })
          const data = await response.json().catch(() => null)
          if (!response.ok || !data?.ok) throw new Error(data?.error || `HTTP ${response.status}`)
          setApp(data)
          if (action === 'submit-review' && data.publish?.status === 'submitted') setNotice(t('app.reviewSubmitted'))
          if (action === 'refresh-review') setNotice(t('app.reviewRefreshed'))
        } catch (e) { setError(String(e?.message || e)) } finally { setBusy('') }
      }
      async function load() {
        try { setApp(await getApp()) } catch (e) { setError(String(e?.message || e)) }
      }
      React.useEffect(() => { void load() }, [])
      const phase = app?.phase || ''
      React.useEffect(() => {
        if (phase !== 'pending') return
        let stopped = false
        const timer = setInterval(async () => {
          try {
            const fresh = await getApp()
            if (!stopped) setApp(fresh)
          } catch { /* transient poll error: keep waiting and try again */ }
        }, 1500)
        return () => { stopped = true; clearInterval(timer) }
      }, [phase])

      const copyId = async () => {
        try { await navigator.clipboard.writeText(app.appId); setCopied(true); setError('') }
        catch { setError(t('app.copyFailed')) }
      }

      if (!app) return h('section', { className: 'ch-card' },
        h('div', { className: 'ch-app-head' }, h('h2', null, t('app.title'))),
        h('div', { className: 'ch-sub', role: 'status' }, error || t('app.loading')))

      const publish = app.publish || { status: 'none' }
      const pending = app.phase === 'pending'
      const ready = app.phase === 'ready' || Boolean(app.appId)
      const pendingBlock = pending && h('div', { className: 'ch-app-body' },
        h('div', { className: 'ch-app-main' },
          h('p', { className: 'ch-sub' }, t('app.scanHint')),
          h('div', { className: 'ch-actions' },
            app.verificationUrl && h('a', { className: 'ch-btn primary', href: app.verificationUrl, target: '_blank', rel: 'noopener noreferrer' }, t('app.create')),
            h('span', { className: 'ch-sub', role: 'status' }, t('app.pending')))),
        app.qrDataUrl && h('div', { className: 'ch-app-qr' }, h('img', { src: app.qrDataUrl, alt: 'Feishu app creation QR', width: 190, height: 190 })))

      const startBlock = !pending && !ready && h('div', { className: 'ch-actions', style: { marginTop: '12px' } },
        h('button', { type: 'button', className: 'ch-btn primary', disabled: !!busy || !app.available, onClick: () => act('start') }, busy === 'start' ? t('app.creating') : app.phase === 'failed' ? t('app.retry') : t('app.create')))

      const failedBlock = app.phase === 'failed' && h('div', { className: 'ch-error', role: 'alert', style: { marginTop: '10px' } }, app.error || t('app.failed'))

      const publishStatus = publish.status === 'submitted'
        ? h('div', { className: 'ch-notice', role: 'status' }, t('app.publishSubmitted').replace('{version}', publish.version || '—'), publish.versionId ? ` · ${publish.versionId}` : '')
        : publish.status === 'none'
          ? h('div', { className: 'ch-sub' }, t('app.publishNone'))
          : publish.status === 'approved' || publish.status === 'reviewing' || publish.status === 'not_submitted'
            ? h('div', { className: 'ch-notice', role: 'status' }, publish.message)
            : h('div', { className: 'ch-warn', role: 'note' }, publish.message)

      const readyBlock = ready && h(React.Fragment, null,
        h('div', { className: 'ch-app-body' },
          h('div', { className: 'ch-app-main' },
            h('div', { className: 'ch-app-meta' },
              h('b', null, t('app.appId')), h('div', null, h('code', { className: 'ch-code-inline', style: { fontSize: '16px' } }, app.appId || '—')),
              h('b', { style: { marginTop: '6px' } }, t('app.profile')), h('div', null, h('code', { className: 'ch-code-inline' }, app.profileName || 'context-hub')),
              h('b', { style: { marginTop: '6px' } }, t('app.brand')), h('div', null, app.brand || 'feishu'),
              h('b', { style: { marginTop: '6px' } }, t('app.redirectUrls')),
              app.redirectUrls?.length > 0
                ? h('div', { className: 'ch-actions', style: { gap: '4px' } }, app.redirectUrls.map((url, index) => h('code', { key: `${url}-${index}`, className: 'ch-code-inline' }, url)))
                : h('div', { className: 'ch-warn', role: 'note', style: { marginTop: '5px' } }, t('app.redirectNone'))),
            h('div', { className: 'ch-actions', style: { marginTop: '7px' } },
              h('button', { type: 'button', className: 'ch-btn ghost', onClick: copyId }, copied ? t('app.copied') : t('app.copy')),
              app.available && h('button', { type: 'button', className: 'ch-btn ghost', disabled: !!busy, onClick: () => act('refresh-review') }, busy === 'refresh-review' ? t('app.refreshingReview') : t('app.refreshReview')),
              app.securityUrl && h('a', { className: 'ch-btn', href: app.securityUrl, target: '_blank', rel: 'noopener noreferrer' }, t('app.openSecurity')),
              app.reviewUrl && h('a', { className: 'ch-btn', href: app.reviewUrl, target: '_blank', rel: 'noopener noreferrer' }, t('app.openReview'))),
            h('div', { className: 'ch-sub', style: { marginTop: '8px' } }, t('app.secretStored')))),
        h('div', { style: { marginTop: '12px' } },
          publishStatus,
          !app.available && h('div', { className: 'ch-warn', role: 'note', style: { marginTop: '8px' } }, t('app.submitUnavailable')),
          h('div', { className: 'ch-actions', style: { marginTop: '8px' } },
            app.available && ['none', 'error', 'not_submitted', 'rejected'].includes(publish.status) && h('button', { type: 'button', className: 'ch-btn primary', disabled: !!busy, onClick: () => act('submit-review') }, busy === 'submit-review' ? t('app.submitting') : t('app.submitReview')))))

      const intro = h('p', { className: 'ch-sub', style: { margin: '6px 0 0' } }, t('app.intro'))
      if (ready && !error) return h('details', { className: 'ch-card ch-app-folded' },
        h('summary', null,
          h('span', { className: 'ch-app-summary-title' }, t('app.title')),
          app.appName && h('span', { className: 'ch-chip' }, app.appName),
          h('span', { className: 'ch-badge good' }, t('app.ready')),
          h('span', { className: 'ch-sub' }, t('app.boundHint'))),
        h('div', { className: 'ch-app-expanded' },
          intro,
          !app.available && h('div', { className: 'ch-warn', role: 'note', style: { marginTop: '10px' } }, t('app.cliMissing')),
          notice && h('div', { className: 'ch-notice', role: 'status', style: { marginTop: '10px' } }, notice),
          readyBlock))

      return h('section', { className: 'ch-card' },
        h('div', { className: 'ch-app-head' },
          h('h2', null, t('app.title')),
          app.appName && h('span', { className: 'ch-chip' }, app.appName),
          pending && h('span', { className: 'ch-badge' }, t('app.pending')),
          ready && h('span', { className: 'ch-badge good' }, t('app.ready'))),
        intro,
        !app.available && h('div', { className: 'ch-warn', role: 'note', style: { marginTop: '10px' } }, t('app.cliMissing')),
        error && h('div', { className: 'ch-error', role: 'alert', style: { marginTop: '10px' } }, error),
        notice && h('div', { className: 'ch-notice', role: 'status', style: { marginTop: '10px' } }, notice),
        pendingBlock, startBlock, failedBlock, readyBlock)
    }

    function UpdateControl({ t, lastUpdate }) {
      const [phase, setPhase] = React.useState('idle')
      const [info, setInfo] = React.useState(null)
      const [message, setMessage] = React.useState('')
      const alive = React.useRef(true)
      const timers = React.useRef([])
      React.useEffect(() => {
        alive.current = true
        return () => {
          alive.current = false
          for (const timer of timers.current) clearTimeout(timer)
          timers.current = []
        }
      }, [])
      const wait = ms => new Promise(resolve => { timers.current.push(setTimeout(resolve, ms)) })
      const fetchTimed = (url, options = {}, timeoutMs = 20000) => {
        const signal = typeof AbortSignal !== 'undefined' && typeof AbortSignal.timeout === 'function' ? AbortSignal.timeout(timeoutMs) : undefined
        return fetch(url, signal ? { ...options, signal } : options)
      }
      const reasonText = payload => {
        const key = `update.reason.${payload?.reasonCode || 'unknown'}`
        const translated = t(key)
        return translated === key ? t('update.reason.unknown') : translated
      }
      const check = async () => {
        setPhase('checking')
        setMessage('')
        try {
          const response = await fetchTimed('context-hub/update-check', { headers: { accept: 'application/json' }, cache: 'no-store' }, 30000)
          const payload = await response.json().catch(() => null)
          if (!alive.current) return
          if (!response.ok || !payload || payload.ok !== true) throw new Error(payload?.error || `HTTP ${response.status}`)
          setInfo(payload)
          if (!payload.hasUpdate) setPhase('latest')
          else if (!payload.canUpdate) setPhase('blocked')
          else setPhase('available')
        } catch (error) {
          if (!alive.current) return
          setPhase('error')
          setMessage(String(error?.message || error))
        }
      }
      const isInstalled = async target => {
        try {
          const response = await fetchTimed('context-hub/status', { headers: { accept: 'application/json' }, cache: 'no-store' }, 5000)
          const payload = await response.json().catch(() => null)
          return response.ok && payload?.ok === true && payload.pluginVersion === target
        } catch { return false }
      }
      const waitForInstalled = async target => {
        const deadline = Date.now() + 300000
        while (alive.current && Date.now() < deadline) {
          await wait(1500)
          if (!alive.current) return false
          if (await isInstalled(target)) return true
        }
        return false
      }
      const finish = () => {
        if (!alive.current) return
        setPhase('installed')
        timers.current.push(setTimeout(() => { if (alive.current) window.location.reload() }, 900))
      }
      const update = async () => {
        const target = info?.latest
        if (!target) return
        setPhase('updating')
        setMessage('')
        let response = null
        let result = null
        let transportError = null
        try {
          response = await fetchTimed('context-hub/update', {
            method: 'POST',
            headers: { 'content-type': 'application/json', accept: 'application/json' },
            body: JSON.stringify({ version: target }),
          }, 300000)
          result = await response.json().catch(() => null)
        } catch (error) { transportError = error }
        if (!alive.current) return
        if (result && result.ok === false) {
          if (await isInstalled(target)) { finish(); return }
          if (!alive.current) return
          setPhase('error')
          setMessage(String(result.error || result.message || t('update.failed')))
          return
        }
        if (!response || !response.ok || !result || result.ok !== true) {
          // Replacing this plugin can drop its own HTTP response. Verify the installed version instead of assuming failure.
          setMessage(t('update.networkRetry'))
          const installed = await waitForInstalled(target)
          if (!alive.current) return
          if (installed) { finish(); return }
          setPhase('error')
          setMessage(transportError ? String(transportError.message || transportError) : (result?.error || `HTTP ${response?.status || '?'}`))
          return
        }
        if (result.upToDate) { setPhase('latest'); return }
        if (result.restartRequired) { setPhase('restart'); return }
        const installed = await waitForInstalled(target)
        if (!alive.current) return
        if (installed) finish()
        else { setPhase('error'); setMessage(t('update.verifyFailed')) }
      }
      const busy = phase === 'checking' || phase === 'updating' || phase === 'installed'
      const onClick = () => {
        if (phase === 'available') void update()
        else if (!busy) void check()
      }
      const ariaLabel = phase === 'available' ? t('update.updateTo').replace('{version}', info?.latest || '') : t('update.check')
      let buttonText = `v${clientVersion}`
      let icon = '↻'
      if (phase === 'available') { buttonText = `v${clientVersion} → v${info?.latest || '?'}`; icon = '↓' }
      else if (phase === 'checking') icon = '…'
      else if (phase === 'updating' || phase === 'installed') icon = '…'
      else if (phase === 'latest') icon = '✓'
      else if (phase === 'blocked' || phase === 'restart' || phase === 'error') icon = '↻'
      let status = ''
      let tone = ''
      if (phase === 'available') status = ''
      else if (phase === 'latest') status = t('update.latest')
      else if (phase === 'blocked') { status = reasonText(info || {}); tone = 'warn' }
      else if (phase === 'checking') { status = t('update.checking'); tone = 'info' }
      else if (phase === 'updating') { status = message || t('update.updatingHint'); tone = 'info' }
      else if (phase === 'installed') status = t('update.installed').replace('{version}', info?.latest || '')
      else if (phase === 'restart') { status = t('update.restartRequired').replace('{version}', info?.latest || ''); tone = 'info' }
      else if (phase === 'error') { status = t('update.failedShort').replace('{message}', message || t('update.failed')); tone = 'error' }
      // The HMR reload replaces this component, so a finished update must be
      // recognized from the Host's persisted status rather than local state.
      if (phase === 'idle' && lastUpdate) {
        if (lastUpdate.phase === 'updated' && lastUpdate.to === clientVersion) {
          status = t('update.lastUpdated').replace('{from}', lastUpdate.from || '?').replace('{to}', lastUpdate.to)
          tone = 'info'
        } else if (lastUpdate.phase === 'failed' && lastUpdate.from === clientVersion) {
          status = t('update.lastFailed').replace('{to}', lastUpdate.to || '?').replace('{message}', lastUpdate.message || t('update.failed'))
          tone = 'warn'
        } else if ((lastUpdate.phase === 'updating' || lastUpdate.phase === 'restart-required') && lastUpdate.from === clientVersion) {
          status = t('update.lastIncomplete').replace('{to}', lastUpdate.to || '?')
          tone = 'warn'
        }
      }
      if (phase === 'blocked' && info?.detail) status += ` (${info.detail})`
      return h('div', { className: 'ch-update' },
        h('button', {
          type: 'button',
          className: 'ch-version ch-version-button' + (phase === 'available' ? ' available' : ''),
          disabled: busy,
          onClick,
          title: ariaLabel,
          'aria-label': ariaLabel,
          'data-context-hub-update': phase,
        }, h('span', null, buttonText), h('span', { className: 'ch-version-icon', 'aria-hidden': 'true' }, icon)),
        status && h('span', { className: `ch-update-status ${tone}`, role: tone === 'error' ? 'alert' : 'status' }, status))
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

      const joined = Boolean(info?.joined)
      const snapshot = info?.snapshot
      const dev = info?.provider === 'feishu-dev'
      const organizations = snapshot?.organizations || []
      const items = snapshot?.items || []
      const peopleCount = organizations.reduce((sum, org) => sum + (org.people?.length || 0), 0)
      const selectedNetwork = networks.find(n => n.id === networkId)

      const header = h('header', { className: 'ch-head' },
        h('span', { className: 'ch-badge', 'aria-hidden': true }, h(NetworkIcon, { size: 18 })),
        h('div', { className: 'ch-title' }, h('h1', null, t('title')), h('p', null, t('subtitle'))),
        h('div', { className: 'ch-head-tools' },
          joined && h('span', { className: 'ch-badge good' }, t('readonly')),
          h(UpdateControl, { t, lastUpdate: info?.update })))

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

      const statusCard = joined && h('section', { className: 'ch-card' },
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

      const body = !info
        ? [!error && h('div', { key: 'loading', className: 'ch-sub', role: 'status' }, t('discovering'))]
        : joined
          ? [dev && h('div', { key: 'dev', className: 'ch-warn', role: 'note' }, t('devWarning')), statusCard,
            h('div', { key: 'isolation', className: 'ch-warn', role: 'note' }, t('noIsolation')), orgSection, sharedSection]
          : [pending ? pendingCard : connectCard]

      return h('div', { className: 'ch-page' }, h('style', null, CSS), h('div', { className: 'ch-inner' },
        header,
        error && h('div', { className: 'ch-error', role: 'alert' }, error),
        notice && h('div', { className: 'ch-notice', role: 'status' }, notice),
        info?.pluginVersion && info.pluginVersion !== clientVersion && h('div', { className: 'ch-warn', role: 'note' }, t('version.mismatch').replace('{client}', clientVersion).replace('{host}', info.pluginVersion)),
        h(FeishuAppPanel, { t }),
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
