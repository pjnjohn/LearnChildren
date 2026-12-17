# Công nghệ giọng nói trên thiết bị, offline trong trình duyệt (12/2026): đọc mẫu (TTS), nhận dạng (ASR), chấm phát âm. Dành cho PWA học tiếng Anh cho trẻ (Safari iPad, Chrome)

Ghi chú phạm vi: thông tin lấy từ web ngày 17/12/2026. Nhiều nguồn về Safari/iPad là diễn đàn nhà phát triển và WebKit Bugzilla, không phải tài liệu chính thức của Apple. Những chỗ như vậy được ghi rõ ở từng dòng.

## 1. TTS: giọng có sẵn của máy, TTS nơ-ron trong trình duyệt, âm thanh dựng sẵn

### Takeaway
Trên iOS/iPadOS, `speechSynthesis` của Safari chỉ cho dùng các giọng cài sẵn. Giọng Siri và giọng "Enhanced/Premium" tải thêm không hiện ra cho trang web, và từ iOS 18 còn bị thụt lùi so với iOS 17. Vì vậy hướng "âm thanh dựng sẵn" (gói giọng AI ~80 MB hiện có) vẫn là lựa chọn đúng cho chất lượng ổn định. TTS nơ-ron chạy ngay trong trình duyệt làm được: Piper khoảng 63 MB mỗi giọng; Kokoro-82M khoảng 326 MB ở fp32 cho WebGPU, 163 MB ở fp16, bản lượng tử nhỏ hơn. Nhưng nó nặng, rủi ro trên iPad đời cũ, và không cần thiết khi nội dung đã biết trước.

