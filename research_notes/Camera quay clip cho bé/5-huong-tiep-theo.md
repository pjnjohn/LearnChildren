# Studio camera quay clip cho bé: các hướng tiếp theo (khảo sát tháng 12/2026)

Phạm vi: tính năng chạy trong trình duyệt (iPad Safari), xử lý trên máy, không tải dữ liệu lên. Studio hiện đã có: AR trên mặt (MediaPipe Face Landmarker), thay phông (Selfie Segmenter), phép tay (Gesture Recognizer), bạn nhảy 3D GLB, tranh biết nhảy, nhạc nhảy tự sinh, thư viện clip cho từng bé.

## 1. Mặt bé điều khiển nhân vật 3D (kiểu Animoji)

### Takeaway
Làm được ngay với bộ công cụ đang có: Face Landmarker trả sẵn 52 hệ số blendshape đặt tên theo ARKit và một ma trận xoay đầu 4×4. Chỉ cần chép các hệ số này vào `morphTargetInfluences` của một GLB/VRM có morph target cùng tên. Ready Player Me đã đóng cửa và Kalidokit đã ngừng phát triển, nên tự làm phần nối là hướng đúng. Nhân vật nên tự làm hoặc lấy gói CC0 đã kiểm tra giấy phép.

### Cited Findings
- Face Landmarker có tùy chọn `outputFaceBlendshapes`, trả "52 face blendshape scores for driving 3D facial expressions", và `outputFacialTransformationMatrixes`, trả ma trận 4×4 từ tọa độ mặt chuẩn sang mặt đang thấy. Cả hai đều tắt mặc định. Gói mô hình gồm BlazeFace 128×128, mô hình 478 điểm mốc 256×256 và mô hình blendshape (đầu vào 1×146×2), dùng float16. Tài liệu không ghi dung lượng hay độ trễ — [MediaPipe Face Landmarker](https://developers.google.com/edge/mediapipe/solutions/vision/face_landmarker)
- Tên blendshape của MediaPipe theo kiểu ARKit (browDownLeft, browInnerUp...). Bộ 52 blendshape đã thành chuẩn thực tế trong Unreal/Unity — [arXiv 2601.08234](https://arxiv.org/html/2601.08234v1); [Blendshapes GHUM](https://ar5iv.labs.arxiv.org/html/2309.05782)
- Trong three.js: tra `morphTargetDictionary` theo tên (ví dụ mouthSmileLeft), rồi ghi giá trị vào `morphTargetInfluences` — [three.js forum](https://discourse.threejs.org/t/driving-a-smile-with-one-slider-on-a-free-rigged-glb/98395)
- Ready Player Me tắt trình tạo avatar, PlayerZero và API cho nhà phát triển vào ngày 31/1/2026, sau khi Netflix mua lại (12/2025) — [TechCrunch](https://techcrunch.com/2025/12/19/netflix-acquires-gaming-avatar-maker-ready-player-me/); [Frame VR](https://learn.framevr.io/blog/rpm-closure). Các nguồn mâu thuẫn về việc file GLB đã xuất có dùng tiếp được không: [Avatar SDK](https://avatarsdk.com/blog/2026/08/31/avatar-platforms-2026-whos-alive-whos-gone/) nói vẫn dùng được, [Genies](https://genies.com/blog/ready-player-me-shutdown) nói không xuất ra nơi khác được. Cả hai đều là blog của bên bán.
- README của Kalidokit ghi dự án "officially deprecated", phần giải pháp sẽ đưa vào MediaPipe. Kalidokit chỉ là bộ giải (từ điểm mốc ra góc xoay và blendshape cho VRM/Live2D), không phải bộ theo dõi — [Kalidokit README](https://cdn.jsdelivr.net/gh/yeemachine/kalidokit@main/README.md)
- three-vrm (pixiv, giấy phép MIT) nạp VRM trong three.js. Bản v3 hỗ trợ WebGPU qua `MToonNodeMaterial`, cần three.js r174 trở lên — [pixiv/three-vrm](https://github.com/pixiv/three-vrm)
- Nguồn avatar CC0: gói mẫu VRoid alpha trên OpenGameArt ghi CC0, nhưng có người báo metadata trong vài file trỏ sang giấy phép pixiv. VRoid nói các mô hình gốc của pixiv không phải CC0 — [OpenGameArt](https://opengameart.org/content/vroid-studio-cc0-models); [VRoid guidelines](https://vroid.com/en/studio/guidelines). Thêm gói CC0 trên itch.io và danh sách opensourceavatars — [karindou itch.io](https://karindou.itch.io/vroid); [toxsam/open-source-avatars](https://github.com/toxsam/open-source-avatars)

### Inferences
- Chi phí thêm gần như bằng không: Studio đã chạy Face Landmarker, chỉ cần bật thêm cờ blendshape và ma trận. Phần nặng là một nhân vật GLB có 52 morph target, nên chọn nhân vật thú hoạt hình kiểu chibi, ít đa giác. Cũng có thể chỉ cần một bộ con (mắt, miệng, lông mày khoảng 10–15 shape) cho nhân vật tự vẽ bằng code.
- Giá trị học tập: thẻ "đoán cảm xúc" (bé làm mặt vui/buồn/ngạc nhiên, nhân vật làm theo, có tên cảm xúc vi+en). Gắn được với kỹ năng nhận biết cảm xúc ở mầm non. Có thể dùng làm "người dẫn chương trình" cho các clip kịch bản ở mục 3, giúp bé ngại lộ mặt vẫn quay được.
- Không nên phụ thuộc dịch vụ avatar bên ngoài: RPM cho thấy rủi ro, lại trái nguyên tắc offline.

### Gaps
- Chưa tìm được số liệu fps của Face Landmarker kèm blendshape trên iPad cụ thể. Cần đo trên máy thật bằng bộ đo tốc độ có sẵn trong app.
- Chưa tìm được bộ avatar CC0 kiểu thú cho trẻ em có sẵn đủ 52 shape ARKit.

## 2. Tính năng theo tư thế (Pose): nhảy theo, bắt chước động tác, nhảy-đứng-im, vận động

### Takeaway
MediaPipe Pose Landmarker (33 điểm, chạy web, có bản lite/full/heavy) đủ để làm "bắt chước động tác", "nhảy rồi đứng im" và điểm nhảy kiểu ngôi sao không xếp hạng. Bằng chứng cho thấy trò vận động làm trẻ hoạt động nhiều hơn và tập trung hơn ngay sau đó. Không có bằng chứng chúng hơn vận động thường về nhận thức, nên nên coi đây là "giờ vận động", không quảng cáo là "luyện trí não".

### Cited Findings
- Pose Landmarker có 33 điểm mốc 3D (tọa độ ảnh và tọa độ thế giới tính bằng mét), có ba gói lite/full/heavy (float16, đầu vào 256×256). Web dùng `@mediapipe/tasks-vision` với chế độ VIDEO, và có thể trả mặt nạ người qua `outputSegmentationMasks`. Tài liệu không ghi dung lượng hay độ trễ — [MediaPipe Pose Landmarker](https://developers.google.com/edge/mediapipe/solutions/vision/pose_landmarker)
- Phân tích gộp 8 RCT (435 trẻ và thiếu niên): exergame thương mại (có Dance Dance Revolution) không hơn vận động thường về chức năng điều hành — [JMIR Serious Games 2023](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10623224/)
- Tổng quan phạm vi 2025: exergame giúp kỹ năng vận động và nhận thức, dùng được như phần bổ sung cho giờ thể dục, nhưng bằng chứng trong trường học còn ít — [PMC12443355](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12443355/)
- Exergame làm tăng hoạt động thể chất, tiêu hao năng lượng và nhịp tim. Một số nghiên cứu nói chưa đủ để đạt lợi ích sức khỏe đáng kể — [Nature Sci Rep 2024](https://www.nature.com/articles/s41598-024-57357-8.pdf)
- AAP: sau giờ nghỉ vận động, trẻ thường tập trung làm bài lâu hơn, nhưng không thấy tác động lên chú ý, trí nhớ làm việc hay thành tích. Riêng GoNoodle dễ đưa vào lớp nhất, nhưng không làm tăng hoạt động thể chất — [AAP Q&A](https://www.aap.org/en/patient-care/media-and-children/center-of-excellence-on-social-media-and-youth-mental-health/qa-portal/qa-portal-library/qa-portal-library-questions/brain-breaks-in-the-classroom/)
- Nghiên cứu thí điểm có đối chứng với học sinh lớp 2: nhóm nghỉ vận động có thời gian lơ là ít hơn hẳn nhóm đối chứng và nhóm nghỉ không vận động — [Sagamore PE](https://js.sagamorepub.com/index.php/pe/article/download/11187/8549/45384)

### Inferences
- Bố cục đề xuất (theo quy tắc không phạt): (a) "Bắt chước bạn nhảy": bạn 3D làm một tư thế, bé làm theo, so góc khuỷu/vai/gối, khớp thì bắn sao, không có điểm trừ. (b) "Nhảy rồi đứng im": nhạc tắt thì đo độ đứng yên của các điểm mốc, có luyện kiểm soát bản thân. (c) Động tác gắn bài học: tạo hình chữ cái/số bằng thân (chữ Y, T, số 1), tư thế con vật kèm tên vi+en.
- Chi phí: thêm một mô hình nữa trong Worker. Nên dùng bản lite, chạy cách khung như phép tay, và không chạy cùng lúc với tay/phông nền để giữ nguyên tắc không chặn giao diện. Pose cần thấy cả người nên phải lùi xa iPad; nên có thẻ hướng dẫn "lùi lại để thấy cả người".
- Hợp với ghi chú "trẻ ở nhà thích video, clip TikTok": nhảy theo trend là động lực chính, còn phần học là chữ, số và từ tiếng Anh lồng vào động tác.

### Gaps
- Chưa có số đo dung lượng, fps của pose lite trên iPad. Chưa có nghiên cứu gộp riêng cho game nhảy với trẻ 3–6 tuổi.

## 3. Clip theo kịch bản/khuôn mẫu, nhắc lời, nói tiếng Anh, đổi giọng, phụ đề

### Takeaway
Clip có khuôn kể chuyện (mở đầu, diễn biến, kết thúc) và kể lại chuyện có bằng chứng học tập khá nhất trong nhóm này: kể chuyện số giúp kỹ năng đọc viết và ngôn ngữ kể chuyện, dù các nghiên cứu còn nhỏ. Rào cản kỹ thuật là nhận dạng giọng nói: Web Speech API trên Safari dùng máy chủ Apple và có bằng chứng không chạy khi mất mạng, trái nguyên tắc riêng tư/offline. Muốn chấm phát âm offline phải tự nạp mô hình (Whisper tiny khoảng 75–200 MB), khá nặng.

### Cited Findings
- Can thiệp kể chuyện số 3 tuần ở mầm non: kỹ năng đọc viết tăng đáng kể so với nhóm đối chứng. Tác giả nói cần lặp lại với nhóm lớn hơn — [Springer IJEC 2018](https://link.springer.com/article/10.1007/s13158-018-0230-z)
- Trẻ 3–5 tuổi kể lại dài hơn và dùng câu phức tạp hơn sau khi xem truyện hoạt hình so với tranh tĩnh — [Diehm et al., PMC9292601](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9292601/)
- Kể chuyện số giàu tưởng tượng giúp kỹ năng nói tiếng Anh (học sinh lớp 4 ở Thụy Sĩ, mẫu nhỏ 19 em) — [Lustenberger 2023, JCCALL](https://doi.org/10.1515/jccall-2023-0004)
- Truyện đa phương tiện giúp trẻ 5 tuổi học ngôn ngữ thứ hai hiểu truyện và tiến bộ ngôn ngữ — [Leiden dissertation](https://scholarlypublications.universiteitleiden.nl/access/item%3A2959863/view)
- Web Speech: mặc định nhận dạng qua máy chủ nên không chạy offline. Đặc tả có chế độ on-device cần tải gói ngôn ngữ — [MDN](https://developer.mozilla.org/docs/Web/API/Web_Speech_API/Using_the_Web_Speech_API). Safari dùng `webkitSpeechRecognition` và gửi âm thanh tới dịch vụ Apple. Thử trên macOS 26: tắt WiFi thì không nhận dạng được, và Safari vẫn dùng mô hình cũ chứ chưa dùng SpeechAnalyzer — [Addpipe](https://blog.addpipe.com/apple-speechanalyzer-api/). Một nguồn khác nói chạy offline được nếu có gói ngôn ngữ, mâu thuẫn với kết quả thử trên — [TestMu](https://www.testmuai.com/learning-hub/speech-recognition-api-browser-support/)
- Chrome/Edge đã có nhận dạng on-device — [Chromium Intent to Ship](https://groups.google.com/a/chromium.org/g/blink-dev/c/VNOok2dbmHM); [Edge docs](https://learn.microsoft.com/en-us/microsoft-edge/web-platform/speech-recognition-api)
- Whisper tiny trong trình duyệt qua Transformers.js: khoảng 75 MB bản lượng tử hóa ([alphasignal](https://alphasignal.ai/model/openai-s-whisper-tiny-now-runs-speech-recognition-directly-in-your-browser)), khoảng 120 MB bản lai, nhanh 10–15 lần thời gian thực trên WebGPU ([offlinetts](https://offlinetts.com/blog/browser-speech-recognition-whisper-comparison/)). Có bản liệt kê tiny.en 196 MB ([HF](https://huggingface.co/opensubs-app/browser-models)). Bật WebGPU bằng `device: "webgpu"` — [Transformers.js](https://huggingface.co/docs/transformers.js/en/guides/webgpu)
- Mẫu sản phẩm: Zigazoo (thử thách video ngắn cho trẻ, quảng cáo "KidSAFE COPPA Certified", kiểm duyệt 100% bởi người) — [App Store](https://apps.apple.com/us/app/zigazoo/id1506092240). Seesaw có khuôn hoạt động kiểu Portfolio: trả lời bằng video, quay màn hình, phản tư bằng giọng nói; phụ huynh chỉ thấy bài của con mình — [Seesaw help](https://help.seesaw.me/hc/de/articles/17964278341005); [Common Sense Education](https://www.commonsense.org/education/articles/teachers-essential-guide-to-seesaw)

### Inferences
- Phần không cần nhận dạng giọng làm được ngay và nhẹ. (a) Khuôn kịch bản 3 cảnh có thẻ tranh nhắc (mầm non không cần chữ): "Phóng viên nhí", "Nhà khoa học giải thích", "Kể lại truyện vừa nghe" (nối với Giờ đi ngủ). (b) Đổi giọng bằng Web Audio khi phát lại: playbackRate cho giọng chuột hoặc giọng gấu, BiquadFilter cho giọng robot. (c) Phụ đề karaoke từ kịch bản có sẵn (biết trước lời nên không cần nhận dạng).
- Chấm phát âm: không nên dựa vào Web Speech trên Safari (cần mạng, gửi âm thanh lên Apple). Có hai hướng. Nhẹ: bé nghe mẫu, ghi âm, rồi nghe lại để tự so (không chấm). Nặng: Whisper tiny tải nền có giới hạn dung lượng, chỉ để kiểm "có nói đúng từ không" với danh sách từ ngắn, không chấm điểm phát âm chi tiết.

### Gaps
- Chưa thấy tài liệu Apple xác nhận Safari 26 có Web Speech on-device. Cần thử trên iPad thật (bật chế độ máy bay).
- Chưa có số đo Whisper tiny trên iPad Safari WebGPU, và độ chính xác với giọng trẻ em Việt nói tiếng Anh.

## 4. Dựng nhiều cảnh, hoạt hình tĩnh vật (stop-motion), múa rối phông xanh

### Takeaway
Ghép cảnh và stop-motion làm được bằng canvas cùng MediaRecorder (Safari hỗ trợ MP4/H.264), nhưng đường ghi canvas captureStream trên Safari từng có lỗi ra video trắng. Nên làm stop-motion dạng chuỗi ảnh tĩnh phát lại trong app, chỉ xuất video khi cần. Bằng chứng giáo dục cho stop-motion chủ yếu là nghiên cứu định tính: tăng hứng thú, sáng tạo, kể chuyện nhóm.

### Cited Findings
- Safari bật MediaRecorder từ iOS 14.3 — [WebKit blog](https://webkit.org/blog/11353/mediarecorder-api/). Theo một nguồn bên thứ ba, Safari ghi `video/mp4` (H.264/AAC) từ iOS 14.5, và từ Safari 18.4 có fragmented MP4 và WebM — [TestMu](https://www.testmuai.com/web-technologies/mediarecorder/)
- Lỗi WebKit 229611: ghi canvas captureStream ra video trắng (Safari 15) — [WebKit Bugzilla 229611](https://bugs.webkit.org/show_bug.cgi?id=229611). Lỗi 290002: MP4 phát lại hỏng trên iOS 18.4 beta — [WebKit Bugzilla 290002](https://bugs.webkit.org/show_bug.cgi?id=290002). Không rõ đã sửa chưa.
- Đại học Stavanger: trẻ 4–5 tuổi cùng giáo viên làm sách điện tử và phim hoạt hình. Việc dùng công nghệ sáng tạo ở mầm non còn ít — [UiS](https://www.uis.no/en/research/young-children-creating-animated-movies)
- Nghiên cứu một trường mẫu giáo ở Indonesia: stop-motion tăng tập trung, tưởng tượng và hứng thú (định tính, một trường) — [Pendas](https://journal.unpas.ac.id/index.php/pendas/article/download/36624/18928)
- Giáo viên làm được 24 truyện điện tử stop-motion cho trẻ mầm non — [ERIC EJ1341322](https://files.eric.ed.gov/fulltext/EJ1341322.pdf)

### Inferences
- Studio hiện đã quay clip thành công, nên đường ghi đang dùng đã chạy được trên iPad. Ghép nhiều cảnh nên lưu từng cảnh riêng rồi phát nối tiếp (playlist), không mã hóa lại, để giữ nguyên tắc không chặn giao diện.
- Stop-motion hợp với tranh bé vẽ và đồ chơi: chụp từng khung, có "hồn ma" khung trước (onion skin), phát 6–8 khung/giây. Múa rối phông xanh tận dụng Selfie Segmenter đã có: bé cầm rối hoặc tranh trước phông nền tự chọn.
- Giá trị học tập: trình tự (trước, sau), kể chuyện, kiên nhẫn. Hợp với trẻ 6–12 tuổi hơn mầm non.

### Gaps
- Không tìm được RCT về kết quả học tập của stop-motion với trẻ nhỏ.

## 5. Gắn với việc học: clip làm bằng chứng, hồ sơ cho phụ huynh, luyện phát âm

### Takeaway
Mô hình Seesaw (portfolio gồm video trả lời, giọng phản tư, phụ huynh xem bài của con) và Zigazoo (thử thách video theo chủ đề) cho thấy "clip là bằng chứng học tập" là mô hình đã có người dùng thật. App làm được hoàn toàn trên máy: thử thách gắn với bài vừa học ("nói 3 từ tiếng Anh vừa học", "khoe sản phẩm thủ công"), lưu vào thư viện clip của bé, có trang cho bố mẹ.

### Cited Findings
- Seesaw có các khuôn Portfolio (video response, voice/text reflection), phụ huynh chỉ thấy bài con mình, và portfolio dùng trong buổi họp phụ huynh — [Seesaw help](https://help.seesaw.me/hc/de/articles/17964278341005); [Seesaw brochure](https://issuu.com/seesawlearning/docs/brch_seesaw_i_i_overview); [SFUSD](https://sfusd.edu/es/node/13494)
- Zigazoo: thử thách video ngắn cho trẻ, kiểm duyệt người, tự nhận COPPA — [App Store](https://apps.apple.com/us/app/zigazoo/id1506092240)
- Kể chuyện số giúp kỹ năng đọc viết và kể chuyện (xem mục 3) — [Springer 2018](https://link.springer.com/article/10.1007/s13158-018-0230-z)

### Inferences
- Thẻ "Thử thách hôm nay" sinh tự động từ bài bé vừa học (lấy từ tiến độ học trong app), quay xong thì gắn nhãn bài học vào clip. Trang phụ huynh lọc clip theo môn. Không chia sẻ, không tải lên, giữ nguyên tắc riêng tư; bố mẹ tự lưu về máy nếu muốn.
- Theo nguyên tắc không phạt: không chấm đúng/sai trên clip, chỉ "Bé đã kể/nói xong" kèm hiệu ứng nhẹ.

### Gaps
- Không có nghiên cứu riêng về "video làm bằng chứng học tập" ở trẻ 3–6 tuổi. Bằng chứng chủ yếu là mô hình sản phẩm.

## 6. AI sinh ảnh/hoạt hình hóa trên máy (WebGPU trên iOS Safari 26)

### Takeaway
WebGPU đã bật mặc định trên Safari 26 (iOS/iPadOS 26), nên về lý thuyết chạy được mô hình biến ảnh thành tranh hoạt hình qua ONNX Runtime Web hoặc TF.js. Tuy nhiên đã có báo lỗi WebGPU trên iOS 26 nặng tới mức không dùng được (đến Safari 26.2), máy iOS cũ hơn không có WebGPU, và mô hình thường nặng hàng chục đến hàng trăm MB. Nên xếp đây là hướng thử nghiệm sau cùng, luôn có phương án dự phòng WebGL/bộ lọc shader.

### Cited Findings
- WebKit: WebGPU có trong Safari 26 cho macOS, iOS, iPadOS, visionOS. Trang trạng thái gpuweb ghi iOS 26 bật mặc định — [gpuweb Implementation Status](https://github.com/gpuweb/gpuweb/wiki/Implementation-Status); [web.dev](https://web.dev/blog/webgpu-supported-major-browsers). `navigator.gpu` cần iOS 26 trở lên — [WebKit Bug 299237](https://bugs.webkit.org/show_bug.cgi?id=299237)
- Báo lỗi từ nhà làm engine game: WebGPU không dùng được trên iOS 26.0.1, vẫn còn ở Safari 26.2, nên họ định tắt WebGPU trên iOS và quay về WebGL — [WebKit Bug 301627](https://bugs.webkit.org/show_bug.cgi?id=301627) (chưa rõ đã sửa chưa)
- ONNX Runtime Web có WebGPU execution provider chính thức từ bản 1.17 — [Microsoft Open Source blog](https://opensource.microsoft.com/blog/2024/02/29/onnx-runtime-web-unleashes-generative-ai-in-the-browser-using-webgpu/)
- AnimeGAN.js chạy trong trình duyệt bằng TensorFlow.js (WebGL) — [animegan.js](https://github.com/mrchens/animegan.js). Có bản cartoonizer bằng TF.js — [cartoonizer-with-tfjs](https://github.com/pratapvardhan/cartoonizer-with-tfjs). Backend WebGPU của ONNX Runtime thiếu một số phép toán (như GridSample) — [DEV](https://dev.to/nerdhead_01/running-a-200m-parameter-inpainting-model-entirely-in-the-browser-3bg6)

### Inferences
- Cách rẻ, chắc chắn chạy: bộ lọc "tranh vẽ" bằng shader (viền, giảm màu, kiểu màu nước) trên khung camera, không cần mô hình, chạy WebGL. Phần lớn hiệu ứng "hoạt hình hóa" trẻ thấy là đủ.
- Mô hình học máy kiểu AnimeGAN chỉ nên áp cho ảnh chụp tĩnh hoặc khung bìa clip, chạy trong Worker, tải nền có giới hạn dung lượng, không áp lên video trực tiếp.
- Trẻ em và AI sinh ảnh: ảnh mặt bé biến thành nhân vật là dữ liệu nhạy cảm. Xử lý trên máy là điều kiện bắt buộc, khớp với nguyên tắc dự án.

### Gaps
- Chưa có số đo tốc độ hay dung lượng cụ thể của mô hình cartoonify trên iPad Safari 26. Chưa xác nhận lỗi WebKit 301627 đã sửa ở iPadOS 26.x mới nhất.
