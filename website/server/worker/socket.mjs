import { EventEmitter } from 'node:events';

// Adapt the authenticated Workers WebSocket upgrade to the local Realtime transport.
export default class Socket extends EventEmitter {
  constructor(url, { headers }) {
    super();
    this.abort = new AbortController();
    this.connect(url, headers).catch(() => this.emit('error'));
  }
  async connect(url, headers) {
    const response = await fetch(url.replace(/^wss:/, 'https:'), {
      headers: { ...headers, Upgrade: 'websocket' }, signal: this.abort.signal,
    });
    if (!response.webSocket) {
      return this.emit('unexpected-response', null, { statusCode: response.status, resume() {} });
    }
    this.socket = response.webSocket;
    this.socket.addEventListener('message', event => this.emit('message', event.data));
    this.socket.addEventListener('close', () => this.emit('close'));
    this.socket.addEventListener('error', () => this.emit('error'));
    this.socket.accept();
    if (this.abort.signal.aborted) this.socket.close();
  }
  get readyState() { return this.socket?.readyState ?? 0; }
  send(data) { this.socket.send(data); }
  close() {
    if (this.socket) this.socket.close();
    else this.abort.abort();
  }
}