### Cited Findings
- Diễn đàn Apple: Web Speech API trên Safari chỉ trả về giọng cài sẵn. Giọng tải thêm (chất lượng cao nhất) không dùng được qua Web Speech API — [Apple Developer Forums 723503](https://developer.apple.com/forums/thread/723503)
- Báo cáo người dùng: từ iOS 18, các giọng TTS biến mất khỏi Web Speech API trong Safari, trong khi iOS 17 vẫn có. Đây là thụt lùi — [Apple Developer Forums 764438](https://developer.apple.com/forums/thread/764438)
- WebKit bug (3/2025): giọng mới tải trong Cài đặt > Trợ năng > Nội dung được đọc > Giọng nói không được liệt kê cho web — [WebKit Bugzilla 290497](https://bugs.webkit.org/show_bug.cgi?id=290497)
- `getVoices()` không ổn định trên Safari: có lúc trả danh sách rỗng, nên phải đợi sự kiện `voiceschanged` — [WebKit Bugzilla 159656](https://bugs.webkit.org/show_bug.cgi?id=159656); tổng hợp hành vi theo từng trình duyệt/OS: [Readium – SpeechSynthesis in browsers and OSes](https://readium.org/speech/docs/WebSpeech.html)
- Kokoro-82M v1.0 ONNX: fp32 326 MB, fp16 163 MB, có nhiều mức lượng tử nhỏ hơn. kokoro-js khuyên dùng `dtype="fp32"` khi chạy WebGPU — [HF onnx-community/Kokoro-82M-v1.0-ONNX](https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX); [kokoro-js README](https://cdn.jsdelivr.net/npm/kokoro-js@1.2.0/README.md); [npm kokoro-js](https://www.npmjs.com/package/kokoro-js)
- Một nguồn thứ cấp nói bản ONNX có 8 mức lượng tử, nhỏ nhất ~86 MB. Chưa kiểm lại trên danh sách file gốc — [AlphaSignal](https://alphasignal.ai/model/kokoro-82m-shrinks-to-86mb-and-runs-free-tts-in-any-browser)
- Piper (VITS): giọng "medium" khoảng 63 MB, ~15 triệu tham số; "high" khoảng 114 MB, ~28 triệu tham số; âm 22,05 kHz — [HF Trelis/piper-en-us-ryan-medium](https://huggingface.co/Trelis/piper-en-us-ryan-medium); [Blog Piper + WebAssembly](https://romkakn.github.io/voice-reader/offline-neural-tts-browser-piper-webassembly.html)
- piper-tts-web tải model ở lần đọc đầu tiên rồi lưu vào Origin Private File System — [GitHub Mintplex-Labs/piper-tts-web](https://github.com/Mintplex-Labs/piper-tts-web)
- Một bản dựng piper-wasm cần header CORS (COOP/COEP) để bật SharedArrayBuffer — [GitHub 7kfpun/webtts](https://github.com/7kfpun/webtts)
- iPadOS 26 có WebGPU trong Safari. Tuy vậy có bug: tiến trình GPU của WebKit bị hệ thống giết vì hết bộ nhớ khi chạy một app WebGPU đơn giản trên iPadOS 26, trong khi iPadOS 18 không gặp — [WebKit Bugzilla 303203](https://bugs.webkit.org/show_bug.cgi?id=303203); [AppDeveloperMagazine – WebGPU in iOS 26](https://appdevelopermagazine.com/webgpu-in-ios-26/)
- Báo cáo người dùng (không phải Apple xác nhận): từ iPadOS 26.4, bộ nhớ cho mỗi app trên iPad 8 GB giảm từ ~6 GB xuống ~3 GB — [Apple Developer Forums 826325](https://developer.apple.com/forums/thread/826325)

### Inferences
- Kích thước âm thanh dựng sẵn, tự tính, không có nguồn đo: Opus mono ~24 kbps ≈ 3 KB/giây. 1.000 từ đơn, mỗi từ ~1 giây kể cả khoảng lặng, ≈ 3 MB. 1.000 câu ngắn ~3 giây ≈ 9 MB. Ở MP3 64 kbps thì gấp khoảng 2,5 lần. So với 63–326 MB cho model TTS nơ-ron, dựng sẵn rẻ hơn nhiều khi danh sách từ/câu cố định (chương trình SGK).
- Gói giọng ~80 MB hiện có vẫn đủ chứa vài chục nghìn mục ở Opus. Nên ưu tiên dựng sẵn mọi từ, câu và chant trong chương trình. TTS của máy chỉ dùng dự phòng cho nội dung động như tên bé.
- TTS nơ-ron trong trình duyệt (Kokoro) chỉ đáng thử ở Chrome máy bàn hoặc iPad có WebGPU, như một tính năng tùy chọn. Không nên chạy trên iPad A10/A12 (RAM 2–3 GB) vì nguy cơ trang bị tải lại do hết bộ nhớ. Điều này cũng trái quy tắc dự án "không chặn UI".
- Giọng Anh-Anh hay Anh-Mỹ: không tìm được nguồn chính thức về chuẩn giọng trong chương trình tiếng Anh tiểu học Việt Nam. Xem mục Gaps.

### Gaps
- Chưa có số đo tốc độ Kokoro/Piper trên iPad A10/A12 (Safari, WASM) từ nguồn đáng tin.
- Chưa xác minh iOS 26 có đổi gì về việc mở giọng Siri/Premium cho Web Speech API hay không. Không thấy tài liệu chính thức.
- Chưa tìm được nguồn về chuẩn giọng (BrE/AmE) mà SGK tiếng Anh Việt Nam hoặc Bộ GD&ĐT dùng, nên chưa có căn cứ trích dẫn.

## 2. ASR offline trong trình duyệt: Whisper, Moonshine, sherpa-onnx, Vosk. Kích thước, độ chính xác, giọng trẻ em

### Takeaway
Model ASR nhỏ nhất chạy được trong trình duyệt nặng khoảng 31 MB (whisper.cpp tiny.en Q5_1) đến 80–284 MB (Moonshine tiny int8/fp32, gói sherpa-onnx). Trên giọng trẻ em bản ngữ, Whisper chưa tinh chỉnh có WER khoảng 12–25%, riêng tiny là 20,6% trên MyST. Với trẻ học tiếng Anh như ngoại ngữ, sai số còn cao hơn nữa: Whisper trên trẻ không bản ngữ đọc tiếng Hà Lan có WER 24,8%, hội thoại 33,8%. Nhận dạng tự do (open ASR) vì vậy không đủ tin cậy để chấm bé 4–10 tuổi người Việt.

### Cited Findings
- whisper.cpp WASM: tiny.en Q5_1 ≈ 31 MB, tiny.en đầy đủ ≈ 75 MB, base.en Q5_1 ≈ 57 MB, small.en Q5_1 ≈ 182–190 MB. Có ví dụ stream.wasm chép lời thời gian thực. README nói bản WASM chạy được tới model "small" — [HF whisper.cpp stream.wasm](https://huggingface.co/datasets/echodict/whisper.cpp/blob/main/examples/stream.wasm/index-tmpl.html); [whisper.wasm README](https://cdn.jsdelivr.net/npm/nodejs-whisper@0.3.0/cpp/whisper.cpp/examples/whisper.wasm/README.md)
- Moonshine tiny: WER trung bình trên bộ OpenASR là 12,66, so với 12,81 của Whisper tiny.en. Giấy phép MIT — [GitHub usefulsensors/moonshine](https://github.com/usefulsensors/moonshine); có ví dụ Transformers.js: [HF onnx-community/moonshine-tiny-ONNX](https://huggingface.co/onnx-community/moonshine-tiny-ONNX)
- File demo web Moonshine tiny ở fp32: encoder 30,1 MB, decoder có cache 119,7 MB, decoder không cache 127,6 MB, preprocessor 6,8 MB. Tổng ~284 MB là tự cộng — [HF UsefulSensors/moonshine-web commit](https://huggingface.co/spaces/UsefulSensors/moonshine-web/commit/50daeba881e1c8c42b585eba524f5b997ec1cc9d)
- Moonshine v2 streaming tiny: fp32 168,1 MB, ONNX INT8 79,8 MB. WER 12,72% (fp32) và 12,81% (INT8) — [HF felixem/moonshine-streaming-tiny-optimized](https://huggingface.co/felixem/moonshine-streaming-tiny-optimized)
- Một bản Moonshine tiny tinh chỉnh cho giọng có accent dùng giấy phép CC-BY-NC-4.0 (kế thừa từ L2-ARCTIC), nên không dùng thương mại được — [HF lucascho/moonshine-tiny-accent-ONNX](https://huggingface.co/lucascho/moonshine-tiny-accent-ONNX)
- sherpa-onnx hỗ trợ WebAssembly, có ASR, TTS, VAD và keyword spotting — [GitHub k2-fsa/sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx). Demo WASM trên HF: file .wasm ~11 MB cộng file .data ~199 MB (ASR zh-en) — [HF Space zh-en](https://huggingface.co/spaces/k2-fsa/web-assembly-asr-sherpa-onnx-zh-en/tree/main); VAD + Whisper-tiny tiếng Anh có .data ~105 MB — [HF Space vad-asr whisper-tiny](https://huggingface.co/spaces/k2-fsa/web-assembly-vad-asr-sherpa-onnx-en-whisper-tiny/tree/main)
- Giọng trẻ em bản ngữ (MyST), không tinh chỉnh: Whisper-tiny 20,6%, Whisper-medium 13,1%, Whisper-large-v3 12,6%, Canary 9,5%, Parakeet-RNNT 11,1% — [arXiv 2406.10507](https://arxiv.org/pdf/2406.10507)
- Kid-Whisper: tinh chỉnh trên MyST giảm WER Whisper-Small từ 13,93% xuống 9,11% và Medium từ 13,23% xuống 8,61%. MyST có lỗi phiên âm nên phải lọc — [arXiv 2309.07927](https://arxiv.org/abs/2309.07927v3)
- Một so sánh khác cho thấy WER trên MyST_test của Whisper và Conformer-Transducer phần lớn quanh 25% trước khi tinh chỉnh — [arXiv 2311.04936](https://arxiv.org/pdf/2311.04936)
- Whisper tiny.en tinh chỉnh cho trẻ em đạt WER 15,9%, hoặc 11,8% sau khi lọc dữ liệu — [arXiv 2507.14451](https://arxiv.org/html/2507.14451v1)
- Trẻ không bản ngữ: Whisper trên tiếng Hà Lan của trẻ không bản ngữ có WER 0,248 khi đọc và 0,338 khi hội thoại (Wills và cộng sự 2023, trích lại trong tổng quan 2025) — [arXiv 2503.06924](https://arxiv.org/pdf/2503.06924); bài gốc: [arXiv 2306.16710](https://arxiv.org/abs/2306.16710v1)
- Jain và cộng sự (IEEE Access 2024): tinh chỉnh Whisper chỉ với 10% dữ liệu trẻ không bản ngữ giúp WER giảm tương đối 29–89%. Dữ liệu gồm CMU Kids, MyST, PF-STAR, speechocean762 — [DOAJ / IEEE Access](https://doaj.org/article/0511c1c47cad47ab8ad278b14388fd9e); [Univ. of Galway](https://research.universityofgalway.ie/en/publications/exploring-native-and-non-native-english-child-speech-recognition-/)
- Safari 26.2 trên iOS có báo cáo rò bộ nhớ "Page" kéo dài sau khi mã WASM đã thoát, dẫn tới crash hết bộ nhớ — [WebKit Bugzilla 302711](https://bugs.webkit.org/show_bug.cgi?id=302711) (kết quả tìm kiếm gắn bug này với mô tả trên; chưa mở trang để đối chiếu)

### Inferences
- Trên iPad A10/A12 (2–3 GB RAM, chỉ có CPU/WASM), Whisper tiny.en Q5_1 (31 MB) là trần thực tế cho ASR tự do. Model lớn hơn dễ làm Safari tải lại trang. Phải chạy trong Worker và chỉ tải khi phụ huynh bật.
- WER ~20% trên trẻ bản ngữ có nghĩa là cứ 5 từ sai khoảng 1. Trẻ Việt 4–10 tuổi chắc chắn tệ hơn mức đó. Nếu dùng ASR tự do để "chấm đúng/sai", bé sẽ thường xuyên bị báo sai dù nói đúng. Điều này trái quy tắc "không phạt" của dự án.
- Không tìm thấy nghiên cứu nào riêng về tiếng Anh giọng Việt của trẻ em. Nên coi số liệu trẻ không bản ngữ ở Hà Lan và Trung Quốc (speechocean762) là cận dưới lạc quan.

### Gaps
- Chưa có số đo độ trễ hay hệ số thời gian thực (RTF) của Whisper tiny/Moonshine trên CPU iPad A10/A12 trong Safari.
- Không có dữ liệu WER cho trẻ Việt nói tiếng Anh.
- Vosk/Kaldi WASM: không còn ngân sách tra cứu, chưa có số liệu kích thước hay độ chính xác cập nhật năm 2026.
- Chưa xác minh kích thước model keyword spotting (KWS) trong demo WASM của sherpa-onnx.

## 3. Nhận dạng có ràng buộc thay cho ASR tự do: keyword spotting, căn chỉnh cưỡng bức (forced alignment), wav2vec2 âm vị, chấm GOP

### Takeaway
Bài toán "bé có nói một trong 3 từ này không?" dễ hơn nhiều so với chép lời tự do. Có thể làm bằng KWS của sherpa-onnx (có WASM), hoặc dùng một model ASR nhỏ rồi so khớp với danh sách 3 từ. Chấm phát âm bằng GOP dựa trên CTC của wav2vec2 là hướng mạnh nhất trong nghiên cứu cho trẻ em: giải NOCASA 2025 với trẻ 5–12 tuổi, và các thử nghiệm trên CMU Kids và speechocean762. Tuy vậy chưa có số đo độ tin cậy cho trẻ học tiếng Anh như ngoại ngữ. Nên chỉ dùng GOP để gợi ý nhẹ nhàng, không dùng để chấm điểm.

### Cited Findings
- sherpa-onnx có keyword spotting và chạy được trên WebAssembly — [GitHub k2-fsa/sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx); [README](https://cdn.jsdelivr.net/gh/k2-fsa/sherpa-onnx@master/README.md)
- NOCASA 2025 (chấm phát âm trẻ 5–12 tuổi, tiếng Na Uy): hệ thống tốt nhất dùng đặc trưng GOP mức ký tự lấy từ xác suất CTC của một model nhận dạng tiền huấn luyện. Nhóm tinh chỉnh model nhận dạng ký tự thay cho âm vị vì dữ liệu chỉ gán nhãn ở mức chữ cái — [arXiv 2509.03256](https://arxiv.org/html/2509.03256v1)
- GOP dựa trên logit: các biến thể GOP mức âm vị được đánh giá trên CMU Kids và speechocean762. speechocean762 là giọng tiếng Anh của người nói tiếng Trung, có cả trẻ em. Bài coi giọng trẻ không bản ngữ là trường hợp khó nhất vì biến thiên âm học lớn — [arXiv 2506.12067](https://arxiv.org/pdf/2506.12067)
- Wills và cộng sự 2023: wav2vec2 và Whisper đủ tốt để rút ra phản hồi chi tiết về chất lượng phát âm từng âm vị, dù giọng trẻ em và người không bản ngữ là khó — [arXiv 2306.16710](https://arxiv.org/abs/2306.16710v1)
- Trẻ rối loạn âm lời nói (tiếng Hàn): mức từ khớp với người gán nhãn khoảng 90%. Phát âm không rõ vẫn là khó khăn — [arXiv 2403.08187](https://arxiv.org/pdf/2403.08187)
- Dự án ASR cho trẻ không bản ngữ phục vụ học ngôn ngữ (Warwick) xem đây là bài toán còn mở — [Warwick EduPort](https://warwick.ac.uk/fac/cross_fac/eduport/edufund/projects/yang/projects/automatic-speech-recognition-of-non-native-child-speech-for-language-learning-applications/)

### Inferences
- Cách khả thi nhất trên iPad: VAD phát hiện bé đã nói, rồi KWS hoặc ASR nhỏ có danh sách từ ràng buộc. Bước này chỉ trả lời "có nghe thấy từ gần giống không". Khi điểm tin cậy thấp thì không nói "sai". Thay vào đó cho bé nghe lại giọng mình cạnh giọng mẫu, như thẻ "Nghe mẫu rồi nghe con" đã có.
- Giọng trẻ khác giọng huấn luyện, nên báo nhầm "chưa đúng" (false negative) là rủi ro lớn nhất. Phản hồi nên luôn tích cực: "Bạn nghe thấy con nói 'cat' rồi!" khi khớp, còn khi không chắc thì "Mình cùng nói lại nhé". Không hiện điểm số, không hiện dấu X. Ngưỡng nên đặt lỏng, chấp nhận báo nhầm "đúng" hơn là bắt lỗi oan.
- Model wav2vec2 dạng base thường cỡ ~95 triệu tham số, tức hàng trăm MB ở fp32. Đây là suy luận từ kiến trúc chung, chưa có nguồn đo bản ONNX lượng tử. Như vậy GOP trên iPad A10/A12 khó khả thi, chỉ hợp với máy mới có WebGPU, hoặc phải tìm model nhỏ chuyên âm vị.

### Gaps
- Chưa có số liệu tỉ lệ báo nhầm (FRR/FAR) của KWS cho trẻ 4–10 tuổi nói tiếng Anh như ngoại ngữ.
- Chưa có kích thước kiểm chứng của wav2vec2 phoneme (ví dụ bản espeak-phoneme) ở ONNX q8 cho trình duyệt.
- Chưa có nghiên cứu GOP cho trẻ Việt.

## 4. Nhận dạng trên thiết bị của Apple/Google có mở cho web không (Web Speech API, `processLocally`)

### Takeaway
Chrome máy tính (Windows/Mac/Linux, từ khoảng Chrome 139) có nhận dạng giọng nói trên thiết bị qua Web Speech API (`processLocally` + `SpeechRecognition.install()`), mỗi gói ngôn ngữ ~60 MB. Chrome Android và ChromeOS **không hỗ trợ** (5/2026). Safari/WebKit **không hỗ trợ** `processLocally` (Can I Use: chưa có tới Safari 27.3). WebKit "chưa có tín hiệu" và Apple không có người đang làm Web Speech API. Như vậy trên iPad không có đường nhận dạng offline nào của hệ điều hành mở cho web.

### Cited Findings
- MDN: `processLocally` là thuộc tính thử nghiệm, buộc nhận dạng chạy trên thiết bị. Nếu không bật, Chrome gửi âm thanh lên máy chủ — [MDN processLocally](https://developer.mozilla.org/docs/Web/API/SpeechRecognition/processLocally); [MDN Using the Web Speech API](https://developer.mozilla.org/docs/Web/API/Web_Speech_API/Using_the_Web_Speech_API)
- Intent to Ship (1/2025): ra trước cho desktop Windows/Mac/Linux, ChromeOS làm sau. Gói ngôn ngữ ~60 MB. Mục tiêu là "không gửi âm thanh hay văn bản chép lời cho bên thứ ba". Có lo ngại lộ dấu vân tay trình duyệt (fingerprinting) qua việc dò model đã cài — [blink-dev Intent to Ship: On-device Web Speech API](https://groups.google.com/a/chromium.org/g/blink-dev/c/VNOok2dbmHM)
- Chrome 139 hỗ trợ nhận dạng trên thiết bị. Trên Mac, `install()` tải "SODA en-US Models". ChromeOS sau đó bị tắt tính năng vì chưa hoàn chỉnh — [chrome-ai-dev-preview-discuss](https://groups.google.com/a/chromium.org/g/chrome-ai-dev-preview-discuss/c/Rlyc2uAsFCY)
- Intent to Ship "On-Device Recognition Quality" (5/2026): đề xuất thêm tham số `quality` ('command' | 'dictation' | 'conversation'). Kỹ sư Chrome nói Android và ChromeOS hiện không hỗ trợ Web Speech trên thiết bị. Vị trí của WebKit: "No signal", và Apple không có người đang làm Web Speech API — [blink-dev Intent to Ship: Quality](https://groups.google.com/a/chromium.org/g/blink-dev/c/P8P-x7AnC6I); [W3C TAG review #1189](https://tag-github-bot.w3.org/gh/w3ctag/design-reviews/1189)
- Can I Use: `install()` với `options.processLocally` chưa được Safari hỗ trợ tới bản 27.3 — [caniuse install processLocally](https://caniuse.com/mdn-api_speechrecognition_install_static_options_parameter_options_processlocally_parameter); [caniuse processLocally](https://caniuse.com/mdn-api_speechrecognition_processlocally)
- Safari có `webkitSpeechRecognition` từ iOS 14.5, nhưng vẫn dùng SFSpeechRecognizer cũ, chưa dùng SpeechAnalyzer mới của iOS 26 — [addpipe – Apple SpeechAnalyzer API](https://blog.addpipe.com/apple-speechanalyzer-api/)
- Edge có model nhận dạng cục bộ tương tự (Canary/Dev), bật bằng `processLocally = true` — [Microsoft Learn – Edge speech recognition API](https://learn.microsoft.com/en-us/microsoft-edge/web-platform/speech-recognition-api)
- Mozilla có intent làm SpeechRecognition chỉ chạy trên thiết bị — [mozilla dev-platform](https://groups.google.com/a/mozilla.org/g/dev-platform/c/6f4l8P9hO6o)

### Inferences
- Trên iPad Safari, mọi nhận dạng offline phải tự mang model (WASM/WebGPU). Không dựa vào API của hệ điều hành được.
- Trên Chrome desktop có thể dùng `processLocally: true` như một nhánh tăng cường, có kiểm tra khả dụng trước. Nhưng đối tượng chính là iPad, nên nhánh này ưu tiên thấp.
- Không bao giờ gọi `webkitSpeechRecognition` mặc định trên Safari, vì âm thanh sẽ gửi lên Apple. Quyết định trước đây của dự án là đúng.

### Gaps
- Chưa xác nhận trạng thái mới nhất (12/2026) của chromestatus cho Android.
- Không tìm thấy commit WebKit nào về on-device Web Speech.

## 5. Quyền riêng tư / pháp lý khi xử lý giọng trẻ trên thiết bị

### Takeaway
Theo FAQ COPPA của FTC, file âm thanh giọng trẻ là thông tin cá nhân (F.6). Nhưng FAQ F.5 nói app không "thu thập" thông tin cá nhân chỉ vì tương tác với dữ liệu nằm trên máy, miễn dữ liệu **không bao giờ được truyền đi**. Ví dụ trong FAQ là ảnh, không phải giọng nói. Thiết kế xử lý 100% trên thiết bị, không tải lên, không lưu lâu là phù hợp nhất. Riêng định danh gửi ra ngoài, như telemetry, thì vẫn tính là thu thập.

### Cited Findings
- FAQ COPPA F.6: "Audio files of a child's voice ... are personal information". Có chính sách không xử phạt khi âm thanh chỉ dùng thay cho chữ viết, nhưng không áp dụng nếu hỏi thông tin cá nhân như tên bằng giọng nói — [FTC COPPA FAQ](https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions)
- FAQ COPPA F.5 (ví dụ app sửa ảnh): "You are not collecting personal information simply because your app interacts with personal information" nằm trên thiết bị, với điều kiện dữ liệu "is never transmitted" — [FTC COPPA FAQ](https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions)
- FAQ A.10: "thu thập" bao gồm theo dõi thụ động qua định danh lâu dài (persistent identifier) — [FTC COPPA FAQ](https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions)
- Sửa đổi COPPA 2025 luật hóa ngoại lệ file âm thanh chỉ để đáp ứng yêu cầu của trẻ. Công bố 22/4/2025, thời hạn tuân thủ khoảng 4/2026 — [Hunton](https://www.hunton.com/privacy-and-cybersecurity-law-blog/ftc-publishes-final-coppa-rule-amendments); [FTC policy statement 2017](https://ftc.gov/system/files/documents/public_statements/1266473/coppa_policy_statement_audiorecordings.pdf)
- FTC: thời điểm thu thập tính từ khi operator nhận được file, bất kể giữ lâu hay ngắn — [FTC policy statement 2017](https://ftc.gov/system/files/documents/public_statements/1266473/coppa_policy_statement_audiorecordings.pdf)

### Inferences
- Nếu âm thanh, đặc trưng và điểm số không rời máy, và telemetry GoatCounter không mang dữ liệu giọng nói, dự án có lập luận tốt là không "thu thập" theo COPPA. Không được gửi kết quả nhận dạng hay điểm phát âm kèm định danh ra ngoài.
- Clip đã lưu trên máy (Studio) vẫn là dữ liệu nhạy cảm. Nên giữ giới hạn lưu trữ, có nút xóa trong khu bố mẹ, và không xuất tự động.

### Gaps
- Chưa tra luật Việt Nam (Nghị định 13/2023/NĐ-CP, Luật Bảo vệ dữ liệu cá nhân 2025) về giọng nói trẻ em xử lý cục bộ. Cần một lượt nghiên cứu riêng.

## 6. Khuyến nghị theo từng giai đoạn

### Takeaway
**Ngay bây giờ (không ASR):** âm thanh dựng sẵn cho toàn bộ từ, câu và chant, TTS của máy làm dự phòng, ghi âm rồi phát "giọng mẫu cạnh giọng con", không chấm điểm. **Tiếp theo (tùy chọn, phụ huynh bật):** keyword spotting hoặc ASR nhỏ có danh sách 3 từ, chạy trong Worker, model ≤ ~30–80 MB tải nền. Chỉ phản hồi tích cực, không chắc thì mời nói lại. **Về sau (máy mạnh, WebGPU):** gợi ý phát âm mức âm vị bằng GOP/wav2vec2, chỉ ở dạng gợi ý ("nghe kỹ âm /θ/ nhé"), không có điểm.

### Cited Findings
- Model nhỏ nhất khả dụng: whisper.cpp tiny.en Q5_1 ≈ 31 MB — [HF whisper.cpp stream.wasm](https://huggingface.co/datasets/echodict/whisper.cpp/blob/main/examples/stream.wasm/index-tmpl.html); Moonshine v2 tiny INT8 ≈ 79,8 MB — [HF felixem](https://huggingface.co/felixem/moonshine-streaming-tiny-optimized)
- Safari không có nhận dạng offline của hệ điều hành cho web — [blink-dev Quality intent](https://groups.google.com/a/chromium.org/g/blink-dev/c/P8P-x7AnC6I); [caniuse](https://caniuse.com/mdn-api_speechrecognition_install_static_options_parameter_options_processlocally_parameter)
- Giọng trẻ không bản ngữ có WER cao (24,8–33,8% ở tiếng Hà Lan) — [arXiv 2503.06924](https://arxiv.org/pdf/2503.06924)
- GOP từ CTC là hướng tốt nhất cho chấm phát âm trẻ em hiện nay — [arXiv 2509.03256](https://arxiv.org/html/2509.03256v1)
- Rủi ro bộ nhớ của WebGPU/WASM trên iPadOS 26 — [WebKit 303203](https://bugs.webkit.org/show_bug.cgi?id=303203); [Apple Forums 826325](https://developer.apple.com/forums/thread/826325)

### Inferences
- Giai đoạn "tiếp theo" phải có trang đo tốc độ (kiem-may/) chạy thử model ASR trước. Máy không đạt ngưỡng thì ẩn tính năng, không làm chậm trò chơi.
- Mọi lần "nghe" đều là sự kiện vui, không phải bài kiểm tra: bạn đồng hành gật đầu hoặc lấp lánh khi khớp, và không có trạng thái thất bại hiển thị. Đúng với quy tắc "không phạt".

### Gaps
- Cần tự đo trên iPad A10/A12 thật: thời gian tải, RTF, RAM đỉnh của Whisper tiny.en Q5_1 và KWS sherpa-onnx trong Worker.
