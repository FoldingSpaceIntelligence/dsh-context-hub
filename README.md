# Context Hub · DeepSeek Harness panel

An independent DSH plugin for reading an [Agent Context Hub](https://github.com/FoldingSpaceIntelligence/agent-context-hub) network. It does not bundle the hub server or company data.

## Install for testing

In DSH Desktop → **Plugins** → enable **Custom plugin indexes**, then add this repository URL under **Discover**:

```
https://github.com/FoldingSpaceIntelligence/dsh-context-hub
```

Install **Context Hub / Context 中枢**, then open the sidebar entry. The repository root is the bundle (`package.json`, `cordis.patch.yml`, `client.js`, `index.js`) and `index.json` pins the source commit.

## Use

1. Enter the HTTPS address of a deployed Agent Context Hub v0.4.0 or newer.
2. Choose **读取网络** (load networks). A single-network hub is selected automatically.
3. Choose **飞书登录并查看** and finish the Feishu authorization page in a browser tab.
4. The panel enters the read-only view and shows the network's organization graph, Feishu bot records, electronic passport ownership, and shared unified context items.

The current hub phase deliberately gives every Feishu-authenticated reader in a network the full read-only organization/context view; fine-grained per-organization permission isolation is deferred. Human tokens cannot write context, send notifications, manage companies, invite companies or create badge pairing codes.

Credentials are stored only in `~/.dsh/agent-context-hub/viewer-session.json`, mode 0600, and are never returned by the UI API. Use **退出本地登录** to clear the token locally. `--dev-auth` hubs are labelled as development-only in the page; never expose dev-auth publicly.

## Dedicated Feishu app setup

The panel also includes a **专用飞书应用** section that calls the official `lark-cli config init --new --name context-hub` one-click flow. It uses a dedicated `context-hub` CLI profile so it does not replace the user's existing DSH Feishu app. The panel shows the official verification link and QR code, automatically reads the resulting Feishu **App ID**, and keeps **App Secret out of the browser and plugin state** (it stays in lark-cli's local credential store, mode protected by the CLI).

After the app exists, the panel can try Feishu's `POST /open-apis/application/v7/applications/:app_id/publish` through the configured profile. Feishu documents that this API only supports apps created in the developer console and may reject apps created via the one-click assistant; in that case the panel reports the refusal honestly and opens the app's developer-console release page so the owner can submit review manually. Losing that API call never fabricates a submitted state.

The panel also reads the real app-version list from Feishu with the new app's bot identity and shows **approved / reviewing / rejected / not submitted**, with the version and version ID. A **refresh review status** action re-reads it without resubmitting. In the observed official one-click flow, the created version 1.0.0 was already approved and published (`status: 1`); the panel displays that fact instead of claiming review is pending.

The same refresh reads the app's public **OAuth redirect URLs** and displays them, with an **Open security settings** link. If none is registered, the panel warns that the gateway's `/auth/feishu/callback` must be added before the browser login can work. It never reads or echoes the App Secret.

## Development / test

```sh
node --test *.test.js
node --check index.js && node --check client.js && node --check hub-viewer.js
```

See [docs/DETAIL.md](docs/DETAIL.md) for the visible controls and scope. This panel is intentionally a viewer plus Feishu-app setup; company creation, invitations, organization editing, bots and badges are managed through Agent Company and the Hub API.
