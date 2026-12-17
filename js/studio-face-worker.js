/* 🎬 Studio: nhận diện khuôn mặt trong module Worker (không làm khựng giao diện).
   MediaPipe Face Landmarker đóng gói ở vendor/mediapipe/, chạy hoàn toàn trên máy – khung hình không gửi đi đâu.
   Vào: {type:'init', base:<URL tuyệt đối tới vendor/mediapipe/>}  → ra {type:'ready'} | {type:'error', msg}
   Vào: {type:'frame', bmp:ImageBitmap, t:ms}                      → ra {type:'faces', t, faces:[{x,y,w,rot,yaw,pitch,pts,ex}]}
   Bản 166: đọc thêm mũi, môi, gò má, hướng quay đầu và nét mặt (há miệng, nháy mắt, cười) – js/studio-face-calc.js.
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
      await import('./studio-face-calc.js');   // gắn self.studioFaceCalc
      const files = await FilesetResolver.forVisionTasks(m.base + 'wasm', true);
      lm = await FaceLandmarker.createFromOptions(files, {
        baseOptions: { modelAssetPath: m.base + 'face_landmarker.task', delegate: 'CPU' },
        runningMode: 'VIDEO', numFaces: 2, outputFaceBlendshapes: true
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
        faces = (r.faceLandmarks || []).slice(0, 2).map((L, k) => {
          const B = r.faceBlendshapes && r.faceBlendshapes[k] && r.faceBlendshapes[k].categories, bs = {};
          if (B) for (const c of B) bs[c.categoryName] = c.score;
          return self.studioFaceCalc(L, W, H, B ? bs : null);
        });
      }
    } catch (err) { /* khung lỗi: bỏ qua */ }
    try { bmp && bmp.close(); } catch (e2) {}
    self.postMessage({ type: 'faces', t: m.t, faces });
  }
};
