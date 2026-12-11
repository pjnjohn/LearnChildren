/* Luồng riêng (Web Worker) chạy giọng AI: tải giọng, nạp mô hình, tạo tiếng nói đều ở đây
   → màn hình (luồng chính) không bao giờ bị đứng. Trang gọi qua postMessage {id, op, args}. */
const log = m => postMessage({log: m});
let step = '';
self.addEventListener('unhandledrejection', e => log('⚠️ Lỗi ngầm trong luồng giọng: ' + (e.reason && e.reason.message || e.reason)));
/* Bộ máy tự ghép (không dùng OPFS, không cần đa luồng – chạy được trên GitHub Pages và Safari iPhone):
   espeak-ng (WebAssembly) đổi chữ → âm vị, onnxruntime-web chạy mô hình Piper, giọng lưu trong Cache API */
/* onnxruntime 1.18 bản wasm-core: CHỈ có lõi 1 luồng (ort-wasm-simd.wasm). Bản 1.20 chỉ có lõi đa luồng, xin trước vùng nhớ
   rất lớn → Safari iPhone báo "RangeError: Out of memory / no available backend found". */
const ORT_V = '1.18.0', ORT = `https://cdn.jsdelivr.net/npm/onnxruntime-web@${ORT_V}/dist/`;
const PH = 'https://cdn.jsdelivr.net/npm/@diffusionstudio/piper-wasm@1.0.0/build/piper_phonemize';
const PH_JS = 'https://cdn.jsdelivr.net/npm/@mintplex-labs/piper-tts-web@1.0.5/dist/piper-o91UDS6e.js';
const HF = 'https://huggingface.co/diffusionstudio/piper-voices/resolve/main/';
const PATHS = { 'vi_VN-vais1000-medium':'vi/vi_VN/vais1000/medium/vi_VN-vais1000-medium.onnx',
  'vi_VN-25hours_single-low':'vi/vi_VN/25hours_single/low/vi_VN-25hours_single-low.onnx', 'vi_VN-vivos-x_low':'vi/vi_VN/vivos/x_low/vi_VN-vivos-x_low.onnx' };
const CACHE = 'piper-lab';
let ort = null, createPh = null; const sessions = {};
async function cachedFetch(url, onProg){
  const c = await caches.open(CACHE); const hit = await c.match(url); if (hit) return hit;
  const r = await fetch(url); if (!r.ok) throw new Error(r.status + ' ' + url.split('/').pop());
  const total = +r.headers.get('content-length') || 0, rd = r.body.getReader(), parts = []; let got = 0;
  for (;;) { const {done, value} = await rd.read(); if (done) break; parts.push(value); got += value.length; onProg && onProg({url, loaded:got, total}); }
  const blob = new Blob(parts); await c.put(url, new Response(blob)); return new Response(blob);
}
async function lib(){
  if (ort) return;
  const t0 = performance.now();
  const m = await import(ORT + 'esm/ort.wasm-core.min.js'); ort = m.default || m; ort.env.wasm.numThreads = 1; ort.env.wasm.proxy = false; ort.env.wasm.wasmPaths = ORT;
  createPh = (await import(PH_JS)).createPiperPhonemize;
  log(`Thư viện sẵn sàng sau ${Math.round(performance.now() - t0)} ms (onnxruntime ${ORT_V} wasm-core, 1 luồng)`);
}
const files = v => [HF + PATHS[v], HF + PATHS[v] + '.json', PH + '.wasm', PH + '.data'];
const tts = {
  async stored(){ const c = await caches.open(CACHE), ks = (await c.keys()).map(r => r.url); return Object.keys(PATHS).filter(v => ks.includes(HF + PATHS[v])); },
  async download(v, onProg){ for (const u of files(v)) await cachedFetch(u, onProg); },
  async remove(v){ const c = await caches.open(CACHE); await c.delete(HF + PATHS[v]); await c.delete(HF + PATHS[v] + '.json'); delete sessions[v]; },
  async session(v, onProg){
    if (sessions[v]) return sessions[v];
    step = 'nạp thư viện'; await lib(); step = 'tải giọng'; await this.download(v, onProg);
    const cfg = await (await cachedFetch(HF + PATHS[v] + '.json')).json();
    step = 'đọc file giọng'; let model = new Uint8Array(await (await cachedFetch(HF + PATHS[v])).arrayBuffer());
    step = 'nạp mô hình vào bộ nhớ'; const t0 = performance.now(); const s = await ort.InferenceSession.create(model, {executionProviders:['wasm']});
    log(`Nạp mô hình ${v} (${(model.length/1048576).toFixed(1)} MB) mất ${Math.round(performance.now() - t0)} ms`);
    const mb = model.length; model = null;   // bỏ bản sao, đỡ tốn bộ nhớ trên iPhone
    return (sessions[v] = {s, cfg, mb});
  },
  async phonemize(text, voice){
    const wasm = URL.createObjectURL(new Blob([await (await cachedFetch(PH + '.wasm')).arrayBuffer()], {type:'application/wasm'})), data = URL.createObjectURL(await (await cachedFetch(PH + '.data')).blob());
    try { return await new Promise((ok, no) => { createPh({ print: d => ok(JSON.parse(d)), printErr: m => no(new Error(m)),
        locateFile: u => u.endsWith('.wasm') ? wasm : u.endsWith('.data') ? data : u })
      .then(m => m.callMain(['-l', voice, '--input', JSON.stringify([{text}]), '--espeak_data', '/espeak-ng-data'])).catch(no); }); }
    finally { URL.revokeObjectURL(wasm); URL.revokeObjectURL(data); }
  },
  async predict({text, voiceId}, onProg){
    const {s, cfg} = await this.session(voiceId, onProg);
    step = 'đổi chữ ra âm (espeak)'; const ph = await this.phonemize(text, cfg.espeak.voice), inf = cfg.inference;
    // mã âm phải theo bảng của chính giọng đó (phoneme_id_map), như piper: ^ + (âm, _)… + $
    const M = cfg.phoneme_id_map, ids = [...M['^']];
    for (const p of [...(ph.phonemes || []).flat().join('')]) if (M[p]) ids.push(...M[p], ...M['_']);
    ids.push(...M['$']);
    const feeds = { input: new ort.Tensor('int64', BigInt64Array.from(ids.map(BigInt)), [1, ids.length]),
      input_lengths: new ort.Tensor('int64', BigInt64Array.from([BigInt(ids.length)])),
      scales: new ort.Tensor('float32', Float32Array.from([inf.noise_scale, inf.length_scale, inf.noise_w])) };
    if (cfg.num_speakers > 1) feeds.sid = new ort.Tensor('int64', BigInt64Array.from([0n]));
    step = 'tạo tiếng nói'; const out = await s.run(feeds); return {pcm: out.output.data, rate: cfg.audio.sample_rate};
  }
};

self.onmessage = async e => {
  const {id, op, args} = e.data;
  const prog = p => postMessage({id, prog: p});
  try {
    let r;
    if (op === 'stored') r = await tts.stored();
    else if (op === 'download') r = await tts.download(args.v, prog);
    else if (op === 'remove') r = await tts.remove(args.v);
    else if (op === 'predict') { r = await tts.predict(args, prog); postMessage({id, ok: r}, [r.pcm.buffer]); return; }
    postMessage({id, ok: r});
  } catch (err) { postMessage({id, err: `[bước: ${step}] ${(err && (err.name + ': ' + err.message)) || err}`}); }
};
