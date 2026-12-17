# Ghi công & giấy phép (dữ liệu và công cụ bên ngoài)

| Thành phần | Dùng cho | Giấy phép | Ghi chú |
|---|---|---|---|
| Piper TTS (Rhasspy / OHF-Voice), onnxruntime-web (Microsoft) | Giọng AI tiếng Việt và tiếng Anh chạy ngay trong máy (`js/aivoice.js`, `js/aivoice-worker.js`) | MIT | tải từ CDN lúc chạy, lưu bộ đệm `be-hoc-vui-ai` |
| Giọng `en_US-kristin-medium` (Bryce Beattie, dữ liệu LibriVox) | Giọng AI tiếng Anh | dữ liệu công cộng | tải từ huggingface `diffusionstudio/piper-voices` |
| Giọng `en_GB-cori-medium` (Bryce Beattie, giọng đọc Cori Samuel – dữ liệu LibriVox) | Giọng AI Anh-Anh (bản 186) | dữ liệu công cộng (MODEL_CARD: "License: public domain") | tải từ huggingface `diffusionstudio/piper-voices` khi bố mẹ chọn Anh-Anh |
| eSpeak NG (qua piper-phonemize) | Đổi chữ ra âm cho giọng AI | GPL-3.0 | tải lúc chạy, không đóng gói trong app |
| CMUdict © Carnegie Mellon University | IPA Anh-Mỹ `js/english-ipa-us.js` (tạo bằng `tools/ipa_us.mjs`) | BSD 2-Clause | `CMUdict-LICENSE.txt` |
| Twemoji © Twitter / Twemoji Country Flags © TalkJS | Hình cờ, hình ghép | CC BY 4.0 / MIT | |
| CEFR-J Wordlist 1.5 (Tono Laboratory, TUFS) | Công cụ kiểm truyện `tools/en_check.mjs` | Dùng miễn phí có ghi nguồn | `tools/data/cefrj/LICENSE.txt` |

Trang bố mẹ → Thông tin → 📜 Ghi công & giấy phép hiện các dòng này.
