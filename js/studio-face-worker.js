/* 🎬 Studio: nhận diện khuôn mặt trong module Worker (không làm khựng giao diện).
   MediaPipe Face Landmarker đóng gói ở vendor/mediapipe/, chạy hoàn toàn trên máy – khung hình không gửi đi đâu.
   Vào: {type:'init', base:<URL tuyệt đối tới vendor/mediapipe/>}  → ra {type:'ready'} | {type:'error', msg}
   Vào: {type:'frame', bmp:ImageBitmap, t:ms}                      → ra {type:'faces', t, faces:[{x,y,w,rot}]}
   Toạ độ chuẩn hoá 0–1 theo khung camera ĐÃ LẬT GƯƠNG: x,y = giữa hai mắt, w = bề rộng mặt, rot = góc nghiêng đường nối hai mắt. */
let lm = null;
// MediaPipe in dòng thông tin ("INFO: Created TensorFlow Lite XNNPACK delegate…") qua console.error: bỏ riêng các dòng INFO, lỗi thật vẫn hiện
const _err = console.error.bind(console);
console.error = (...a) => { if (typeof a[0] === 'string' && /^INFO: /.test(a[0])) return; _err(...a); };
self.onmessage = async e => {
  const m = e.data || {};
  if (m.type === 'init') {
    try {
      const { FilesetResolver, FaceLandmarker } = await import(m.base + 'vision_bundle.mjs');
      const files = await FilesetResolver.forVisionTasks(m.base + 'wasm', true);
      lm = await FaceLandmarker.createFromOptions(files, {
        baseOptions: { modelAssetPath: m.base + 'face_landmarker.task', delegate: 'CPU' },
        runningMode: 'VIDEO', numFaces: 2
      });
      self.postMessage({ type: 'ready' });
    } catch (err) { self.postMessage({ type: 'error', msg: String((err && err.message) || err) }); }
    return;
  }
  if (m.type === 'frame') {
    const bmp = m.bmp; let faces = [];
    try {
      if (lm && bmp) {
        const W = bmp.width, H = bmp.height, r = lm.detectForVideo(bmp, m.t);
        faces = (r.faceLandmarks || []).slice(0, 2).map(L => {
          const P = i => ({ x: 1 - L[i].x, y: L[i].y });            // lật gương
          let a = P(33), b = P(263); if (a.x > b.x) { const t = a; a = b; b = t; }   // a: mắt bên trái màn hình
          const c1 = P(234), c2 = P(454);
          return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, w: Math.hypot((c2.x - c1.x) * W, (c2.y - c1.y) * H) / W,
            rot: Math.atan2((b.y - a.y) * H, (b.x - a.x) * W) };
        });
      }
    } catch (err) { /* khung lỗi: bỏ qua */ }
    try { bmp && bmp.close(); } catch (e2) {}
    self.postMessage({ type: 'faces', t: m.t, faces });
  }
};
