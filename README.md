<h1 align="center">
  <a href="https://visdelta.songhai.site">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset=".github/brand/lockup-dark.svg" />
      <img src=".github/brand/lockup-light.svg" width="260" alt="VisDelta" />
    </picture>
  </a>
</h1>

<p align="center"><b>Declare chart states. VisDelta tracks their objects and renders a transition you can play, reverse or scrub.</b></p>

<p align="center">声明图表的状态。VisDelta 追踪其中的对象，生成可以播放、倒放和拖动的过渡。</p>

<p align="center">
  <a href="https://visdelta.songhai.site">Website / 网站</a> ·
  <a href="https://visdelta.songhai.site/docs/quick-start/">Quick start / 快速开始</a> ·
  <a href="https://visdelta.songhai.site/docs/api/">API</a> ·
  <a href="https://visdelta.songhai.site/docs/guides/agent-workflow/">Agent guide / Agent 指南</a>
</p>

![A VisDelta transition between two chart states.](website/public/demo.gif)

```sh
npm install visdelta
```

```js
import {bar, transition} from 'visdelta';
import 'visdelta/style.css';

const rows = [
  {product:'Atlas', revenue:84, profit:22},
  {product:'Beacon', revenue:62, profit:31},
];
const from = bar(rows).x('product').y('revenue');
const change = await transition(from, from.y('profit'), {
  target:'#chart', width:'auto', height:400,
});
change.progress(0.5);
// On removal: change.destroy();
```

Supply tidy data. The surrounding application owns its data preparation, page, controls and intent. VisDelta owns chart declarations, identity, validation, rendering and transitions. Import a selected chart from `visdelta/bar`, `visdelta/line`, `visdelta/area`, `visdelta/point`, `visdelta/pie` or `visdelta/unit` when you want only that module.

传入整洁（tidy）的数据。外层应用负责数据准备、页面、控件和意图；VisDelta 负责图表声明、对象身份、校验、渲染和过渡。如果只需要某一种图表，可以从 `visdelta/bar`、`visdelta/line`、`visdelta/area`、`visdelta/point`、`visdelta/pie` 或 `visdelta/unit` 单独引入。文档网站目前只有英文。

## Studio

One website contains four ways to use the same library:

一个网站里有四种使用同一个库的方式：

- **Gallery** — static chart idioms, their data and minimal declarations.<br>**Gallery**：静态的图表范式，以及它们的数据和最简声明。
- **Playground** — edit a declaration and inspect the live chart and transition.<br>**Playground**：编辑声明，查看实时的图表和过渡。
- **Story** — copy complete scrollytelling websites; no narrative DSL or parser.<br>**Story**：复制完整的滚动叙事网站；没有叙事 DSL，也没有解析器。
- **Liveshow** — edit the existing chart through MCP, with optional local text/voice AI.<br>**Liveshow**：通过 MCP 编辑现有图表，可选本地文字或语音 AI。

Studio requires Node.js 22.18 or later.

Studio 需要 Node.js 22.18 或更新版本。

```sh
npm ci
npm run dev
```

Open http://127.0.0.1:4347/. To serve a production build:

打开 http://127.0.0.1:4347/。运行生产构建：

```sh
npm run studio:build
npm start
```

MCP is available locally at `/api/liveshow/mcp` while Liveshow is open. Any MCP client can connect; it does not require the demonstration model. For the built-in text/voice client, add `OPENAI_API_KEY` to a local `.env.local` and restart. Keys stay on the server. Static hosting supports the Gallery, Playground, Story and manual Liveshow controls; MCP and AI require the local service.

打开 Liveshow 时，本地的 `/api/liveshow/mcp` 提供 MCP 服务。任何 MCP 客户端都可以连接，不依赖演示用的模型。要使用内置的文字/语音客户端，在本地 `.env.local` 中加入 `OPENAI_API_KEY` 并重启。密钥只保存在服务器端。静态托管支持 Gallery、Playground、Story 和手动的 Liveshow 控件；MCP 和 AI 需要本地服务。

## Source and checks / 源码与检查

- `src/` — independently usable library.<br>`src/`：可以独立使用的库。
- `website/` — Studio, public documentation and optional AI demonstration.<br>`website/`：Studio、公开文档和可选的 AI 演示。
- `examples/story/` — ordinary websites using the public API.<br>`examples/story/`：使用公开 API 的普通网站。
- `integrations/mcp/` — a thin MCP tool adapter over a browser bridge.<br>`integrations/mcp/`：基于浏览器桥接的轻量 MCP 工具适配层。
- `docs/internal/` — architecture and engineering evidence.<br>`docs/internal/`：架构和工程依据。

Public documentation has one editable source: `website/content/docs/`. Builds generate the package's version-matched Markdown and hashes under `dist/docs/`. Read `visdelta/docs/index.json` to discover those documents without network access.

公开文档只有一个可编辑的源：`website/content/docs/`。构建时会在 `dist/docs/` 下生成与包版本一致的 Markdown 和哈希。读取 `visdelta/docs/index.json` 可以在离线状态下找到这些文档。

```sh
npm test                    # library, examples, docs, package and unit contracts
npm run render:check        # real browser rendering and lifecycle
npm run pack:check          # isolated installed-package and type contracts
npm run test:studio         # MCP/AI server and Studio browser contracts
```

VisDelta is MIT licensed.

VisDelta 采用 MIT 许可。

---

<!-- series-footer:start -->

<p align="center">
<a href="https://github.com/SonghaiFan/narrative-graph"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/ttng.svg" width="32" height="32" alt="ttng" title="ttng" /></a>&nbsp;
  <a href="https://github.com/SonghaiFan/cytocausal"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/cytocausal.svg" width="32" height="32" alt="cytocausal" title="cytocausal" /></a>&nbsp;
  <a href="https://github.com/SonghaiFan/aethel"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/aethel.svg" width="32" height="32" alt="Aethel" title="Aethel" /></a>&nbsp;
  <a href="https://github.com/SonghaiFan/visdelta"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/visdelta.svg" width="32" height="32" alt="VisDelta" title="VisDelta" /></a>&nbsp;
  <a href="https://github.com/SonghaiFan/syuze"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/syuze.svg" width="32" height="32" alt="syuze" title="syuze" /></a>&nbsp;
  <a href="https://github.com/SonghaiFan/news-metro"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/news-metro.svg" width="32" height="32" alt="News Metro" title="News Metro" /></a>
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
