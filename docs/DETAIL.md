# Context Hub · DSH 只读面板

- 侧栏「Context Hub」用于连接独立部署的 Agent Context Hub（独立仓库 `FoldingSpaceIntelligence/agent-context-hub`）。
- 填写Context Hub 网关地址 → 读取网络 → 选择一个网络 → 打开飞书授权页 → 回到面板自动进入。
- 登录后显示当前网络的组织架构：公司、部门、人员成员关系（岗位、部门、上级、在职状态）、飞书机器人来源与负责人、电子工牌归属；并显示网络共享的「统一上下文」条目。
- 当前阶段任何同一网络的飞书登录用户都可以读该网络的完整组织图和共享上下文，不做组织内细粒度权限隔离。该权限仍为只读：不能创建公司、改组织、发通知或写入上下文。
- 只读令牌保存在本机 `~/.dsh/agent-context-hub/viewer-session.json`（0600）中，不写入公司台账，不回传页面；页面只显示登录身份与网络摘要。
- 地址必须是 HTTPS；本机调试可用 `http://127.0.0.1` 或 `http://localhost`。开发模式网关会在界面明确标注“非真实飞书”。
- 本插件不内嵌 Context Hub 服务器，也不提供公司管理或审批操作；它只通过 HTTP 连接独立 Context Hub，用于查看。
- 面板顶部内置「专用飞书应用」向导：调用官方 `lark-cli config init --new --name context-hub` 一键创建流程，显示官方验证链接与二维码，完成后自动读取 App ID。它使用独立的 `context-hub` CLI profile，不替换本机 DSH 原有飞书应用。App Secret 仅保存在 lark-cli 本机凭据存储，页面与本插件状态文件都不保存或显示它。
- 「提交发布审核」通过官方发布 API 尝试提交版本 1.0.0；飞书文档说明该 API 仅支持开发者后台创建的应用，一键助手渠道应用可能返回 210001。此时面板会如实显示原因并提供「打开发布/审核页面」入口，不会伪报审核已提交。
- 面板会用新应用的 bot 身份读取 `application/v6/applications/:app_id/app_versions`，显示飞书真实的审核状态（已通过 / 审核中 / 已驳回 / 未提交）、版本号和 version ID，并可点「刷新审核状态」重新读取。官方一键创建实测会直接生成已通过并发布的 1.0.0 版本，此时界面显示为已通过，不会误报为待审核。
- 同一刷新还会读取并显示飞书应用已登记的 OAuth 重定向 URL，并提供「打开安全设置」链接；若为空会提示先登记 `<网关>/auth/feishu/callback`。实测给已建应用补登记回调后，面板可读回该 URL；缺少 `application:application:patch` 的应用会被飞书拒绝自动修改，面板不尝试绕过权限。
- 面板右上角显示版本按钮，更新逻辑与智能公司插件一致：手动点击「检查更新」读取 GitHub 上的 format-1 `index.json`，有新版本且当前是固定提交的 Git 安装时，调用 DSH `pluginManager.updateBundle()` 更新，兼容检查与失败回滚由 DSH 负责。不后台轮询、不自动更新；本地 `link:`/npm/tarball 安装会显示不支持原因。更新状态仅写入 `~/.dsh/agent-context-hub/update-status.json`（0600），不删除查看器登录状态或飞书应用元数据。
- 面板根容器为 `height:100%; overflow-y:auto` 的独立滚动区，在 DSH 桌面窗口中可一直滚动到底部内容。
