# MediaPipe cho 🎬 Studio của bé

- `vision_bundle.mjs`, `wasm/vision_wasm_module_internal.*`, `LICENSE`: gói npm `@mediapipe/tasks-vision@1.4.0` (Apache 2.0). Chỉ giữ bản wasm dạng ES module vì nhận diện chạy trong module Worker (`FilesetResolver.forVisionTasks(base, true)`).
- `face_landmarker.task`: https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task
- `selfie_segmenter.tflite` (bản 166+, thay phông nền – tách người khỏi nền, 250 KB, Apache 2.0): https://storage.googleapis.com/mediapipe-models/image_segmenter/selfie_segmenter/float16/latest/selfie_segmenter.tflite
- Chỉ tải khi bé mở Studio; service worker lưu vào bộ đệm riêng `be-hoc-vui-studio-1`. Không gửi hình camera đi đâu.
