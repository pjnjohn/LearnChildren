# Bé nói tiếng Anh, bạn đồng hành đáp lại — offline, trên iPad Safari (PWA), không gửi âm thanh lên máy chủ

Phạm vi: nhận dạng tiếng nói trên máy trong trình duyệt (2025–2026), thiết kế "nhận dạng hẹp" khi ASR kém, bằng chứng về phản hồi phát âm cho trẻ, bằng chứng về "đáp lại có điều kiện" (social contingency), quyền riêng tư/micro trên iOS PWA, và lộ trình xây theo giai đoạn.
Ký hiệu độ tin cậy: **[Đo]** = số đo trong bài báo/benchmark; **[Tuyên bố]** = nhà cung cấp/blog tự nói; **[Mạnh]/[Vừa]/[Yếu]** = độ mạnh bằng chứng.
Ghi chú phương pháp: phần lớn nguồn đọc qua đoạn trích tìm kiếm (search snippet), chưa mở toàn văn từng bài; con số nên kiểm lại ở toàn văn trước khi trích dẫn chính thức.

## 1. Lựa chọn nhận dạng tiếng nói trên máy trong trình duyệt (2025–2026)

### Takeaway
Web Speech API trên Safari iOS **không** đáp ứng yêu cầu: nó chuyển âm thanh tới dịch vụ của Apple và không chạy khi tắt mạng. Đường khả thi duy nhất là mô hình WASM tự chứa chạy trong Worker. Tốt nhất là VAD Silero (khoảng 0,6–2 MB), sau đó tới KWS sherpa-onnx (mô hình 3,3M tham số). Whisper/Moonshine qua transformers.js thì nặng, trên iPad cũ chưa có số đo, và trẻ nhỏ nói thì sai rất nhiều.

