/* 🎬 Studio: nhận diện khuôn mặt trong module Worker (không làm khựng giao diện).
   MediaPipe Face Landmarker đóng gói ở vendor/mediapipe/, chạy hoàn toàn trên máy – khung hình không gửi đi đâu.
   Vào: {type:'init', base:<URL tuyệt đối tới vendor/mediapipe/>}  → ra {type:'ready'} | {type:'error', msg}
   Vào: {type:'frame', bmp:ImageBitmap, t:ms}                      → ra {type:'faces', t, faces:[{x,y,w,rot,yaw,pitch,pts,ex}]}
   Bản 166: đọc thêm mũi, môi, gò má, hướng quay đầu và nét mặt (há miệng, nháy mắt, cười) – js/studio-face-calc.js.
   Bản 167: frame có seg:true → tách người khỏi nền (selfie_segmenter.tflite, nạp lần đầu cần), trả thêm
     mask:{w, h, buf: Uint8 0–255} (≤ 192 px, theo khung CHƯA lật) và segMs. Nạp lỗi → {type:'seg-error'}.
   Toạ độ chuẩn hoá 0–1 theo khung camera ĐÃ LẬT GƯƠNG: x,y = giữa hai mắt, w = bề rộng mặt, rot = góc nghiêng đường nối hai mắt. */
let lm = null, files = null, Seg = null, seg = null, segLoading = false;
// mô hình tách nền chỉ làm việc ở 256 px: thu nhỏ khung trước (nhanh hơn nhiều trên iPad). Không có OffscreenCanvas thì dùng nguyên khung
let oc = null;
function small(bmp) {
  if (typeof OffscreenCanvas === 'undefined') return bmp;
  try { const w = 256, h = Math.max(1, Math.round(bmp.height * 256 / bmp.width));
    if (!oc || oc.width !== w || oc.height !== h) oc = new OffscreenCanvas(w, h);
    const x = oc.getContext('2d', { willReadFrequently: true }); x.drawImage(bmp, 0, 0, w, h); return x.getImageData(0, 0, w, h); }
  catch (e) { return bmp; }
}
// MediaPipe in dòng thông tin ("INFO: Created TensorFlow Lite XNNPACK delegate…") qua console.error: bỏ riêng các dòng INFO, lỗi thật vẫn hiện
const _err = console.error.bind(console);
console.error = (...a) => { if (typeof a[0] === 'string' && /^INFO: /.test(a[0])) return; _err(...a); };
self.onmessage = async e => {
  const m = e.data || {};
  if (m.type === 'init') {
    try {
      const { FilesetResolver, FaceLandmarker, ImageSegmenter } = await import(m.base + 'vision_bundle.mjs'); Seg = ImageSegmenter; self.__base = m.base;
      await import('./studio-face-calc.js');   // gắn self.studioFaceCalc
      files = await FilesetResolver.forVisionTasks(m.base + 'wasm', true);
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
    let mask = null, segMs = 0;
    if (m.seg && bmp) {
      if (!seg && !segLoading && Seg && files) {   // nạp mô hình tách nền lần đầu (khung này chưa tách)
        segLoading = true;
        // MediaPipe xoá ModuleFactory sau tác vụ đầu (nhận diện mặt); module wasm đã nạp nên import lại không gắn nữa → gắn lại tay
        import(files.wasmLoaderPath).then(mf => { if (!self.ModuleFactory && mf && mf.default) self.ModuleFactory = mf.default; }).then(() =>
        Seg.createFromOptions(files, { baseOptions: { modelAssetPath: self.__base + 'selfie_segmenter.tflite', delegate: 'CPU' }, runningMode: 'VIDEO', outputConfidenceMasks: true, outputCategoryMask: false })
          ).then(s => { seg = s; }, err => { self.postMessage({ type: 'seg-error', msg: String((err && err.message) || err) }); }).finally(() => { segLoading = false; });
      } else if (seg) {
        try {
          const t0 = performance.now(), r2 = seg.segmentForVideo(small(bmp), m.t), cm = r2 && r2.confidenceMasks && r2.confidenceMasks[0];
          if (cm) {
            const w = cm.width, h = cm.height, f = cm.getAsFloat32Array(), ow = Math.min(192, w), oh = Math.max(1, Math.round(h * ow / w)), out = new Uint8Array(ow * oh);
            for (let j = 0; j < oh; j++) { const sy = Math.min(h - 1, Math.round((j + 0.5) * h / oh)) * w;
              for (let i = 0; i < ow; i++) { const v = f[sy + Math.min(w - 1, Math.round((i + 0.5) * w / ow))]; out[j * ow + i] = Math.max(0, Math.min(255, Math.round((v - 0.25) / 0.5 * 255))); } }
            mask = { w: ow, h: oh, buf: out.buffer };
          }
          try { cm && cm.close && cm.close(); } catch (e3) {} try { r2 && r2.close && r2.close(); } catch (e4) {}
          segMs = performance.now() - t0;
        } catch (err) { /* khung lỗi: bỏ qua */ }
      }
    }
    try { bmp && bmp.close(); } catch (e2) {}
    self.postMessage({ type: 'faces', t: m.t, faces, mask, segMs }, mask ? [mask.buf] : []);
  }
};
