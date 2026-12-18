// Bản LINT: nạp script của index.html vào vm với DOM giả (không cần trình duyệt) – dùng cho tests/content-lint.mjs.
// Bỏ các script giao diện / thiết bị (main, home, map, path, studio, pics, telemetry, aivoice, music). Script nào lỗi thì báo lỗi, không âm thầm dùng bản cũ.
import fs from 'node:fs'; import vm from 'node:vm'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
function stub() { const f = function () { return stub(); }; return new Proxy(f, { get(t, k) { if (k === Symbol.toPrimitive) return () => ''; if (k === 'length') return 0; if (k === Symbol.iterator) return function* () {}; if (k === 'then') return undefined; if (k in t && k !== 'name') return t[k]; return t[k] = stub(); }, set(t, k, v) { t[k] = v; return true; }, apply() { return stub(); }, construct() { return stub(); } }); }
export function appScripts(all) {
  return fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8').match(/<script[^>]*src="[^"]*"/g).map(s => s.match(/src="([^"]*)"/)[1])
    .filter(f => all || !/main\.js|home\.js|map|path\.js|studio|pics|telemetry|aivoice|music\.js/.test(f));
}
export function loadApp(opts = {}) {
  const store = { settings: JSON.stringify(Object.assign({ lang: opts.lang || 'vi' }, opts.settings || {})) };
  const ls = { getItem: k => k in store ? store[k] : null, setItem: (k, v) => store[k] = String(v), removeItem: k => delete store[k], clear: () => { for (const k in store) delete store[k]; }, key: i => Object.keys(store)[i], get length() { return Object.keys(store).length; } };
  const noop = () => {}, obs = function () { return { observe() {}, disconnect() {}, unobserve() {} }; };
  const ctx = { console: { log: noop, warn: noop, error: noop, info: noop }, localStorage: ls, sessionStorage: ls,
    navigator: { userAgent: 'node', language: opts.lang || 'vi', maxTouchPoints: 0, mediaDevices: stub(), serviceWorker: stub() },
    setTimeout: () => 0, clearTimeout: noop, setInterval: () => 0, clearInterval: noop, requestAnimationFrame: () => 0, cancelAnimationFrame: noop, performance: { now: () => Date.now() },
    document: stub(), location: { search: '', hash: '', href: 'http://x/', pathname: '/' }, matchMedia: () => ({ matches: false, addEventListener: noop, addListener: noop }), addEventListener: noop, removeEventListener: noop,
    Image: function () { return stub(); }, Audio: function () { return stub(); }, AudioContext: function () { return stub(); }, speechSynthesis: stub(), SpeechSynthesisUtterance: function () { return stub(); }, Worker: function () { return stub(); },
    indexedDB: stub(), caches: stub(), fetch: () => new Promise(() => {}), HTMLElement: function () {}, MutationObserver: obs, ResizeObserver: obs, IntersectionObserver: obs, HTMLCanvasElement: function () {}, Element: function () {}, Event: function () {}, CustomEvent: function () {},
    URL, Blob: function () {}, getComputedStyle: () => stub(), innerWidth: 1024, innerHeight: 768, devicePixelRatio: 1, screen: { width: 1024, height: 768 }, Intl, structuredClone };
  ctx.window = ctx; ctx.self = ctx; ctx.globalThis = ctx; vm.createContext(ctx);
  const errs = [];
  for (const f of appScripts(opts.all)) { const src = fs.readFileSync(path.join(ROOT, f), 'utf8'); try { vm.runInContext(src, ctx, { filename: f }); } catch (e) { errs.push(f + ': ' + String(e && e.message).slice(0, 160)); } }
  return { ctx, errs, ev: s => vm.runInContext(s, ctx) };
}
