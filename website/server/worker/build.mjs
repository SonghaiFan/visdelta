import { build } from 'esbuild';
import { index, sections } from '../liveshow/docs.mjs';

// Workers have no installed package tree. Embed the exact docs used by local MCP.
await build({
  absWorkingDir: import.meta.dirname,
  entryPoints: ['worker.mjs'], outfile: '../../../dist/worker/index.mjs',
  format: 'esm', platform: 'node', bundle: true, minify: true,
  external: ['cloudflare:workers'],
  alias: { ws: './socket.mjs' },
  plugins: [{
    name: 'installed-docs',
    setup(builder) {
      builder.onLoad({ filter: /liveshow\/docs\.mjs$/ }, () => ({
        contents: `export const index=${JSON.stringify(index)}, sections=${JSON.stringify(sections)};`,
      }));
    },
  }],
});
