# MediaPipe cho 🎬 Studio của bé

- `vision_bundle.mjs`, `wasm/vision_wasm_module_internal.*`, `LICENSE`: gói npm `@mediapipe/tasks-vision@1.4.0` (Apache 2.0). Chỉ giữ bản wasm dạng ES module vì nhận diện chạy trong module Worker (`FilesetResolver.forVisionTasks(base, true)`).
- `face_landmarker.task`: https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task
- Chỉ tải khi bé mở Studio; service worker lưu vào bộ đệm riêng `be-hoc-vui-studio-1`. Không gửi hình camera đi đâu.
