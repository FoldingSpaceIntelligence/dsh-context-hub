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

## Development / test

```sh
node --test *.test.js
node --check index.js && node --check client.js && node --check hub-viewer.js
```

See [docs/DETAIL.md](docs/DETAIL.md) for the visible controls and scope. This panel is intentionally a viewer; company creation, invitations, organization editing, bots and badges are managed through Agent Company and the Hub API.
