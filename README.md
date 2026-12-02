<h1 align="center">
  <a href="https://visdelta.songhai.site">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset=".github/brand/lockup-dark.svg" />
      <img src=".github/brand/lockup-light.svg" width="260" alt="VisDelta" />
    </picture>
  </a>
</h1>

<p align="center"><b>Declarative visualization states and seekable animated transitions for the browser.</b></p>

<p align="center">面向浏览器的声明式可视化状态与可拖动过渡动画库。</p>

<p align="center">
  <a href="https://visdelta.songhai.site">Website / 网站</a> ·
  <a href="https://visdelta.songhai.site/docs/quick-start/">Docs / 文档</a> ·
  <a href="https://visdelta.songhai.site/docs/api/">API</a> ·
  <a href="https://github.com/SonghaiFan/visdelta/issues">Issues</a>
</p>

![A VisDelta transition between two chart states.](website/public/demo.gif)

VisDelta is an ESM visualization transition library (`npm install visdelta`) paired with a Next.js Studio and MCP bridge. For interactive examples, chart grammar guides, and API documentation, visit the [VisDelta website](https://visdelta.songhai.site).

VisDelta 是一个浏览器端可视化过渡动画 ESM 库（`npm install visdelta`），配套 Next.js Studio 与 MCP 桥接层。交互示例、图表语法与 API 文档请访问 [VisDelta 官网](https://visdelta.songhai.site)。

## Quick Start / 本地运行

Prerequisites: Node.js `>=18` when consuming the published package; Node.js `>=22.18` and npm for developing this repository and running Studio locally.

前置环境：引入已发布的 npm 包需要 Node.js `>=18`；本仓库开发与运行本地 Studio 需要 Node.js `>=22.18` 与 npm。

```bash
git clone https://github.com/SonghaiFan/visdelta.git
cd visdelta
npm ci
npm run dev
```

This builds the library and starts Studio (Gallery, Playground, Story, Liveshow, and local MCP at `/api/liveshow/mcp`) on `http://127.0.0.1:4347/`.

该命令会构建核心库并启动 Studio（包含 Gallery、Playground、Story、Liveshow 及本地 `/api/liveshow/mcp` 服务），默认监听 `http://127.0.0.1:4347/`。

Optional environment variables (defined in [`.env.example`](.env.example); copy to `.env.local` only if using Liveshow's built-in text/voice AI client):

可选环境变量（定义于 [`.env.example`](.env.example)，仅在使用 Liveshow 内置文字/语音 AI 客户端时需要复制到 `.env.local`）：

- `OPENAI_API_KEY` — Server-side OpenAI API key for the Liveshow AI client.<br>`OPENAI_API_KEY`：Liveshow AI 客户端使用的服务端 OpenAI API Key。
- `OPENAI_REALTIME_MODEL` — Realtime voice model identifier (example default: `gpt-realtime-2.1`).<br>`OPENAI_REALTIME_MODEL`：实时语音模型标识（示例默认值：`gpt-realtime-2.1`）。

## Architecture & Structure / 技术栈与目录结构

**Tech Stack / 技术栈**: TypeScript 5.9, D3 7, esbuild, optional React 18/19 bindings (`src/`); Next.js & Fumadocs (`website/`); MCP adapter (`integrations/mcp/`); Node test runner & Playwright.

| Path / 路径 | Description / 说明 |
| --- | --- |
| [`src/`](src/) | Standalone library source: chart modules (`bar`, `line`, `area`, `point`, `pie`, `unit`), grammar, identity, runtime, themes, and React bindings<br>独立核心库源码：各类图表模块、语法、对象身份追踪、运行时、主题与 React 绑定 |
| [`website/`](website/) | VisDelta Studio workspace and single editable docs source (`website/content/docs/`, compiled into `dist/docs/`)<br>VisDelta Studio 工作区与唯一可编辑文档源（`website/content/docs/`，构建后输出至 `dist/docs/`） |
| [`integrations/mcp/`](integrations/mcp/) | Thin MCP tool adapter over the browser bridge<br>基于浏览器桥接的轻量 MCP 工具适配层 |
| [`examples/`](examples/) | Standalone authoring, CDN, plugin, and scrollytelling website examples<br>独立编写、CDN、插件与滚动叙事网站示例 |
| [`scripts/`](scripts/) | Library/docs build scripts and bundle, manifest, package, and consumer checks<br>构建、文档生成及产物/清单/消费端校验脚本 |
| [`tests/`](tests/) | Unit, browser render, Studio server, and TypeScript contract test suites<br>单元测试、浏览器渲染、Studio 服务端与类型契约测试 |
| [`docs/`](docs/) | JSON schemas, proposals, and internal architecture records<br>JSON Schema、提案与内部架构文档 |

## Development & Testing / 开发与测试

| Command / 命令 | Purpose / 用途 |
| --- | --- |
| `npm run build` | Build ESM/browser/CSS bundles and versioned `dist/docs/`<br>构建 ESM/浏览器/CSS 产物及带版本号的 `dist/docs/` |
| `npm test` | Run typecheck, manifest, build, bundle size, examples, docs, package, smoke, and unit tests<br>运行类型、清单、构建、包体积、示例、文档、打包、冒烟与单元测试 |
| `npm run render:check` | Run Playwright browser rendering and transition lifecycle tests<br>运行 Playwright 浏览器渲染与过渡生命周期测试 |
| `npm run pack:check` | Verify isolated installed-package and TypeScript type contracts<br>在隔离环境中校验安装后的包与类型契约 |
| `npm run test:studio` | Run MCP/AI server tests and `website/` Studio browser tests<br>运行 MCP/AI 服务端与 `website/` Studio 浏览器测试 |
| `npm run release:check` | Full release gate (`test`, `react:check`, `render:check`, `pack:check`)<br>完整发布前检查（含单元、React、渲染与打包校验） |
| `npm run studio:build` / `npm start` | Build and serve production Studio on port `4347`<br>构建并在 `4347` 端口启动生产版 Studio |

## Contributing / 参与贡献

1. Fork this repository and create a branch from `main`; see [`CONTRIBUTING.md`](CONTRIBUTING.md) for guidelines.<br>Fork 本仓库并从 `main` 切出分支；规范详见 [`CONTRIBUTING.md`](CONTRIBUTING.md)。
2. Run `npm test` locally (plus `npm run release:check` and `npm run test:studio` when changing rendering, packaging, or Studio).<br>本地运行 `npm test`（改动渲染、打包或 Studio 时补充运行 `npm run release:check` 与 `npm run test:studio`）。
3. Open a pull request detailing the change and check results.<br>提交 Pull Request，说明改动内容与校验结果。

## License / 许可证

[MIT](LICENSE).

采用 [MIT](LICENSE) 许可证。

---

<!-- series-footer:start -->

<p align="center">
<a href="https://github.com/SonghaiFan/narrative-graph"><picture data-monochrome="ttng"><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/ttng-dark.png"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/ttng.png" width="32" height="32" alt="ttng" title="ttng" /></picture></a>&nbsp;
  <a href="https://github.com/SonghaiFan/cytocausal"><picture data-monochrome="cytocausal"><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/cytocausal-dark.png"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/cytocausal.png" width="32" height="32" alt="cytocausal" title="cytocausal" /></picture></a>&nbsp;
  <a href="https://github.com/SonghaiFan/aethel"><picture data-monochrome="aethel"><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/aethel-dark.png"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/aethel.png" width="32" height="32" alt="Aethel" title="Aethel" /></picture></a>&nbsp;
  <a href="https://github.com/SonghaiFan/visdelta"><picture data-monochrome="visdelta"><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/visdelta-dark.png"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/visdelta.png" width="32" height="32" alt="VisDelta" title="VisDelta" /></picture></a>&nbsp;
  <a href="https://github.com/SonghaiFan/syuze"><picture data-monochrome="syuze"><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/syuze-dark.png"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/syuze.png" width="32" height="32" alt="syuze" title="syuze" /></picture></a>&nbsp;
  <a href="https://github.com/SonghaiFan/news-metro"><picture data-monochrome="news-metro"><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/news-metro-dark.png"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/news-metro.png" width="32" height="32" alt="News Metro" title="News Metro" /></picture></a>
</p>

<p align="center"><a href="https://github.com/SonghaiFan/access">Access</a> · <a href="https://github.com/SonghaiFan/perspectiva">Perspectiva</a></p>

<p align="center"><sub>Frank series · Made by <a href="https://github.com/SonghaiFan">Songhai Fan</a></sub></p>

<!-- series-footer:end -->

<p align="right">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/brand/frank-signature-dark.svg" />
    <img src=".github/brand/frank-signature-light.svg" width="72" alt="Frank" />
  </picture>
</p>