### Cited Findings
**Web Speech API trên Safari/iOS**
- Safari có `webkitSpeechRecognition` từ Safari 14.1 (macOS) và 14.5 (iOS/iPadOS). Safari hỏi người dùng trước khi chuyển âm thanh tới dịch vụ nhận dạng của Apple. — [TestMu AI, tổng hợp hỗ trợ trình duyệt](https://www.testmuai.com/learning-hub/speech-recognition-api-browser-support/) (nguồn tổng hợp, mức [Vừa])
- Thử trên macOS 26: SpeechRecognition của Safari không chạy khi tắt Wi-Fi, và có vẻ vẫn dùng bộ nhận dạng cũ. SpeechAnalyzer mới của Apple (thế hệ iOS 26) chạy offline nhưng **không** có cửa Web Speech API cho trang web. — [addpipe blog: Apple SpeechAnalyzer API](https://blog.addpipe.com/apple-speechanalyzer-api/) ([Đo] một lần thử của bên thứ ba, chỉ trên macOS, chưa thử trên iPad)
- Có báo lỗi rằng `interimResults` và cờ on-device của WebKit không chạy như mong đợi. — [WebKit Documentation issue #120](https://github.com/WebKit/Documentation/issues/120); [Apple Developer Forums 775699](https://developer.apple.com/forums/thread/775699)
- Chrome đề xuất "On-device Web Speech API" (Intent to Ship, 2025). Đề xuất ghi WebKit có tín hiệu tích cực sau TPAC 2024, nhưng chưa có bản phát hành nào trên Safari. — [blink-dev Intent to Ship](https://groups.google.com/a/chromium.org/g/blink-dev/c/VNOok2dbmHM); [W3C TAG review #1038](https://tag-github-bot.w3.org/gh/w3ctag/design-reviews/1038)

**Whisper / Moonshine qua transformers.js (WebGPU/WASM)**
- transformers.js chạy được Whisper với `device: "webgpu"`. Các bài blog nói WebGPU nhanh hơn WASM khoảng 5–10× hoặc 10–15×, nhưng **không có số đo nào trên iPhone/iPad**. — [Transformers.js WebGPU guide](https://huggingface.co/docs/transformers.js/en/guides/webgpu); [SitePoint WebGPU vs WASM](https://www.sitepoint.com/webgpu-vs-webasm-transformers-js/) ([Tuyên bố])
- WebGPU trên Safari: web.dev liệt kê Safari 26 là có hỗ trợ, một số nguồn khác vẫn nói "không ổn định/không hỗ trợ". Coi đây là tăng cường tùy chọn và luôn có đường dự phòng WASM. — [web.dev: WebGPU supported in major browsers](https://web.dev/blog/webgpu-supported-major-browsers); [AppDeveloperMagazine WebGPU in iOS 26](https://appdevelopermagazine.com/webgpu-in-ios-26/amp/) (các nguồn mâu thuẫn nhau)
- Moonshine bỏ việc đệm đầu vào cho đủ 30 giây như Whisper nên hợp với câu ngắn. Mô hình chỉ có tiếng Anh, kích thước khoảng 6–61 MB. Demo Moonshine Web dùng transformers.js, chạy WebGPU và dự phòng bằng WASM. — [moonshine-web README](https://huggingface.co/spaces/webml-community/moonshine-web/raw/main/README.md); [offlinetts blog 2026](https://offlinetts.com/blog/browser-speech-recognition-whisper-comparison/) (số MB lấy từ blog, mức [Yếu])
- Demo sherpa-onnx WASM "VAD + Whisper-tiny tiếng Anh" có tệp `.data` 105 MB. Demo ASR zh-en có tệp `.data` 199 MB cộng khoảng 11 MB wasm. — [HF Space VAD+Whisper-tiny](https://huggingface.co/spaces/k2-fsa/web-assembly-vad-asr-sherpa-onnx-en-whisper-tiny/tree/main); [HF Space zh-en ASR](https://huggingface.co/spaces/k2-fsa/web-assembly-asr-sherpa-onnx-zh-en/tree/main) ([Đo] kích thước tệp)

**VAD / KWS nhẹ**
- `@ricky0123/vad-web` chạy Silero VAD trên onnxruntime-web, có 2 mô hình (`silero_vad_v5.onnx` với khung 512 mẫu và `silero_vad_legacy.onnx` với khung 1536 mẫu). Gói npm giải nén khoảng 4,31 MB. Muốn tự host thì cần tệp ONNX, worklet, `.wasm` và `.mjs` của onnxruntime-web. — [vad docs](https://docsearch.algolia.com/mcp/docs/repo/ricky0123/vad); [npm @ricky0123/vad-web](https://npmjs.com/package/@ricky0123/vad-web)
- Tệp `silero_vad.onnx` gốc nặng 643.854 byte (bản mirror). Gói web-vad nói mô hình cộng ORT WASM khoảng 10 MB. — [HF onemira/silero-vad-onnx](https://huggingface.co/onemira/silero-vad-onnx); [web-vad README](https://app.unpkg.com/web-vad@0.0.6/files/README.md)
- Mô hình KWS sherpa-onnx `kws-zipformer-gigaspeech-3.3M-2024-01-01` (int8, Apache-2.0) chỉ có tiếng Anh. sherpa-onnx liệt kê KWS trên WebAssembly và iOS. Mô hình "nhạy pha": nó chỉ ra kết luận theo lưới giải mã tính từ mẫu đầu tiên của luồng, nên khi khởi động lại luồng phải phát lại một đoạn âm thanh trước đó (lookback). — [HF mirror sherpa-kws model card](https://huggingface.co/openEuler/sherpa-kws); [M5Stack KWS docs](https://docs.m5stack.com/en/stackflow/models/kws); [sherpa-onnx GitHub](https://github.com/k2-fsa/sherpa-onnx)
- Model card zh-en 3M ghi rằng muốn mã hóa từ khóa mới thì cần tệp lexicon tiếng Anh (`en.phone`). Tức là từ khóa định nghĩa bằng chữ, không cần huấn luyện lại. — [HF openEuler/sherpa-kws](https://huggingface.co/openEuler/sherpa-kws)
- `vosk-browser` là bản WASM của Vosk, biên dịch để chạy trong WebWorker, demo dùng `vosk-model-small-en-us-0.15`. Vosk bản gốc có recognizer theo ngữ pháp JSON (`vosk_recognizer_new_grm`), nhưng chưa xác nhận bản browser có hỗ trợ. — [vosk-browser GitHub](https://github.com/ccoreilly/vosk-browser); [voskJs grammars](https://unpkg.com/@solyarisoftware/voskjs@1.2.8/examples/grammars.md)

**Độ chính xác trên giọng trẻ em**
- Fan, Balaji Shankar & Alwan (Interspeech 2024), WER zero-shot: **Whisper-tiny 20,6% (MyST, lớp 3–5, nói tự do) và 53,8% (OGI Kids, đọc)**; Whisper-large-v3 12,6% / 19,9%; Canary 9,5% / 18,2%. — [arXiv 2406.10507](https://arxiv.org/abs/2406.10507) [Đo, Mạnh]
- Yeung & Alwan (2018), WER theo tuổi: 26,9% (5 tuổi), 14,6% (6 tuổi), 10,5% (7 tuổi), 5,1% (8 tuổi trở lên). Trẻ càng nhỏ, sai càng nhiều. — trích lại trong [arXiv 2103.02899](https://ar5iv.labs.arxiv.org/html/2103.02899) [Đo]
- Shivakumar & Georgiou (2020, Computer Speech & Language): độ biến thiên giọng trẻ giảm dần từ 5 đến 12 tuổi và tới khoảng 15 tuổi mới bằng người lớn. Mô hình thích nghi với 91 giờ giọng trẻ 6–14 tuổi đạt WER 17,8%. — [arXiv 1805.03322](https://arxiv.org/pdf/1805.03322.pdf); [arXiv 2103.02899](https://ar5iv.labs.arxiv.org/html/2103.02899) [Đo]
- Whisper-Medium chưa tinh chỉnh: 12,9 (MyST) và 32,1 (CMU Kids). Tinh chỉnh xuống 8,91 (MyST). — [arXiv 2406.13431](https://arxiv.org/pdf/2406.13431) [Đo]
- Kid-Whisper: tinh chỉnh trên MyST hạ WER từ 13,93% xuống 9,11% (Small). — [arXiv 2309.07927](https://arxiv.org/abs/2309.07927v3) [Đo]
- **Trẻ không bản ngữ**: câu trả lời mở của học sinh K-12 học tiếng Anh có WER 33,0%. Thiếu dữ liệu công khai về giọng trẻ không bản ngữ (TLT-school là trẻ Ý 9–16 tuổi). — [Interspeech 2020 non-native children challenge](https://www.isca-archive.org/interspeech_2020/gretter20_interspeech.pdf) [Đo]
- Jain et al. (IEEE Access 2024): tinh chỉnh Whisper trên giọng trẻ bản ngữ và không bản ngữ (CMU Kids, MyST, PFSTAR, speechocean762) cải thiện WER tương đối 29–89%. — [DOAJ IEEE Access 2024](https://doaj.org/article/0511c1c47cad47ab8ad278b14388fd9e) [Đo]
- Michot et al. (2024): WER không cho biết lỗi của người học có được ASR giữ lại hay bị "sửa mất". Ý này quan trọng nếu định dùng ASR để nhận xét phát âm. — [arXiv 2406.03235](https://arxiv.org/html/2406.03235v1)

### Inferences
- Gộp các số trên lại: Whisper-tiny (cỡ duy nhất có thể chạy trên iPad cũ) với trẻ Việt 3–7 tuổi nói tiếng Anh nhiều khả năng sai **trên 50% số từ** (OGI 53,8% là trẻ bản ngữ đọc to; trẻ nhỏ hơn và có giọng địa phương sẽ tệ hơn). Không đủ để phán đúng/sai từng từ. Đây là suy luận, chưa có số đo trực tiếp.
- Tải về 40–105 MB cho ASR là trái quy tắc "không chặn giao diện, dung lượng có giới hạn" nếu tải bắt buộc. Nếu làm thì chỉ tải nền khi bố mẹ bật.
- App đã có onnxruntime-web cho Piper (`js/aivoice*.js`), nên Silero VAD (khoảng 0,6–2 MB) và KWS sherpa-onnx (WASM riêng) là thêm nhẹ nhất. VAD có thể dùng chung ORT có sẵn, còn sherpa-onnx thì mang theo runtime WASM riêng (khoảng 10 MB theo demo VAD).

### Gaps
- Không tìm thấy benchmark độ trễ/bộ nhớ của Whisper-tiny, Moonshine hay sherpa KWS trên iPad chip A12–A14 trong Safari. Phải tự đo trên máy thật.
- Không có dữ liệu WER cho trẻ Việt nói tiếng Anh.
- Chưa xác nhận kích thước chính xác của mô hình KWS 3,3M (dự đoán vài MB), của `vosk-model-small-en-us` (thường nói khoảng 40 MB, chưa kiểm), và vosk-browser có hỗ trợ grammar hay không.
- Chưa có tuyên bố chính thức của Apple/WebKit về việc `webkitSpeechRecognition` trên iPadOS chạy offline (on-device) trong PWA standalone.

## 2. Thiết kế "nhận dạng hẹp" khi ASR kém

### Takeaway
Nhận dạng càng hẹp càng bền. Chỉ cần biết "bé có nói gì không" (VAD) là đủ để tạo lượt đối đáp. Phát hiện 1 trong 2–4 từ dự kiến (KWS) làm được nhưng sẽ bỏ sót nhiều. Ghi âm rồi phát lại cho bé tự so (như Studio) thì không cần ASR chút nào.

### Cited Findings
- Silero VAD qua vad-web cho sự kiện "bắt đầu/kết thúc lời nói" theo từng khung 512 mẫu. Đó chính là tín hiệu để chuyển lượt. — [vad docs](https://docsearch.algolia.com/mcp/docs/repo/ricky0123/vad)
- KWS sherpa-onnx định nghĩa từ khóa bằng chữ (cần lexicon) và chạy trên WASM. Cần phát lại đoạn đệm trước mỗi lần khởi động luồng để không lỡ từ. — [HF sherpa-kws card](https://huggingface.co/openEuler/sherpa-kws)
- Gia sư đọc ASR cho lớp 1 (Hà Lan, 2023): ASR mới khớp với giám khảo người tốt hơn, nhưng độ chính xác **thay đổi theo loại bài và loại từ**. — [arXiv 2306.04190](https://arxiv.org/pdf/2306.04190) [Đo]
- Trong ASR cho trị liệu ngôn ngữ trẻ em đã gặp nhiều lỗi dương tính giả. — [Karhila et al. / tổng hợp tìm kiếm, core.ac.uk](https://core.ac.uk/download/224637517.pdf) (chi tiết chưa kiểm)

### Inferences
- **VAD + chuyển lượt theo thời gian**: cáo hỏi "Can you say *apple*?", sau đó có 3 khả năng. VAD thấy lời nói kéo dài ≥0,3 giây thì cáo đáp "Apple! Yum!". Im 4–5 giây thì cáo tự nói mẫu lại, vui vẻ, không chê. Bé chạm nút thì vẫn đi tiếp được. Không bao giờ có trạng thái "sai".
- **KWS (2–4 từ)**: chỉ dùng để **rẽ nhánh câu chuyện** (bé nói "cat" hay "dog" thì con vật đó xuất hiện). Không dùng để chấm. Khi không chắc thì coi như bé đã nói và để bé chọn bằng cách chạm. Như vậy lỗi bỏ sót (false negative) không bao giờ thành lời trách.
- **Ghi âm rồi phát lại**: "Fox nói → bé nói → nghe lại giọng bé ngay sau giọng Fox". Bé tự so sánh, không cần ASR, và tận dụng được đoạn ghi Studio có sẵn (có thể đổi giọng khi phát lại, xem `reports/Đổi giọng khi phát lại cho bé.md`).

### Gaps
- Chưa có nghiên cứu so sánh trực tiếp ba kiểu VAD / KWS / tự so sánh với trẻ mầm non học L2.

## 3. Bằng chứng về phản hồi phát âm tự động cho trẻ nhỏ

### Takeaway
Bằng chứng cho thấy app đọc to có lắng nghe (Read Along, Amira/Project LISTEN) giúp ích, nhưng **chưa nghiên cứu nào tách riêng phần "chấm điểm phát âm"**. Các app này đều dùng phản hồi khích lệ/gợi ý, không phạt. Chưa có số đo về việc ASR bác sai làm trẻ lo âu. Với WER trên trẻ nhỏ như mục 1, chấm điểm sẽ thường xuyên chê oan, nên không nên làm.

### Cited Findings
- Google Read Along/Bolo: pilot ở Unnao, Ấn Độ (2018–19) có 920 trẻ dùng app và 600 trẻ đối chứng, ASER đo, nhóm dùng app tiến bộ nhiều hơn. Theo Google: "64% tăng điểm, 39% đạt mức cao nhất". Trợ lý "Diya" lắng nghe, khen khi đúng và giúp khi bé vấp. Ứng dụng chạy offline. — [Read Along pilot findings (Google)](https://services.google.com/fh/files/misc/read_along_pilot_findings.pdf); [Google blog Bolo](https://blog.google/technology/ai/bolo-literacy) ([Tuyên bố] số liệu do nhà cung cấp đưa, mức [Vừa])
- Pilot Read Along ở Ghana (World Education, 2023, nữ sinh): nhóm dùng app vượt nhóm đối chứng 200–300% (tương đối) ở phần lớn hạng mục EGRA. — [World Education](https://worlded.org/?p=20708) ([Yếu] mẫu nhỏ, số tương đối)
- Đánh giá độc lập: Sattva Consulting có báo cáo tác động Read Along (chưa đọc được kết quả chính). — [Sattva IA report](https://www.sattva.co.in/wp-content/uploads/2020/09/Sattva_Google_Read-Along-IA-Report.pdf)
- Amira (hậu thân của Project LISTEN, CMU) nghe học sinh K-3 đọc to và đưa "micro-intervention". RCT với 178 học sinh lớp 1–4 có đọc yếu: ES +0,64 trên WRMT, nhưng đó là RCT của **Project LISTEN Reading Tutor**, bản tiền thân. Evidence for ESSA xếp mức "moderate" (2 nghiên cứu, 15.602 học sinh, ES trung bình +0,15). — [Amira Evidence Base 2022](https://oneida-nsn.gov/wp-content/uploads/2024/06/Amira-Learning-Evidence-Base_2022_FINAL.pdf); [Evidence for ESSA](https://evidenceforessa.org/?p=665) ([Vừa])
- Phân tích gộp về ASR trong luyện phát âm ESL/EFL: hiệu quả lớn với âm đoạn tính, nhỏ với ngôn điệu. Một số nghiên cứu cho thấy người học **bớt lo âu** khi luyện với máy (chủ yếu người lớn/thiếu niên). — [Cambridge ReCALL meta-analysis](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/A915444CF252B61D14961D2FE733822D/S0958344023000113a.pdf/the-effectiveness-of-automatic-speech-recognition-in-eslefl-pronunciation-a-meta-analysis.pdf) [Vừa]
- Phản hồi máy "đủ tốt" (không chính xác 100%) vẫn có ích, nhưng nghiên cứu làm trên người lớn học L2. — [LLT 2024 "good enough"](https://psi.engr.tamu.edu/wp-content/uploads/2024/07/llt-2024-good-enough.pdf)
- Karhila et al. (SLATE 2023): trẻ 6–12 tuổi chơi game tiếng Anh có tích hợp chấm điểm phát âm thì cải thiện khả năng **nghe phân biệt** âm. — [SLATE 2023](https://www.isca-archive.org/slate_2023/karhila23_slate.pdf) [Vừa]
- Trẻ 8–12 tuổi (n=117) thích bản game hơn bản không game. — [core.ac.uk](https://core.ac.uk/download/224637517.pdf)

### Inferences
- Các sản phẩm có bằng chứng đều nhắm trẻ ≥5–6 tuổi **đã đọc được**, dùng ASR chuyên cho trẻ trên máy chủ hoặc mô hình riêng, và phản hồi dưới dạng "giúp đỡ". Không có cái nào cho thấy chấm điểm từng âm có lợi với trẻ 3–6 tuổi.
- Quy tắc dự án (không phạt, không điểm) khớp với bằng chứng: lợi ích đến từ việc được nói và được đáp lại, không phải từ điểm số.

### Gaps
- Không tìm được nghiên cứu đo tỷ lệ bác sai của ASR ở trẻ nhỏ và tác động lên cảm xúc/động lực.
- Chưa tìm hiểu kiểu phản hồi của ELSA, Speechace (cho trẻ) và Microsoft Reading Progress/Reading Coach (hết lượt tìm kiếm).

## 4. Đáp lại có điều kiện (social contingency) và từ vựng L2

### Takeaway
Bằng chứng mạnh: trẻ học từ mới khi đối phương **phản hồi theo lượt** (live hoặc video call), không học được từ video quay sẵn. Nhân vật máy biết đặt câu hỏi và phản hồi (agent của Ying Xu) cho hiệu quả hiểu truyện ngang người lớn. Robot thì có ích nhưng kém giáo viên người.

### Cited Findings
- Roseberry, Hirsh-Pasek & Golinkoff (Child Development 2014, "Skype Me!"): 36 trẻ 24–30 tháng. Trẻ chỉ học động từ mới khi tương tác có điều kiện (trực tiếp hoặc video call), **không học được từ video quay sẵn không đáp lại**, và còn khái quát được sang người khác làm hành động đó. — [PMC3962808](https://pmc.ncbi.nlm.nih.gov/articles/PMC3962808) [Mạnh nhưng mẫu nhỏ; là L1, không phải L2]
- Xu et al. (Child Development 2022): 117 trẻ 3–6 tuổi, thiết kế 2×2 (đọc đối thoại hay không × agent hay người). Agent hỏi câu mở và phản hồi **tái hiện được lợi ích của đọc đối thoại với người**: trẻ nói liên quan đến truyện nhiều hơn, nói lạc đề ít hơn, hiểu truyện tốt hơn. Agent tác động qua việc tăng mức tham gia. — [OUP Child Development 93(2)](https://academic.oup.com/chidev/article/93/2/e149/8255019) [Mạnh, RCT]
- Xu et al. (2021, Computers & Education/CHI): agent hỗ trợ hiểu truyện ngang người lớn. Lời trẻ nói với agent rõ hơn, còn với người lớn thì dài và đa dạng từ vựng hơn. — [eScholarship](https://escholarship.org/content/qt7544r8x5/qt7544r8x5.pdf); [IBM listing](https://researcher.draco.res.ibm.com/publications/same-benefits-different-communication-patterns-comparing-childrens-reading-with-a-conversational-agent-vs-a-human-partner)
- Agent song ngữ Tây Ban Nha–Anh (IDC 2023, CHI 2024): khiến trẻ nói nhiều hơn và khuyến khích bố mẹ tham gia đọc cùng. — [par.nsf.gov](https://par.nsf.gov/servlets/purl/10526782) [Vừa]
- Kanero et al. (Child Development Perspectives 2018): robot xã hội có ích cho học ngôn ngữ (L1 và L2) nhưng **kém giáo viên người**. Trẻ thấy hấp dẫn, chưa rõ có bền lâu không. Chưa có đánh giá chặt chẽ. — [MPG PDF](https://pure.mpg.de/pubman/item/item_2558137_3/component/file_3012432/Kanero_etal_2018_Social%20robots%20for%20early%20language%20learning.pdf) [Vừa]
- Tổng quan về robot học ngôn ngữ (Review of Educational Research 2019): 33 nghiên cứu về từ vựng, đọc, nói, ngữ pháp. — [UvA DARE](https://dare.uva.nl/id/4c4ae7f2-b3f0-493f-8e3f-9e4b1f9a981d)

### Inferences
- Thứ đem lại hiệu quả là **tính theo lượt và đúng lúc**, không phải hiểu chính xác lời bé. Ngay cả agent của Xu cũng chỉ cần bé "nói gì đó có liên quan". Vì vậy chỉ cần VAD là đã tạo được phần cốt lõi: cáo chờ bé, nghe thấy bé thì đáp.
- Chọn ngẫu nhiên trong vài câu đáp ấm áp có thật (Piper TTS sinh ngay trên máy) sẽ tránh cảm giác "máy lặp lại".

### Gaps
- Agent của Xu dùng ASR đám mây (Google). Chưa có nghiên cứu so sánh agent "chỉ VAD" với agent hiểu nội dung.
- Bằng chứng về trẻ học L2 (không phải L1) qua agent còn ít.

## 5. Quyền riêng tư, an toàn trẻ em, micro trên iOS PWA

### Takeaway
Xử lý hoàn toàn trên máy và không lưu/gửi âm thanh là cách gọn nhất về pháp lý. COPPA 2025 coi voiceprint là dữ liệu sinh trắc, và chỉ miễn đồng ý cho âm thanh nếu xóa ngay sau khi phản hồi. Trên iOS PWA, quyền micro hay bị hỏi lại, và micro sẽ bị cắt nếu `audioSession.type` không phải `play-and-record`. Đúng là lỗi Studio đã gặp.

### Cited Findings
- COPPA sửa đổi (FTC, ban hành 01/2025, hạn tuân thủ 22/04/2026): ngoại lệ âm thanh chỉ áp dụng khi không thu dữ liệu cá nhân khác, chỉ dùng tệp để đáp yêu cầu của trẻ, rồi **xóa ngay**, và phải công bố cách dùng/xóa. Định nghĩa dữ liệu cá nhân thêm "định danh sinh trắc", trong đó có **voiceprint**. — [Hunton](https://www.hunton.com/privacy-and-cybersecurity-law-blog/ftc-publishes-final-coppa-rule-amendments); [Gibson Dunn PDF](https://gibsondunn.com/wp-content/uploads/2025/01/ftc-updates-to-coppa-rule-impose-new-compliance-obligations-for-online-services-that-collect-data-from-children.pdf); [BBB Programs](https://bbbprograms.org/media/insights/blog/coppa-amended)
- Bộ quy tắc AADC của ICO (UK): thiết bị có micro/camera là rủi ro đặc biệt. Chuẩn "mặc định riêng tư cao": định vị và hồ sơ hóa tắt mặc định. Không thấy quy định nói rõ micro phải tắt mặc định. — [ICO Standard 14 connected toys](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/childrens-information/childrens-code-guidance-and-resources/age-appropriate-design-a-code-of-practice-for-online-services/14-connected-toys-and-devices/)
- WebKit bug 215884 (từ 2020, vẫn mở năm 2024): ở chế độ standalone, iOS thu hồi quyền camera/micro khi hash đổi, và quyền **không được giữ qua phiên**. Maintainer hỏi (09/2024) có cần quyền bền cho web app trên màn hình chính không. — [WebKit 215884](https://bugs.webkit.org/show_bug.cgi?id=215884); [mailing list 2024-09](https://lists.webkit.org/pipermail/webkit-unassigned/2024-September/1183557.html)
- Bug 212040: luồng media dừng khi route chính đổi. Có báo cáo WKWebView bị hỏi lại sau khoảng 90 giây. Bug 319706 (iOS 26): mic hỏng vĩnh viễn sau khi media-services reset. — [WebKit 212040](https://bugs.webkit.org/show_bug.cgi?id=212040); [WebKit 319706](https://bugs.webkit.org/show_bug.cgi?id=319706); [Apple forum 788518](https://developer.apple.com/forums/thread/788518)
- Trong repo: `js/core.js:98` không đặt lại `'playback'` khi Studio đang giữ micro (bản 188). Báo cáo `reports/Studio micro và nút không chạy.md` trích chuẩn W3C Audio Session: "nếu type không phải play-and-record hoặc auto thì kết thúc track". `navigator.audioSession` chỉ có từ iOS 16.4. — tệp trong repo (đã đọc dòng grep)

### Inferences
- Tính năng nói nên tắt mặc định và để **bố mẹ bật** (giống "➕ Mở rộng"). Âm thanh chỉ nằm trong RAM của Worker, không ghi IndexedDB (trừ chế độ "nghe lại giọng bé" do bố mẹ bật, và chỉ lưu trên máy). Không trích voiceprint hay đặc trưng định danh. Telemetry GoatCounter chỉ ghi "đã dùng tính năng", không ghi gì về nội dung lời nói.
- Giữ một `MediaStream` duy nhất suốt phiên nói và không đổi hash/route khi đang nghe, để tránh bug 215884/212040. Mọi lần mở micro phải đặt `play-and-record` trước và trả về `playback` khi xong (dùng chung helper `Studio.sess`).
- Cần nút micro rõ ràng và hiển thị trạng thái "cáo đang nghe" (tai cáo dựng lên) để trẻ và bố mẹ biết khi nào micro đang bật.

### Gaps
- Chưa xác nhận iPadOS 18/26 đã giữ quyền micro bền cho PWA standalone hay chưa.
- Chưa kiểm luật Việt Nam (Nghị định 13/2023 về dữ liệu cá nhân, trẻ em) liên quan đến ghi âm (ngoài phạm vi tìm kiếm lần này).

## 6. Lộ trình đề xuất theo giai đoạn

### Takeaway
Giai đoạn 1 chỉ dùng VAD ("nói cùng cáo"): rẻ nhất, tận dụng onnxruntime có sẵn, và có bằng chứng mạnh nhất (contingency). Giai đoạn 2: ghi rồi phát lại để bé tự so. Giai đoạn 3 (tùy chọn, bố mẹ bật, tải nền): KWS 2–4 từ chỉ để rẽ nhánh truyện. **Không bao giờ**: chấm điểm, báo sai, hay gửi âm thanh lên máy chủ.

### Cited Findings
- Contingency là yếu tố tạo ra việc học. — [Roseberry 2014](https://pmc.ncbi.nlm.nih.gov/articles/PMC3962808); [Xu 2022](https://academic.oup.com/chidev/article/93/2/e149/8255019)
- Silero VAD chạy được trên onnxruntime-web trong trình duyệt và rất nhỏ. — [vad-web](https://npmjs.com/package/@ricky0123/vad-web); [silero-vad-onnx](https://huggingface.co/onemira/silero-vad-onnx)
- KWS tiếng Anh 3,3M tham số có trên WASM. — [sherpa-kws](https://huggingface.co/openEuler/sherpa-kws)
- Whisper-tiny với giọng trẻ đọc to có WER 53,8%. — [Fan et al. 2024](https://arxiv.org/abs/2406.10507)

### Inferences
- **G1 – "Say it with Fox" (chỉ VAD)**: Silero v5 chạy trong AudioWorklet/Worker. Cáo nói mẫu bằng Piper, tai dựng lên, chờ tối đa khoảng 5 giây. Nghe thấy lời thì cáo đáp ngẫu nhiên một câu ấm áp ("Great talking! Apple!"), không thì cáo nói lại mẫu. Luôn có đường chạm để đi tiếp. Không đếm, không điểm. Kiểm thử bằng cách giả lập sự kiện VAD trong test tích hợp.
- **G2 – "Echo"**: ghi lời bé (RAM, tối đa khoảng 3 giây) rồi phát lại ngay sau giọng mẫu, có thể đổi giọng vui. Không lưu lại, trừ khi bố mẹ bật.
- **G3 – Rẽ nhánh bằng giọng (KWS)**: chọn 1 trong 2–4 từ ("Red or blue?"). Không nhận ra thì cáo nói "Hmm, you choose!" và hiện hình để bé chạm. Mô hình tải nền, có giới hạn dung lượng, bố mẹ bật. Phải đo trên iPad A12 trước khi làm.
- **Hoãn hoặc không làm**: Whisper/Moonshine toàn văn (nặng và không chính xác với trẻ nhỏ). `webkitSpeechRecognition` (gửi lên Apple, không offline). Chấm phát âm hoặc "Try again!" khi ASR không khớp.
- Đo trước khi chốt G3: độ trễ từ lúc bé dừng nói tới lúc cáo đáp (mục tiêu dưới khoảng 1 giây), RAM đỉnh khi Piper và VAD/KWS cùng chạy, và tỷ lệ phát hiện thử với giọng các bé trong nhà.

### Gaps
- Chưa có số đo thực tế nào trên iPad của gia đình. Các mốc dung lượng/độ trễ ở trên là giả định thiết kế, không phải số đo.
