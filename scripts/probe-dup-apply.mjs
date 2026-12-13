import { apply } from '../lib/index.js';
const ws = {
  prefixes: new Map(),
  register(r) {
    if (this.prefixes.has(r.path)) throw new Error('webserver: duplicate ' + r.kind + ' route "' + r.path + '"');
    this.prefixes.set(r.path, r);
    return () => this.prefixes.delete(r.path);
  },
};
const ctx = { webServer: ws, get: () => undefined, effect: (f) => f(), logger: { info() {}, warn() {}, error() {} } };
apply(ctx);
try { apply(ctx); console.log('second-apply OK, prefixes=' + ws.prefixes.size); } catch (e) { console.log('second-apply THREW: ' + e.message); }