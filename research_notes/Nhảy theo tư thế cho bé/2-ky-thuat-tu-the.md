# Kỹ thuật bắt tư thế và so khớp điệu nhảy cho bé (trình duyệt, iPad Safari và Chrome)

Phạm vi: chạy hoàn toàn trên máy, trong PWA hiện có (MediaPipe tasks-vision 1.4.0 trong module Worker, delegate CPU, three.js r170, MediaRecorder). Ghi chú cập nhật tới 17/12/2026. Mỗi ý đều kèm nguồn. Phần "Suy luận" là nhận định của người nghiên cứu, chưa có nguồn trực tiếp.

## 1. Chọn mô hình: MediaPipe Pose Landmarker và các lựa chọn khác

### Takeaway
Nên dùng Pose Landmarker **lite** (5,8 MB, 33 điểm và world landmarks), nạp vào chính Worker đang có và **chỉ bật khi vào chế độ nhảy**. Nó cùng runtime với Face và Gesture, nên không phải nạp thêm TF.js hay ONNX. MoveNet Lightning (17 điểm, đầu vào 192 px) là phương án dự phòng nhẹ hơn, nhưng phải kéo thêm TF.js vào. YOLO-pose trên web chưa có số đo đáng tin.

### Cited Findings
- Có ba biến thể lite, full và heavy. Cả ba dùng bộ dò người 224×224×3 và bộ landmark 256×256×3, kiểu float16 — [MediaPipe Pose Landmarker guide](https://developers.google.com/edge/mediapipe/solutions/vision/pose_landmarker)
- Kích thước tệp .task chính thức, đo bằng HTTP HEAD trên storage của Google (bản `latest`, cập nhật lần cuối 27–28/4/2023): lite **5.777.746 byte (≈5,8 MB)**, full **9.398.198 byte (≈9,4 MB)**, heavy **30.664.242 byte (≈30,7 MB)** — [lite](https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/latest/pose_landmarker_lite.task), [full](https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_full/float16/latest/pose_landmarker_full.task), [heavy](https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_heavy/float16/latest/pose_landmarker_heavy.task). Bản sao trên Hugging Face ghi cùng con số: [lite 5,78 MB](https://huggingface.co/AndorML/Public/blob/a6ba17720dfb88f514fcab0f8161a4c655fbccd3/pose_landmarker_lite.task), [heavy 30,7 MB](https://huggingface.co/spaces/learnmlf/FollowYourEmoji/blob/0fb37f37f9ebb8bc2c94bffbaad9b03071b54b62/media_pipe/mp_models/pose_landmarker_heavy.task)
- Mô hình trả 33 điểm, chỉ số 0–32: 0 mũi; 11/12 vai trái/phải; 13/14 khuỷu; 15/16 cổ tay; 17–22 ngón tay; 23/24 hông; 25/26 gối; 27/28 cổ chân; 29/30 gót; 31/32 mũi bàn chân — [MediaPipe guide](https://developers.google.com/edge/mediapipe/solutions/vision/pose_landmarker)
- `landmarks` có x, y chuẩn hoá theo khung ảnh trong [0,1]; z là độ sâu tính từ trung điểm hông. `worldLandmarks` là toạ độ 3D tính bằng mét, gốc ở trung điểm hông. Mỗi điểm đều có `visibility` và `presence` trong [0,1] — [MediaPipe guide](https://developers.google.com/edge/mediapipe/solutions/vision/pose_landmarker)
- Các tuỳ chọn cấu hình: `runningMode` (trên Web chỉ có IMAGE và VIDEO), `numPoses` (mặc định 1), `minPoseDetectionConfidence`, `minPosePresenceConfidence`, `minTrackingConfidence` (đều mặc định 0,5), `outputSegmentationMasks` (mặc định false) — [MediaPipe guide](https://developers.google.com/edge/mediapipe/solutions/vision/pose_landmarker)
- Đi từ lite lên heavy thì chính xác hơn nhưng chậm hơn. Số FPS của BlazePose GHUM (lite/full/heavy): **iPhone 11, runtime MediaPipe: 9/6/N/A; runtime TF.js: 43/32/22**. Pixel 5, MediaPipe: 25/21/8. MacBook Pro 2019, MediaPipe: 75/67/34. Bài viết ghi runtime TF.js nhanh hơn trên iPhone/iPad và nhẹ hơn khoảng 1 MB. (Số đo năm 2021, runtime MediaPipe cũ dạng "solutions", không phải tasks-vision.) — [TensorFlow Blog: BlazePose GHUM + TF.js](https://blog.tensorflow.org/2021/08/3d-pose-detection-with-mediapipe-blazepose-ghum-tfjs.html)
- Số liệu công bằng trong model card BlazePose GHUM (nguồn thứ cấp trích lại). Chênh lệch theo giới: heavy 1,1%, full 2,2%, lite 3,1%. Chênh lệch theo màu da: heavy 5,7%, full 7,0%, lite 7,3%. Không có đánh giá theo độ tuổi — [ml5 BodyPose model card](https://deploy-preview-58--ml5-next-gen.netlify.app/model-card/bodypose); xem thêm [ML Kit pose model card (PDF)](https://developers.google.cn/static/ml-kit/images/vision/pose-detection/pose_model_card.pdf?authuser=9)
- MoveNet: Lightning nhận đầu vào 192×192, Thunder 256×256, cả hai trả 17 điểm theo chuẩn COCO. Mô hình được huấn luyện thêm trên bộ "Active" (video yoga, thể dục, **nhảy** trên YouTube), cho kết quả tốt hơn hẳn so với chỉ dùng COCO. Mô hình có sẵn bộ lọc thời gian chống rung và tự cắt khung theo khung hình trước. FPS (Lightning/Thunder) trên WebGL: **iPhone 12 51/43**, Pixel 5 34/12, MacBook Pro 2019 104/77. WASM không có số đo cho iPhone — [TensorFlow Blog: MoveNet](https://blog.tensorflow.org/2021/05/next-generation-pose-detection-with-movenet-and-tensorflowjs.html)
- Thunder FP16 nặng 12,6 MB, độ trễ 155 ms trên CPU Pixel 5 (bản TFLite) — [TensorFlow Lite pose estimation](https://www.tensorflow.org/lite/examples/pose_estimation/overview)
- YOLO-pose trên web: có mô hình ONNX sẵn ([Xenova/yolov8n-pose](https://huggingface.co/Xenova/yolov8n-pose)) và dự án chạy được cả WebGPU lẫn WASM ([yolo-pose-estimation-onnxruntime-web](https://awesome.ecosyste.ms/projects/github.com%2Fnomi30701%2Fyolo-pose-estimation-onnxruntime-web)). Chưa tìm thấy benchmark FPS có kiểm soát trên iPad hay iPhone.
- iOS Safari và GPU: một lỗi GitHub ghi ImageSegmenter dùng delegate GPU trên iOS Safari cho ra nhãn bị xáo trộn, còn CPU thì đúng — [mediapipe#6142](https://github.com/google-ai-edge/mediapipe/issues/6142). Một bài blog (chỉ là giai thoại, áp dụng cho app iOS native, không phải Safari) cho biết GPU nhanh hơn 20–30% mỗi khung nhưng iPhone 12 nóng máy sau vài phút, tụt từ 30 xuống 18 fps, nên khuyên dùng CPU — [DEV: MediaPipe on iOS](https://dev.to/diyoraharshit52/mediapipe-on-ios-what-the-docs-leave-out-22bl). Một báo cáo khác cho thấy pose chạy CPU và GPU cùng FPS (bản Python) — [mediapipe#6041](https://github.com/google-ai-edge/mediapipe/issues/6041)
- WebGPU được bật trong Safari 26 trên iPadOS 26 (phát hành 15/9/2025) — [Apple Safari 26 release notes](https://developer.apple.com/documentation/safari-release-notes/safari-26-release-notes.md), [web.dev](https://web.dev/blog/webgpu-supported-major-browsers)

### Inferences
- Nên dùng lite cho mọi máy, kể cả iPad đời mới. Mục tiêu chỉ là phản hồi nhẹ nhàng, không chấm điểm, nên độ chính xác của heavy không đáng 30 MB tải về. Ngay cả trên iPhone 11, runtime MediaPipe cũ cũng chỉ đạt 6–9 fps với full/lite. Vì vậy trên A10/A12 có thể chỉ được khoảng 5–12 lần suy luận mỗi giây với CPU WASM. Cần tự đo trên máy thật, xem gap ở mục 5.
- Giữ delegate **CPU** như hiện tại. Bằng chứng về GPU trên iOS Safari chưa chắc chắn (có lỗi kết quả sai với segmenter, nóng máy). Hơn nữa GPU trong Worker cần OffscreenCanvas/WebGL2, Safari cũ hỗ trợ kém. Có thể thử GPU riêng trên Chrome/desktop nếu muốn.
- Chuyển mô hình theo chế độ: khi vào chế độ nhảy thì `close()` Face Landmarker và Gesture Recognizer (hoặc chỉ tạm ngừng gọi) rồi tạo PoseLandmarker. Khi thoát thì làm ngược lại. Như vậy bộ nhớ đỉnh chỉ có 1–2 mô hình. Nếu vẫn muốn nhân vật bắt chước nét mặt trong lúc nhảy thì giữ Face nhưng gọi xen kẽ khung (pose khung chẵn, face khung lẻ).
- Hai bé cùng nhảy: đặt `numPoses: 2`. Pose landmarker hai giai đoạn (dò người rồi bám landmark) sẽ tốn thêm thời gian cho người thứ hai. Nên để chế độ 2 người là tuỳ chọn và chỉ bật trên máy mạnh.
- `outputSegmentationMasks`: Studio đã có Selfie Segmenter, nên tắt tuỳ chọn này để không tốn thêm thời gian xử lý và bộ nhớ.
- Bảng so sánh ngắn: MediaPipe lite 5,8 MB, 33 điểm, có 3D, cùng runtime với hiện tại, **chọn cái này**. MoveNet Lightning 17 điểm, nhanh trên WebGL ở iPhone 12 (51 fps), nhưng phải thêm TF.js (vài MB) và WebGL, trùng vai trò. BlazePose qua TF.js nhanh hơn trên iPhone theo số liệu 2021, nhưng cũng phải thêm TF.js. YOLO-pose chưa có số đo, mô hình lớn hơn, nên loại.

### Gaps
- Chưa có benchmark chính thức của **tasks-vision** (bản 0.10.x/1.4.0) cho Pose Landmarker trên iPad A10/A12, Safari 15–18. Google không công bố bảng độ trễ cho biến thể web.
- Chưa tìm được số đo bộ nhớ (MB RAM) khi chạy cùng lúc Face, Gesture và Pose trong một Worker.
- Chưa xác minh được danh sách iPad lên được iPadOS 26. Nhiều khả năng iPad A10 không lên được, tức là không có WebGPU, nhưng chưa có nguồn trong phạm vi tìm kiếm này.

## 2. Độ chính xác trên trẻ em, khoảng cách và khung hình

### Takeaway
Các mô hình huấn luyện chủ yếu trên người lớn đều kém hơn trên trẻ em. Chưa có nghiên cứu nào kiểm định MediaPipe trên trẻ 3–10 tuổi. Vì vậy nên thiết kế phản hồi dựa trên các động tác **thô, rõ ràng** (giơ tay, dang tay, ngồi xuống, nhảy lên), lấy **nửa thân trên làm mặc định** khi iPad đặt trên bàn, và chỉ dùng toàn thân khi phát hiện đủ hông, gối và cổ chân.

### Cited Findings
- Các mô hình ước lượng tư thế hiện đại cho kết quả kém hơn với tư thế trẻ em so với người lớn, vì dữ liệu huấn luyện thiên về người lớn. Luận văn này giới thiệu Kinetikids-pose, bộ dữ liệu tư thế trẻ em đơn camera đầu tiên công khai. Fine-tune trên dữ liệu trẻ em chưa cho kết luận rõ ràng — [Utrecht thesis: Exploring adult biases in child pose estimation](https://studenttheses.uu.nl/handle/20.500.12932/41410)
- ChildPose (NeurIPS 2026): một mô hình nền tảng chuyên cho trẻ em vượt cả mô hình có sẵn lẫn bản fine-tune trên dữ liệu trẻ em. Tác giả kết luận cần mô hình riêng cho trẻ em — [NeurIPS 2026 poster](https://neurips.cc/virtual/2026/poster/150424)
- Trẻ em bị đại diện thiếu trong cả dữ liệu ước lượng tư thế lẫn dữ liệu nhận dạng hành động — [2D Pose Estimation based Child Action Recognition (TENCON 2022)](https://eprints.whiterose.ac.uk/197814/1/2D%20Pose%20Estimation%20based%20Child%20Action%20Recognition.pdf)
- Với trẻ sơ sinh nằm ngửa, mọi phương pháp trừ DeepLabCut và **MediaPipe** đều đạt kết quả cạnh tranh mà không cần fine-tune. Nói cách khác, MediaPipe thuộc nhóm yếu — [arXiv 2406.17382](https://arxiv.org/html/2406.17382v2). Với trẻ mới sinh, RTMPose chính xác nhất còn MediaPipe nhanh nhất — [Behavior Research Methods 2026 (ORA Oxford)](https://ora.ox.ac.uk/objects/uuid:ff7ad4b5-3e9f-4d71-819d-15d19154a947/files/rhx11xh38d)
- MediaPipe (full body) trên 12 trẻ 3 tháng tuổi nhận ra cử động tay chân với PPV 85% và độ nhạy 94% so với mã hoá hành vi. Đây là phát hiện **sự kiện cử động**, không phải đo góc khớp — [PMC11644686](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11644686/)
- ViTPose huấn luyện trên người lớn cũng tốt nhất trên trẻ sơ sinh, và huấn luyện lại trên dữ liệu đích cải thiện đáng kể — [arXiv 2410.04980](https://www.arxiv.org/pdf/2410.04980v2)
- Sony AI cảnh báo đánh giá công bằng trong ước lượng tư thế rất dễ sai. Nhãn tuổi và giới tự động lệch hơn 30% so với nhãn tay — [Sony AI blog](https://ai.sony/blog/Exposing-Limitations-in-Fairness-Evaluations-Human-Pose-Estimation)

### Inferences
- Trẻ nhỏ khác người lớn ở chỗ đầu to so với thân và chân ngắn. Mặc thêm quần áo rộng (váy công chúa, áo choàng) thì hông và gối sẽ lệch nhiều nhất. Nên so khớp chủ yếu bằng **tay và vai** (cổ tay, khuỷu so với vai), cho chân trọng số thấp.
- Khung hình: iPad đặt trên bàn với camera trước góc rộng. Muốn thấy toàn thân một bé cao khoảng 1 m thì thường phải lùi khoảng 1,5–2,5 m (ước tính hình học, chưa có nguồn đo cho từng đời iPad). Đề xuất: (a) **chế độ nửa thân trên** là mặc định, chỉ cần điểm 0–16 và hông 23/24 nếu có. (b) Khi visibility của gối và cổ chân ổn định trên 0,5 trong khoảng 1 giây thì tự mở các động tác chân (nhảy, ngồi xổm). (c) Màn "đứng vào khung" dùng hình bóng mờ và bạn đồng hành nói "lùi thêm chút nữa nào", không phạt.
- Bé đứng xa thì nhỏ trên ảnh 256 px. Không nên giảm đầu vào dưới mức mặc định của mô hình. Pose landmarker tự cắt vùng quanh người sau khi dò, nên bám theo vẫn ổn khi bé chiếm khoảng 1/3 chiều cao khung.

### Gaps
- Không có nghiên cứu kiểm định MediaPipe Pose (bản tasks) trên trẻ 3–12 tuổi đang đứng hay nhảy. Số liệu sai số góc khớp ở người lớn (khoảng 8–15°) chỉ thấy trong tóm tắt tìm kiếm, chưa mở được bài gốc để xác minh, nên không trích.
- Không có số đo khoảng cách tối ưu theo trường nhìn camera trước của từng đời iPad.

## 3. Thuật toán so khớp tư thế và điệu nhảy

### Takeaway
Cách bền nhất cho phản hồi nhẹ nhàng: chuẩn hoá (gốc ở giữa hông hoặc giữa vai, chia cho chiều dài thân) → so **góc và hướng của từng đoạn chi** (vector đơn vị vai→khuỷu, khuỷu→cổ tay…) có trọng số và lọc theo visibility → lấy pose tốt nhất trong **cửa sổ ±250–400 ms quanh mỗi phách** thay vì cần DTW cả bài. Tư thế mẫu lấy thẳng từ xương GLB của nhân vật, không cần quay người thật.

### Cited Findings
- Move Mirror (Google): cắt và co toạ độ theo khung bao người về một kích thước chung, làm phẳng thành vector 34 số (17 điểm × x,y), chuẩn hoá L2, rồi tính **cosine similarity** và đổi ra khoảng cách `sqrt(2*(1-cos))`. Phương án thứ hai là **khoảng cách có trọng số theo độ tin cậy**: tổng confidence_k·|F−G| chia cho tổng độ tin cậy (công thức của Papandreou và Zhu). Tìm tư thế gần nhất trong 80.000 ảnh bằng vp-tree mất khoảng 15 ms. Mỗi khung được so độc lập, không làm mượt theo thời gian — [TensorFlow Blog: Move Mirror](https://blog.tensorflow.org/2018/07/move-mirror-ai-experiment-with-pose-estimation-tensorflow-js.html)
- PoseSync: cắt vùng có người, chạy pose, tính độ đo theo **góc** hoặc **khoảng cách** giữa các điểm, bất biến với tỷ lệ và dịch chuyển, rồi dùng **DTW** để căn hai video lệch tốc độ và nhịp. Có mã nguồn mở — [arXiv 2308.12600](https://arxiv.org/abs/2308.12600v1), [GitHub posesync](https://www.github.com/infocusp/posesync)
- Một preprint (11/2026, chưa phản biện) về chấm điểm nhảy có giải thích: DTW với **dung sai ±0,25 s**, lỗi tổng hợp có trọng số giữa vị trí, góc khớp và độ tin cậy điểm, xử lý riêng tư thế giữ yên và động tác nhanh — [Preprints.org 202611.0579](https://www.preprints.org/manuscript/202611.0579)
- "Dance With AI": BlazePose 33 điểm cùng DTW so với người nhảy mẫu, kết quả chia theo 4 vùng cơ thể — [Academia.edu (IRJET 2022)](https://www.academia.edu/85972510/Dance_With_AI_An_interactive_dance_learning_platform)
- Đồ án CS231N dùng MoveNet và DTW để căn với video mẫu, chịu được khác biệt về nhịp, phong cách và thứ tự động tác — [Stanford CS231N report](https://cs231n.stanford.edu/papers/CS_231N_Final_Project__Latex_Writeup_Update%20-%20Henry%20Jingsong%20Zhou.pdf)
- Raptis, Kirovski và Hoppe (SCA 2011) phân loại động tác nhảy từ khung xương, dùng DTW làm thước đo so với cử chỉ mẫu — [hhoppe.com/dance.pdf](https://hhoppe.com/dance.pdf)
- Nhóm sinh viên CMU làm game nhảy dùng webcam với phản hồi DTW (nhật ký dự án) — [CMU ECE500 team C2](https://course.ece.cmu.edu/~ece500/projects/s25-teamc2/page/2)

### Inferences (đề xuất cụ thể cho Bé Học Vui)
- **Chuẩn hoá:** gốc O là trung điểm vai (11, 12) ở chế độ nửa thân, hoặc trung điểm hông (23, 24) ở chế độ toàn thân. Thang đo s là khoảng cách giữa trung điểm vai và trung điểm hông. Nếu không thấy hông thì dùng 2× bề rộng vai. Có thể dùng `worldLandmarks` (đơn vị mét, gốc ở hông) để đỡ méo phối cảnh, nhưng z trên ảnh đơn kém tin cậy, nên chỉ dùng x và y.
- **Đặc trưng:** 8 vector đoạn chi đã chuẩn hoá thành vector đơn vị: vai→khuỷu, khuỷu→cổ tay (×2), hông→gối, gối→cổ chân (×2). Thêm 2 vector cổ tay tương đối so với vai. Độ giống của mỗi đoạn là cos góc giữa hai vector (bất biến với kích cỡ người, rất hợp với trẻ em có tỉ lệ khác nhân vật). Tổng điểm là trung bình có trọng số: cánh tay 1,0, cẳng tay 1,0, đùi 0,5, cẳng chân 0,3. Bỏ đoạn nào có visibility của một trong hai đầu dưới khoảng 0,5 (ngưỡng mặc định của các confidence trong MediaPipe). Đây là biến thể "có trọng số theo độ tin cậy" của Move Mirror.
- **Lật gương:** bé nhìn vào màn hình như nhìn gương. Nếu nhân vật giơ tay phải, bé sẽ giơ tay bên phía màn hình đó (tức tay trái của bé). Chọn một quy ước: hiển thị video camera đã lật ngang, rồi so khớp **tư thế mẫu đã lật** (đảo x và hoán đổi chỉ số trái/phải 11↔12, 13↔14, 15↔16, 23↔24…). Để nhẹ nhàng hơn, có thể so cả bản gốc lẫn bản lật rồi lấy giá trị lớn hơn ("bé làm đối xứng cũng được khen").
- **Theo phách:** đã biết lưới phách của nhạc, nên mỗi "động tác chính" gắn với một phách mục tiêu t_k. Lấy điểm cao nhất trong cửa sổ [t_k − 250 ms, t_k + 400 ms], lệch về phía sau vì trẻ phản ứng chậm hơn và có độ trễ camera cộng suy luận. Không cần DTW toàn bài. Chỉ dùng DTW (hoặc DTW có cửa sổ Sakoe-Chiba) nếu sau này muốn so cả đoạn động tác liền mạch, mỗi đoạn vài giây ở khoảng 10 Hz thì chi phí không đáng kể.
- **Phản hồi không chấm điểm:** đổi điểm thành ba mức: "đang thử" (luôn khen nỗ lực), "gần giống" (cos trung bình trên khoảng 0,7), "giống lắm" (trên khoảng 0,85), hiển thị bằng hiệu ứng lấp lánh hay nhân vật vỗ tay, không có số. Các ngưỡng cần tinh chỉnh khi thử với trẻ thật.
- **Tư thế mẫu từ GLB, không cần quay người:** trong three.js, với mỗi clip, lấy mẫu `AnimationMixer.setTime(t)` tại các phách. Đọc `bone.getWorldPosition()` của các xương tương ứng (Mixamo: LeftArm = vai, LeftForeArm = khuỷu, LeftHand = cổ tay, LeftUpLeg = hông, LeftLeg = gối, LeftFoot = cổ chân; Hips; Neck/Head = mũi gần đúng). Chiếu qua camera nhìn thẳng (`vector.project(camera)`) hoặc chỉ lấy x, y trong không gian thế giới khi nhân vật quay mặt về camera. Rồi chuẩn hoá giống hệt như trên. Tính trước một lần khi nạp clip và lưu thành bảng (mỗi phách khoảng 10 vector), nên lúc chạy không tốn gì. Lưu ý: khớp vai của rig thường nằm trong hơn điểm vai của MediaPipe. Dùng vector hướng đoạn chi thay vì toạ độ tuyệt đối sẽ bù được sai lệch này.

### Gaps
- Không tìm thấy nghiên cứu nào xác định ngưỡng cos hay góc phù hợp với trẻ em, hay độ trễ phản ứng nhịp của trẻ 3–8 tuổi. Cửa sổ ±250 ms lấy từ preprint cho người lớn.
- Không có nguồn nào mô tả chính thức việc trích tư thế mẫu từ GLB và so với MediaPipe. Cách làm trên là đề xuất kỹ thuật.

## 4. Làm mượt, bù độ trễ, phát hiện đứng im, nhảy, vỗ tay, giơ tay và đếm lần

### Takeaway
Dùng 1€ filter cho từng toạ độ (đã có sẵn trong StudioExpr). Các sự kiện (giơ tay, vỗ tay, nhảy, đứng im) nên phát hiện bằng **luật hình học đơn giản có trễ kiểu hysteresis**, tính trên toạ độ đã chuẩn hoá, sẽ bền hơn so khớp toàn thân.

### Cited Findings
- 1€ filter là bộ lọc thông thấp thích ứng theo tốc độ. `mincutoff` (fcmin) giảm rung khi di chuyển chậm, `beta` giảm trễ khi di chuyển nhanh. Cách chỉnh: đặt beta = 0, fcmin khoảng 1 Hz, giữ yên rồi chỉnh fcmin cho hết rung. Sau đó cử động nhanh và tăng beta (bắt đầu khoảng 0,001 hoặc 0,0001, nhân hay chia 10 mỗi lần) cho tới khi hết trễ — [Casiez: 1€ Filter](https://gery.casiez.net/1euro/)
- MoveNet có sẵn bộ lọc thời gian phi tuyến chống rung và chống điểm ngoại lai mà vẫn bám kịp động tác nhanh. Đây là bằng chứng việc làm mượt là cần thiết cho ứng dụng nhảy — [TensorFlow Blog: MoveNet](https://blog.tensorflow.org/2021/05/next-generation-pose-detection-with-movenet-and-tensorflowjs.html)
- MediaPipe trả `visibility` và `presence` cho từng điểm, dùng được làm trọng số và để lọc — [MediaPipe guide](https://developers.google.com/edge/mediapipe/solutions/vision/pose_landmarker)

### Inferences (luật đề xuất, toạ độ chuẩn hoá theo thân s, trục y hướng lên)
- **Giơ hai tay:** cả hai cổ tay cao hơn mũi hoặc vai ít nhất 0,3·s, giữ liên tục 200 ms trở lên. Thả ra khi xuống dưới 0,1·s.
- **Dang tay:** khoảng cách hai cổ tay trên 2,5× bề rộng vai, và cổ tay gần ngang vai (|Δy| < 0,4·s).
- **Vỗ tay:** khoảng cách hai cổ tay (hoặc hai ngón trỏ 19/20) giảm xuống dưới khoảng 0,3× bề rộng vai sau khi đã lớn hơn 0,8×, kèm vận tốc tiến lại đủ lớn. Đếm theo cạnh xuống, có thời gian chặn khoảng 250 ms. Có thể gắn thêm tín hiệu âm thanh vỗ tay từ micro nhưng không bắt buộc.
- **Nhảy lên:** trung điểm hông (hoặc vai, ở chế độ nửa thân) đi lên hơn 0,15·s so với đường nền trượt (trung vị 1 giây) rồi rơi về trong khoảng 600 ms. Ở chế độ nửa thân, vai và đầu cùng nhô lên. Dễ nhầm với kiễng chân, nhưng với phản hồi nhẹ nhàng thì vẫn chấp nhận được.
- **Đứng im (trò "tượng"):** năng lượng chuyển động E = tổng ‖Δp‖ của các điểm có visibility trên 0,5, tính trên toạ độ đã chuẩn hoá và đã lọc, trung bình trong 0,5 giây. Đứng im khi E nhỏ hơn ngưỡng tự hiệu chỉnh (khoảng 1,5× mức nhiễu đo khi bé đứng yên lúc bắt đầu, giống cách StudioExpr lấy mức nền từng bé).
- **Đếm lần:** máy trạng thái hai ngưỡng (lên hoặc xuống, có hysteresis) cho mỗi động tác, đếm khi đi hết một chu kỳ. Không phạt khi đếm sót.
- **Bù độ trễ:** đo độ trễ = thời điểm khung camera (`requestVideoFrameCallback` metadata hoặc performance.now lúc gửi) tới lúc nhận kết quả từ Worker. Khi chấm theo phách, dời cửa sổ một khoảng bằng độ trễ trung bình. Khi vẽ khung xương lên hình, có thể ngoại suy tuyến tính 1 khung bằng vận tốc mà 1€ filter đã ước lượng.

### Gaps
- Không có nguồn đo tỉ lệ nhầm của các luật trên với trẻ em. Ngưỡng cần thử nghiệm thực tế.

## 5. Ngân sách hiệu năng trên iPad cũ, phương án dự phòng, ghi hình và quyền riêng tư

### Takeaway
Mục tiêu là pose khoảng 10–15 Hz, chạy cách khung, nội suy cho hình vẽ ở 30–60 fps. Nếu đo thấy dưới khoảng 6 Hz trong 5 giây thì tự chuyển sang **chế độ chỉ năng lượng chuyển động** (so sánh hiệu khung trên ảnh nhỏ, không dùng ML). Khung xương và hiệu ứng vẽ vào canvas đã được ghi hình. Toạ độ tư thế chỉ nằm trong bộ nhớ, không lưu.

### Cited Findings
- Số đo cũ cho thấy runtime MediaPipe trên iPhone 11 chỉ đạt 6–9 fps với BlazePose full/lite, trong khi TF.js WebGL đạt 32–43 fps. Điều đó cho thấy hiệu năng trên Apple phụ thuộc rất nhiều vào backend — [TensorFlow Blog BlazePose GHUM](https://blog.tensorflow.org/2021/08/3d-pose-detection-with-mediapipe-blazepose-ghum-tfjs.html)
- Bộ landmark nhận đầu vào cố định 256×256 và bộ dò 224×224. Mô hình tự co ảnh, nên đưa khung hình lớn vào chỉ tốn thêm thời gian sao chép — [MediaPipe guide](https://developers.google.com/edge/mediapipe/solutions/vision/pose_landmarker)
- Chạy GPU liên tục có thể gây nóng máy và tụt fps sau vài phút (giai thoại, iPhone 12 native) — [DEV Community](https://dev.to/diyoraharshit52/mediapipe-on-ios-what-the-docs-leave-out-22bl)
- MoveNet đạt tốc độ chủ yếu nhờ giảm độ phân giải đầu vào (192 px) và cắt vùng thông minh — [TensorFlow Blog MoveNet](https://blog.tensorflow.org/2021/05/next-generation-pose-detection-with-movenet-and-tensorflowjs.html)

### Inferences
- **Đầu vào:** ở luồng chính, vẽ khung video xuống một OffscreenCanvas hoặc ImageBitmap khoảng 320×240 (cạnh dài khoảng 320 px, gần 256 nhưng còn giữ tỉ lệ) rồi `transfer` sang Worker. Đừng gửi khung 720p. Dùng `detectForVideo(bitmap, timestamp)` với timestamp tăng dần.
- **Nhịp:** mỗi lần chỉ cho một yêu cầu trong Worker (cờ busy). Khung đến lúc Worker đang bận thì bỏ, giống cách Gesture chạy khung thứ 2 hiện nay. Vẽ khung xương nội suy hoặc ngoại suy giữa hai kết quả.
- **Bậc thang tự điều chỉnh** (đo fps suy luận trượt 3–5 giây): ≥12 Hz thì đủ tính năng. 6–12 Hz thì chỉ pose, tắt face/gesture, bỏ chế độ 2 người. Dưới 6 Hz hoặc lỗi nạp mô hình thì sang **chế độ năng lượng chuyển động**: ảnh xám khoảng 64×48, |khung_t − khung_{t−1}| > ngưỡng, đếm điểm ảnh thay đổi. Chia 3 vùng (trái, giữa, phải) và 2 dải (trên, dưới) để vẫn đoán được "vẫy tay bên trái", "giơ tay lên cao", "đứng im" mà không cần ML. Trong chế độ này bạn đồng hành vẫn khen theo phách khi có chuyển động, nên cảm giác chơi vẫn còn. Tốn rất ít CPU, chạy được trong Worker.
- **Nhiệt:** giới hạn mỗi phiên nhảy khoảng 2–3 phút (một bài), nghỉ giữa bài. Theo dõi fps giảm dần thì hạ bậc. Đáp ứng quy tắc không làm đơ giao diện (no-UI-blocking).
- **Ghi hình:** vẽ khung xương (nét bo tròn, màu pastel, độ mờ khoảng 0,6) và hiệu ứng (sao rơi khi "giống lắm") trực tiếp lên canvas mà MediaRecorder đang `captureStream()`. Vẽ ở luồng chính từ kết quả đã làm mượt. Nên cho bố mẹ bật hoặc tắt "hiện khung xương trong clip" vì nhiều bé thích hình nhân vật hơn.
- **Quyền riêng tư:** toạ độ landmark chỉ nằm trong RAM của phiên. Không ghi vào IndexedDB hay localStorage, không gửi telemetry, kể cả số đếm chi tiết. Chỉ ghi các sự kiện tổng như "đã nhảy xong một bài" nếu cần. Tư thế mẫu lấy từ GLB, nên không có dữ liệu người thật nào bị thu thập. Khớp với mục 5b quy tắc Studio/camera đã chốt (đồng ý camera, không lưu dữ liệu sinh trắc).

### Gaps
- Không có số đo thật cho Pose Landmarker lite bản tasks-vision trên iPad A10/A12 với CPU WASM. Cần đo nội bộ: thời gian `detectForVideo` (p50/p95), RAM, nhiệt độ sau 3 phút. Ưu tiên làm việc này trước khi chốt bậc thang.
- Chưa xác minh tasks-vision 1.4.0 trong module Worker trên Safari 15 có bị giới hạn SIMD hoặc đa luồng không, vì COOP/COEP trên GitHub Pages không đặt được header.
