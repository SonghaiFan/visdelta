import { DurableObject } from 'cloudflare:workers';
import { createAgentRunner } from '../liveshow/agent.mjs';
import { createRealtimeCompletion } from '../liveshow/realtime.mjs';
import { transcribeSpeech, synthesizeSpeech } from '../liveshow/speech.mjs';
import { AIError } from '../liveshow/ai.mjs';
import { index } from '../liveshow/docs.mjs';

const origin = 'https://visdelta.songhai.site';
const model = 'gpt-realtime-2.1';
const headers = {
  'Access-Control-Allow-Origin': origin,
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Cache-Control': 'no-store',
};
const fail = (status, error) => Response.json({ error }, { status, headers });

export default {
  async fetch(request, env) {
    const route = new URL(request.url).pathname.match(/^\/api\/liveshow\/(status|agent|speech|transcribe)\/?$/)?.[1];
    if (!route) return fail(404, 'Unknown route.');
    if (route === 'status' && request.method === 'GET') {
      const configured = Boolean(env.OPENAI_API_KEY);
      return Response.json({ configured, voiceInput: configured, streaming: true, model,
        visdeltaBuild: { version: index.packageVersion, buildSha256: index.buildSha256 },
      }, { headers });
    }
    if (request.headers.get('Origin') !== origin) return fail(403, 'Use VisDelta Studio.');
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers });
    if (request.method !== 'POST' || route === 'status') return fail(405, 'Unsupported method.');
    if (!request.headers.get('Content-Type')?.startsWith('application/json')) return fail(415, 'Use JSON.');
    const limit = route === 'agent' ? 2200000 : route === 'speech' ? 8192 : 4000000;
    if (!request.headers.has('Content-Length') || Number(request.headers.get('Content-Length')) > limit ||
        request.headers.has('Content-Encoding')) return fail(413, 'Invalid request size.');
    if (!(await env.LIMIT.limit({ key: request.headers.get('CF-Connecting-IP') || 'unknown' })).success)
      return fail(429, 'Too many requests. Try again in a minute.');
    return env.STUDIO.getByName('public').fetch(request);
  },
};

// One coordinator keeps pending chart receipts and live sockets together.
// The persistent cap bounds public usage even if callers spoof Origin or change IP.
export class Studio extends DurableObject {
  run = createAgentRunner({ complete: createRealtimeCompletion() });
  active = 0;

  async fetch(request) {
    if (this.active >= 2) return fail(429, 'Studio is busy. Try again shortly.');
    const day = new Date().toISOString().slice(0, 10);
    const storage = this.ctx.storage.kv;
    const usage = storage.get('usage');
    const count = usage?.day === day ? usage.count : 0;
    if (count >= 100) return fail(429, 'Daily LiveShow limit reached.');
    storage.put('usage', { day, count: count + 1 });
    this.active++;
    const route = new URL(request.url).pathname.split('/')[3];
    const options = { key: this.env.OPENAI_API_KEY, model, signal: AbortSignal.timeout(120000) };
    const failure = error => error instanceof AIError ? fail(error.status, error.message) : fail(502, 'LiveShow request failed.');
    let input;
    try { input = await request.json(); }
    catch { this.active--; return fail(400, 'Invalid JSON.'); }
    if (route === 'agent') {
      const encoder = new TextEncoder();
      const stream = new ReadableStream({
        start: async controller => {
          const emit = event => controller.enqueue(encoder.encode(JSON.stringify(event) + '\n'));
          try {
            const result = await this.run(input, { ...options, onEvent: emit });
            emit({ type: 'result', result });
          } catch (error) {
            emit({ type: 'error', error: error instanceof AIError ? error.message : 'LiveShow request failed.' });
          } finally { this.active--; controller.close(); }
        },
      });
      return new Response(stream, { headers: { ...headers, 'Content-Type': 'application/x-ndjson' } });
    }
    try {
      if (route === 'transcribe') return Response.json(await transcribeSpeech(input, options), { headers });
      return new Response(await synthesizeSpeech(input, options), { headers: { ...headers, 'Content-Type': 'audio/mpeg' } });
    } catch (error) { return failure(error); }
    finally { this.active--; }
  }
}
