# Kỹ thuật trình duyệt: nhân vật 3D (và thay đầu) do mặt bé điều khiển – PWA Safari iPad + Chrome

Ghi chú nghiên cứu, 17/12/2026. Bối cảnh: Studio đã chạy MediaPipe Face Landmarker trong module Worker (478 điểm, blendshapes bật, có ma trận biến đổi mặt), selfie segmentation, gesture recognizer (mỗi 2 khung), three.js 0.170 bản tự build, GLB bạn nhảy, ghép canvas rồi ghi bằng captureStream + MediaRecorder.

Lưu ý chung về độ tin cậy: nhiều chủ đề (FPS trên iPad A10/A12, giới hạn morph trên iOS) **không có số liệu công khai đáng tin**; các chỗ đó ghi rõ ở mục Gaps. Những gì ghi ở "Inferences" là suy luận kỹ thuật của người nghiên cứu, cần kiểm trên máy thật.

## 1. Ánh xạ 52 blendshape MediaPipe sang morph target GLB (tên, tongueOut, cong phóng đại, hiệu chỉnh theo bé, làm mượt, ngân sách trễ)

### Takeaway
Face Landmarker trả 52 điểm số [0..1] mang tên kiểu ARKit (browDownLeft, jawOpen, eyeBlinkRight…) dành sẵn cho việc "render mô hình mặt 3D"; cách thực tế là đặt tên morph target của GLB trùng tên ARKit rồi mỗi khung gán `morphTargetInfluences[dict[name]] = f(score)`, với f gồm trừ mức nền của bé, phóng đại và One Euro. Kalidokit đã bị tác giả tuyên bố ngừng phát triển, không nên dựa vào.

### Cited Findings
- Face Landmarker gồm 3 mô hình: BlazeFace short-range (vào 128×128), landmark FaceLandmarker-V2 (256×256, 478 điểm 3D), và mô hình dự đoán blendshape nhận đầu vào 1×146×2; kiểu float16. Trả 52 điểm blendshape trong [0,1] khi bật `outputFaceBlendshapes`, và ma trận 4×4 khi bật `outputFacialTransformationMatrixes` (mặc định false). `numFaces` mặc định 1 và **làm mượt theo thời gian chỉ áp dụng khi numFaces = 1** — [MediaPipe Face Landmarker guide](https://developers.google.com/edge/mediapipe/solutions/vision/face_landmarker)
- Tài liệu web ghi rõ "Face blendshapes are used for rendering the 3D face model", ví dụ tên `browDownLeft`, `jawOpen`, `eyeBlinkRight` — [Face Landmarker web guide](https://developers.google.com/edge/mediapipe/solutions/vision/face_landmarker/web_js)
- **Bẫy gương**: các blendshape *Left/*Right là theo mặt người bị quay, không theo người xem; đưa ảnh đã lật ngang vào sẽ đảo các giá trị này — [Face Landmarker web guide](https://developers.google.com/edge/mediapipe/solutions/vision/face_landmarker/web_js)
- Ví dụ chính thức three.js `webgl_morphtargets_face` dùng `models/gltf/facecap.glb` (mẫu của Face Cap), nạp bằng GLTFLoader + `KTX2Loader` + `MeshoptDecoder`; truy cập `head = mesh.getObjectByName('mesh_2')`, `head.morphTargetInfluences`, duyệt `head.morphTargetDictionary`, tên dạng `blendShape1.<tên>` (ví dụ cắt tiền tố `blendShape1.`) — [three.js example source](https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/webgl_morphtargets_face.html); [Face Cap](https://www.bannaflak.com/face-cap)
- KDDI + Google dùng gói Python MediaPipe trích 52 blendshape thời gian thực để điều khiển nhân vật ảo (không phải pipeline trình duyệt) — [Google Developers Blog 07/2023](https://developers.googleblog.com/2023/07/mediapipe-enhancing-virtual-humans-to-be-more-realistic.html)
- Kalidokit: bộ giải tính góc Euler và giá trị blendshape từ landmark, làm cho VRM và Live2D; README nay ghi **"officially deprecated"**, giải pháp sẽ tích hợp thẳng vào MediaPipe — [Kalidokit README (jsDelivr)](https://cdn.jsdelivr.net/gh/yeemachine/kalidokit@main/README.md); [npm kalidokit](https://npmjs.com/package/kalidokit)
- TalkingHead (met4citizen): thư viện three.js cho avatar 3D nhép môi; có script tạo shape key ARKit + 15 viseme Oculus cho mô hình VRoid; bản 1.7 ghim three@0.180.0 (bản cũ 0.170/0.161). Không thấy tích hợp MediaPipe sẵn — [TalkingHead README 1.7](https://unpkg.com/@met4citizen/talkinghead@1.7.0/README.md)
- One Euro filter: cutoff hiệu dụng = mincutoff + beta·|đạo hàm đã lọc|; cách chỉnh: đặt beta = 0, mincutoff ≈ 1 Hz, rồi tăng beta khi di chuyển nhanh để giảm trễ; giật khi chậm → giảm mincutoff; beta thử từ 0.001/0.0001 rồi nhân 10; dcutoff mặc định 1 Hz — [Casiez, trang 1€ filter](https://cristal.univ-lille.fr/~casiez/1euro); [npm 1eurofilter](https://www.npmjs.com/package/1eurofilter)

### Inferences
- **Tên**: nếu GLB nhân vật được làm theo bộ ARKit (52 shape, như facecap/Ready Player Me/VRoid qua script), map 1–1 theo tên, chỉ cần bỏ tiền tố (`blendShape1.`) và so khớp không phân biệt hoa thường. Với nhân vật hoạt hình tự làm, **không cần đủ 52**: 12–16 shape đủ "Animoji" cho trẻ: eyeBlinkL/R, jawOpen, mouthSmileL/R, mouthFunnel, mouthPucker, browInnerUp, browDownL/R, cheekPuff, mouthFrownL/R, eyeWideL/R. Các shape lặt vặt (mouthRollUpper, mouthPress…) gần như vô hình trên mặt cartoon.
- **tongueOut**: theo hiểu biết của người nghiên cứu, danh sách 52 của MediaPipe gồm `_neutral` + 51 tên ARKit, thiếu `tongueOut` (ARKit có 52 không kể neutral). Chưa xác minh được từ trang chính thức (trang không liệt kê đủ) → kiểm bằng cách log `categories.map(c=>c.categoryName)` trong worker hiện có. Nếu thiếu: lè lưỡi chỉ nên là "hiệu ứng nút bấm/cử chỉ", hoặc suy từ jawOpen cao + mouthFunnel thấp (không tin cậy).
- **Đường cong**: điểm số trẻ em thường thấp và mặt cartoon cần cường điệu → dùng `y = clamp((x - base)/(max - base), 0, 1)^γ` với γ ≈ 0.7–0.8 cho miệng/lông mày, và ngưỡng cứng cho chớp mắt (≥ ~0.5 → 1). `max` học dần (giữ đỉnh lớn nhất có giảm chậm). Bản 173 đã có StudioExpr (mức nền từng bé, One Euro, khoảng đệm) → tái dùng y nguyên cho morph.
- **Hiệu chỉnh**: 1–2 giây đầu "nhìn vào camera, mặt bình thường" lấy trung vị mỗi kênh làm `base`; không lưu (khớp quy tắc riêng tư bản 173).
- **Ngân sách trễ**: suy luận ~10–30 ms + chuyển dữ liệu worker→main (52 số + 16 số ma trận, rất nhỏ; nên gửi Float32Array transferable, không gửi 478 điểm nếu không cần) + 1 khung render. Mục tiêu < 100 ms tổng từ cử động tới hình; One Euro thêm vài chục ms khi chậm — chấp nhận được.
- Chỉ gửi landmark về main khi chế độ cần (thay đầu cần một số điểm biên mặt; Animoji chỉ cần blendshape + ma trận).

### Gaps
- Không tìm được trang demo chính thức "raccoon" của MediaPipe (tìm kiếm không ra). Không xác minh được mã nguồn của demo đó.
- Danh sách đầy đủ 52 tên (có `_neutral`, thiếu `tongueOut`?) chưa xác nhận bằng nguồn chính thức.
- Không có số đo độ trễ blendshape trên iPad.

## 2. Tư thế đầu: dùng facialTransformationMatrixes, gắn vào xương cổ/đầu, neo đầu nhân vật lên đầu thật, tỉ lệ theo cỡ mặt, camera trước lật gương

### Takeaway
Ma trận 4×4 cho xoay + tịnh tiến đầu trong hệ toạ độ "mặt chuẩn" (canonical face); cách thông dụng là `Matrix4.fromArray(m.data)` → `decompose` lấy quaternion gán cho xương head (chia một phần cho neck), còn vị trí/tỉ lệ trên màn hình thì neo theo landmark 2D (điểm giữa hai mắt/mũi, khoảng cách hai thái dương) vì dễ khớp với video hơn.

### Cited Findings
- Ma trận biến đổi mặt 4×4 là đầu ra tuỳ chọn (`outputFacialTransformationMatrixes`) — [MediaPipe guide](https://developers.google.com/edge/mediapipe/solutions/vision/face_landmarker)
- Toạ độ landmark chuẩn hoá; z "scaled like x relative to the center of the head" — [MediaPipe guide](https://developers.google.com/edge/mediapipe/solutions/vision/face_landmarker)
- Component Facemesh của drei (React Three Fiber) nhận `facialTransformationMatrix` từ `FaceLandmarkerResult.facialTransformationMatrixes`, có tuỳ chọn `offset` áp vị trí lấy từ ma trận — tham khảo mã cách đọc ma trận — [drei Facemesh docs](https://drei.docs.pmnd.rs/shapes/facemesh); [glodrei FaceControls.tsx](https://cdn.jsdelivr.net/npm/glodrei@0.0.2/src/web/FaceControls.tsx)
- Jeeliz FaceFilter / webar.rocks là thư viện thay thế (không phải MediaPipe) có HeadControls và demo avatar three.js — [Jeeliz docs](https://docsearch.algolia.com/mcp/docs/repo/jeeliz/jeelizfacefilter); [webar.rocks.facedepth](https://awesome.ecosyste.ms/projects/github.com%2Fwebar-rocks%2Fwebar.rocks.facedepth)
- Video lật gương đảo các kênh Left/Right — [web guide](https://developers.google.com/edge/mediapipe/solutions/vision/face_landmarker/web_js)

### Inferences
- **Khuyến nghị gương**: đưa khung **không lật** vào MediaPipe (để Left/Right đúng nghĩa), rồi lật ở bước hiển thị: hoặc vẽ cả cảnh với `scale(-1,1)`, hoặc khi gán cho nhân vật đối diện màn hình thì **đổi chéo** cặp Left↔Right và đổi dấu yaw/roll (giữ pitch). Chọn một quy ước duy nhất và có test hình (mở mắt trái → nhân vật nháy mắt bên phía bé nhìn thấy như trong gương).
- **Xoay**: `q = decompose(M).quaternion`; với rig có neck+head: neck nhận slerp(identity, q, 0.4), head nhận phần còn lại — trông tự nhiên hơn. Giới hạn góc (yaw ±45°, pitch ±30°) để nhân vật không gãy cổ khi landmark nhảy. Làm mượt quaternion bằng slerp với hệ số theo One Euro trên góc.
- **Neo vị trí (chế độ thay đầu)**: lấy tâm = trung điểm landmark 33 & 263 (khoé mắt ngoài) hoặc mũi 1/4; cỡ = khoảng cách 234↔454 (hai thái dương) theo pixel; đặt nhân vật bằng camera **orthographic** khớp pixel video (hoặc perspective với FOV ước lượng ~60° của camera trước) → `head.position` từ toạ độ màn hình, `scale = faceWidthPx / headModelWidth * k` (k ≈ 1.6–2.0 để đầu cartoon to hơn đầu thật, che kín tóc). Tịnh tiến z trong ma trận dùng được cho cảm giác tiến/lùi, nhưng neo 2D thì khớp hình hơn.
- Bỏ qua khung không có mặt: giữ tư thế cuối 300–500 ms rồi mờ dần về tư thế nghỉ, không nhảy.

### Gaps
- Không tìm được tài liệu chính thức mô tả hệ trục/đơn vị (cm?) của ma trận trên web; cần thử nghiệm.
- Không có ví dụ chính thức MediaPipe→xương three.js bằng thuần JS (chỉ có drei/R3F).

## 3. Thay đầu: giấu đầu thật (mặt nạ phân vùng đầu, vá nền, hoặc che bằng đầu/mũ trùm quá khổ), segmenter tóc/đa lớp trên web, chi phí

### Takeaway
MediaPipe Image Segmenter có model **selfie_multiclass_256x256** (6 lớp: nền, tóc, da thân, da mặt, quần áo, phụ kiện) và **HairSegmenter 512×512** chạy được trên web; lỗi lớp bị xáo trộn trên iOS Safari + GPU đã được xác nhận và **sửa ở @mediapipe/tasks-vision 1.2.3** (đóng 17/11/2026). Tuy vậy cách rẻ và chắc nhất cho iPad cũ vẫn là **đầu nhân vật quá khổ + mũ/tóc che** đè lên, chỉ dùng mặt nạ tóc+mặt khi máy khoẻ.

### Cited Findings
- Selfie multiclass: lớp 0 nền, 1 tóc, 2 da thân, 3 da mặt, 4 quần áo, 5 khác (phụ kiện); HairSegmenter vào 512×512, ra nền/tóc; SelfieSegmenter vuông 256×256 và ngang 144×256; tạo bằng `ImageSegmenter.createFromOptions`, runningMode IMAGE/VIDEO — [MediaPipe Image Segmenter](https://developers.google.com/edge/mediapipe/solutions/vision/image_segmenter); [web guide](https://developers.google.com/edge/mediapipe/solutions/vision/image_segmenter/web_js)
- Issue #6142: iPhone 12 Pro, iOS 18.7.1, Safari, tasks-vision 0.10.22-rc.20250304, model multiclass, **GPU delegate** cho chỉ số lớp bị lệch (lấy "đầu" ra áo phông); CPU trên iOS và GPU trên desktop đúng. Ngày 17/11/2026 maintainer thử lại trên iPhone 12 / Safari 26.5: bản 0.10.22-rc vẫn lỗi, **bản 1.2.3 GPU đúng, khớp mặt nạ CPU 99,4% pixel**; khuyên nâng lên 1.2.3 và trỏ FilesetResolver tới WASM tương ứng — [GitHub issue #6142](https://github.com/google-ai-edge/mediapipe/issues/6142)

### Inferences
- **Ba mức thay đầu (đề xuất)**:
  1. *Che phủ* (mọi máy): đầu cartoon to 1.6–2× mặt, có mũ trùm/bờm/tai che phần tóc; thêm "cổ áo"/khăn ở dưới cằm để che chỗ nối. Không cần thêm model nào. Phần lớn hiệu ứng TikTok "đầu thú" thực chất là thế này.
  2. *Mặt nạ đầu từ landmark* (rẻ): dùng đường viền mặt 36 điểm (face oval) nở rộng lên trên ~40% để ước vùng tóc, xoá vùng đó bằng ảnh nền đã chụp sẵn (khi bé chưa vào khung — Studio đã có backdrops/segmentation nên có thể lấy "clean plate" lúc bắt đầu) hoặc bằng phông nền ảo đang dùng. Không tốn thêm suy luận.
  3. *Mặt nạ multiclass* (máy khoẻ, tasks-vision ≥ 1.2.3): lớp 1+3 (tóc + da mặt) = vùng cần giấu; chạy mỗi 2–3 khung vì segmentation đã đang chạy — có thể **thay** selfie segmentation bằng multiclass (lớp ≠ 0 = người) để không tăng số model.
- Vá nền bằng AI (inpainting) quá nặng cho iPad cũ; không khuyến nghị.
- Nếu dự án đang dùng tasks-vision cũ hơn 1.2.3, nâng cấp là điều kiện tiên quyết trước khi dùng multiclass GPU trên iOS (và phải tự host WASM cho PWA offline).

### Gaps
- Không có số đo chi phí (ms) multiclass/hair segmenter trên iPad A10/A12.
- Chưa xác minh mã selfie_multiclass có giữ chất lượng tốt với trẻ nhỏ/tóc mỏng.

## 4. Hướng nhìn, chớp mắt, chuyển động phụ (spring bone VRM, tai/tóc vật lý rẻ)

### Takeaway
Hướng mắt lấy thẳng từ eyeLookIn/Out/Up/Down (L/R) → xoay xương mắt hoặc dịch UV con ngươi; chớp mắt từ eyeBlink với ngưỡng + giữ ngắn. Chuyển động phụ (tai, tóc, bờm) làm bằng lò xo tự viết vài dòng là đủ; three-vrm có VRMSpringBoneManager nhưng không có số liệu hiệu năng di động.

### Cited Findings
- three-vrm cung cấp `VRMSpringBoneManager`; từ v3 tương thích WebGPURenderer — [three-vrm docs](https://pixiv.github.io/three-vrm/docs/modules/three-vrm.html); [README 3.5.5](https://unpkg.com/@pixiv/three-vrm@3.5.5/README.md)
- three-vrm: thao tác trên normalized bones được đồng bộ sang raw bones trong `VRM.update`; tắt được bằng `VRMHumanoid.autoUpdateHumanBones = false` — [three-vrm docs (Algolia index)](https://docsearch.algolia.com/mcp/docs/repo/pixiv/three-vrm)
- Spring bone trên mô hình bị scale có tài liệu riêng — [three-vrm: spring bones on scaled models](https://pixiv.github.io/three-vrm/docs/documents/spring-bones-on-scaled-models.html); đặc tả SpringBone — [vrm.dev](https://vrm.dev/en/api/spring/spring_and_scaling)
- Hướng dẫn cộng đồng (không chính thức): `vrm.update(delta)` nhận giây; delta quá lớn làm vật lý "nổ", nên kẹp delta (~50 ms) — [skill page cộng đồng](https://skills.sh/project-n-e-k-o/n.e.k.o/vrm-springbone-physics)
- Bài báo 2022 tối ưu three-vrm: một mô hình trên desktop chỉ giữ ~60 fps, nút thắt ở render skinned mesh — [IOS Press ATDE221162](https://ebooks.iospress.nl/pdf/doi/10.3233/ATDE221162)

### Inferences
- **Mắt**: yaw = (eyeLookOutL − eyeLookInL) (nhớ đảo khi lật gương), pitch = (eyeLookUp − eyeLookDown); nhân biên độ ~25° yaw / 15° pitch; mắt cartoon thường dùng dịch UV/texture con ngươi rẻ hơn xương. Trẻ nhỏ hay nhìn màn hình chứ không nhìn camera → có thể thêm "nhìn ngẫu nhiên nhẹ" khi tín hiệu yếu.
- **Chớp**: điểm eyeBlink thường không đạt 1 → ngưỡng ~0.45–0.55 có trễ (hysteresis) rồi phát animation chớp 120–150 ms; khi bé nghiêng đầu nhiều, đồng bộ hai mắt (lấy max) để tránh nháy lệch giả.
- **Tai/tóc rẻ**: mỗi chuỗi 2–3 xương, mỗi xương một lò xo tắt dần theo vận tốc đầu (`v += (target - x)*k - v*d; x += v*dt`), k≈120, d≈12, kẹp dt ≤ 1/30 s. Chi phí không đáng kể so với nạp VRM đầy đủ; không cần three-vrm nếu nhân vật là GLB tự làm (tránh thêm ~vài trăm KB thư viện vào bản build tuỳ biến).
- Dùng VRM chỉ đáng nếu muốn nhận nhân vật VRoid có sẵn (VRM có expression chuẩn, spring bone sẵn).

### Gaps
- Không tìm thấy benchmark spring bone three-vrm trên iPad/iPhone.

## 5. Hiệu năng iPad cũ: giới hạn morph target, polycount/texture, draw call, chạy landmarker mỗi khung hay mỗi 2 khung + nội suy, OffscreenCanvas WebGL trong Worker, bộ nhớ, FPS

### Takeaway
three.js (từ r133) gói morph vào texture trên WebGL2 nên số morph target không còn bị giới hạn 8 như kiểu attribute cũ, nhưng chi phí shader tỉ lệ với số target đang hoạt động và đã có báo cáo lỗi/giảm tốc morph trên GPU di động; giữ ít shape, ít đỉnh vùng mặt. OffscreenCanvas WebGL trong Worker chỉ có từ iPadOS 17 và có lỗi trên phần cứng cũ (WebGL-via-Metal phá FBO/offscreen trên iPad iPadOS 16.7/17.7) — **không nên chuyển render sang Worker** cho iPad cũ. Không có số FPS công khai cho Face Landmarker trên iPad.

### Cited Findings
- Hỗ trợ >8 morph target (dùng texture) có từ three.js r133 — [three.js forum](https://discourse.threejs.org/t/texture-based-morph-targets-with-meshopt-compressed-mesh/36799); morph lưu trong float texture trên WebGL2, giới hạn bởi giới hạn texture thiết bị — [three.js forum](https://discourse.threejs.org/t/gltf-morph-animation-retention-limits/41762)
- Giới hạn cũ 8 target hoạt động/đỉnh (kiểu attribute) — [three.js forum](https://discourse.threejs.org/t/limit-8-blendshapes-on-the-fbxloader/3906)
- PR #27768 thảo luận giảm hiệu năng morph trên di động khi đổi cách đọc texel/định dạng texture morph (trạng thái chưa xác nhận) — [three.js PR #27768](https://www.github.com/mrdoob/three.js/pull/27768/files)
- Issue "Morph targets broken on some mobile devices using WebGL 2" (#24545, 2022) — [Lightrun mirror](https://lightrun.com/answers/mrdoob-three-js-morph-targets-broken-on-some-mobile-devices-using-webgl-2)
- Babylon.js: skinning + morph trên iOS gặp lỗi; thiết bị Samsung phải giảm số morph hoạt động để dưới giới hạn attribute — [Babylon forum iOS](https://forum.babylonjs.com/t/skinned-mesh-morpher-dont-mix-well-on-ios/4079); [Babylon forum S9](https://forum.babylonjs.com/t/morph-targets-on-samsung-s9-exynos-9810-is-broken/32701?page=2)
- OffscreenCanvas: Safari 16.4 chỉ có 2D; WebGL trong OffscreenCanvas cần iOS/iPadOS 17; Safari 17.1 trên macOS Ventura không có WebGL trong worker → phải feature-detect ngay trong worker — [WebKit bug 183720](https://bugs.webkit.org/show_bug.cgi?id=183720); [WebKit bug 263010](https://bugs.webkit.org/show_bug.cgi?id=263010)
- Báo lỗi Safari 17.4.1 render OffscreenCanvas không chạy trên mac và iOS — [WebKit bug 274301](https://bugs.webkit.org/show_bug.cgi?id=274301); WebGL không có trong sub-worker trên Safari 17 — [WebKit bug 266825](https://bugs.webkit.org/show_bug.cgi?id=266825)
- 10/2024: "WebGL via Metal on iOS breaks fbo / offscreen canvas on older hardware" (iPad iPadOS 17.7 và 16.7.10), tắt cờ WebGL-via-Metal thì hết — [WebKit bug 281763 (mailing list)](https://lists.webkit.org/pipermail/webkit-unassigned/2024-October/1190940.html) (không mở được trang, chỉ có tóm tắt từ kết quả tìm kiếm)
- Số đo duy nhất tìm thấy (bên thứ ba, tự công bố, iPhone 16 Pro Safari iOS 18): MediaPipe face ~9 ms suy luận, 60 fps với WebGPU — [README @svenflow/micro-facemesh](https://cdn.jsdelivr.net/npm/@svenflow/micro-facemesh@0.1.2/README.md)
- Tài liệu chính thức: chạy `detectForVideo()` trong vòng rAF chặn main thread, khuyên dùng Web Worker; GPU delegate trên web dùng WebGL/WebGPU — [web guide](https://developers.google.com/edge/mediapipe/solutions/vision/face_landmarker/web_js)

### Inferences
- **Ngân sách đề xuất cho iPad A10/A12** (suy luận, cần đo): một nhân vật ≤ 15–25k tam giác, ≤ 3–5 draw call (gộp vật liệu), 1 texture 1024² (KTX2/ETC1S nếu có, hoặc PNG 1024 nén màu phẳng — toon không cần texture chi tiết), morph chỉ trên **mesh mặt tách riêng** (vài nghìn đỉnh) với ≤ 16 shape; thân/tai dùng xương. Đặt `renderer.setPixelRatio(min(devicePixelRatio, 1.5))` hoặc thấp hơn trên máy yếu.
- **Không bật morph trên mesh có skinning lớn** nếu tránh được: tách đầu (morph + 1 xương cha) khỏi thân (skin) để né tổ hợp skin+morph từng gây lỗi trên iOS.
- **Landmarker mỗi khung vs mỗi 2 khung**: hiện Studio đã chạy face + segmentation + gesture. Trên A10/A12 đề xuất: face mỗi khung camera nếu ≤ 30 fps camera, nếu không thì mỗi 2 khung; render 30–60 fps và **nội suy** (lerp blendshape, slerp quaternion) giữa 2 kết quả gần nhất kèm dự đoán nhẹ; gesture xuống mỗi 3–4 khung khi chế độ avatar bật; chế độ Animoji không cần segmentation (tắt hẳn → tiết kiệm lớn nhất).
- **Bộ thích nghi**: đo thời gian suy luận trung bình 2 s đầu; nếu > 40 ms thì tự hạ (bỏ segmentation, giảm pixel ratio, face mỗi 2 khung). Khớp quy tắc "không chặn giao diện".
- **OffscreenCanvas render trong worker**: lợi ích nhỏ (three.js render một nhân vật nhẹ), rủi ro lớn trên iPad cũ (iPadOS 16 không có, 17.x có lỗi). Giữ render trên main thread; chỉ ML trong worker như hiện tại.
- Bộ nhớ: iPad A10 (2–3 GB RAM) dễ bị Safari kill tab; giữ tổng GLB nhân vật < 2–3 MB, giải phóng (`dispose`) nhân vật cũ khi đổi.

### Gaps
- Không có số FPS/ms công khai cho Face Landmarker trên iPad A10/A12 hay iPadOS 16–18; không có số đo three.js morph trên các máy này. Cần đo bằng thiết bị nhà.
- Không xác nhận được trạng thái cuối của PR #27768 và issue #24545, và trạng thái bug 281763 (trang bị 403).
- Không xác minh được MAX_VERTEX_ATTRIBS / MAX_TEXTURE_SIZE cụ thể của GPU A10/A12 trong Safari.

## 6. Ánh sáng/render kiểu "phim hoạt hình 3D" (toon vs PBR, MeshToonMaterial, rim light), khớp độ sáng camera

### Takeaway
Không tìm được nguồn so sánh trực tiếp trong đợt này; khuyến nghị dựa trên hiểu biết kỹ thuật: MeshToonMaterial (gradientMap 3–4 bậc) + rim light bằng onBeforeCompile hoặc fresnel, hoặc MeshStandardMaterial roughness cao + môi trường dịu cho "phim Pixar" — cả hai đều rẻ với một nhân vật.

### Cited Findings
- three.js có MeshToonMaterial (đổ bóng bậc theo gradientMap) — [three.js docs MeshToonMaterial](https://threejs.org/docs/#api/en/materials/MeshToonMaterial) (tài liệu tham chiếu chung, không đo hiệu năng)

### Inferences
- **Toon** (MeshToonMaterial, gradientMap 3 bậc, `NearestFilter`) rẻ hơn PBR và hợp "hoạt hình dễ thương"; thêm viền (outline) bằng mesh nhân bản lật mặt (inverted hull) tốn thêm 1 draw call/mesh — chấp nhận được.
- **"Phim 3D" kiểu Pixar** hợp hơn với MeshStandardMaterial (roughness 0.6–0.8, metalness 0) + HemisphereLight + 1 directional + rim light (directional phía sau) — vẫn chạy được trên A12 nếu không bật shadow map. Tránh environment map HDR lớn (tốn bộ nhớ); dùng RoomEnvironment nhỏ hoặc PMREM 64–128.
- **Khớp độ sáng camera**: lấy mẫu độ sáng trung bình vùng mặt bé (đã có landmark) trên canvas thu nhỏ 32×32 mỗi ~500 ms → điều chỉnh `light.intensity`/`toneMappingExposure` trong khoảng hẹp (±30%) và màu ấm/lạnh nhẹ. Trong chế độ thay đầu điều này quan trọng để đầu không "dán" lên.
- Bật `renderer.outputColorSpace = SRGBColorSpace` và tone mapping ACES/AgX nhất quán với video nền để màu khớp.

### Gaps
- Đợt này không thu thập được bài viết/benchmark về toon vs PBR trên iPad hay kỹ thuật khớp ánh sáng với video trong trình duyệt.

## 7. Phương án 2D: rối 2D (mesh deform), Live2D Cubism Web SDK (giấy phép), Rive state machine điều khiển bằng số, rối SVG — chi phí vs sức hút, cái nào chạy trên iPad cũ

### Takeaway
Rive (canvas-lite ~222 KB gzip, state machine nhận input số) là phương án 2D đẹp và rẻ nhất để lái bằng blendshape; Live2D đẹp nhất cho mặt 2D nhưng **giấy phép loại trừ "Expandable Applications như hệ thống avatar"** khỏi miễn phí cho doanh nghiệp nhỏ và phân loại theo doanh thu → rủi ro pháp lý cho ứng dụng kiểu "bé tự điều khiển nhân vật". Rối SVG/canvas tự viết rẻ nhất, sức hút thấp hơn.

### Cited Findings
- Live2D: nội dung do doanh nghiệp nhỏ/cá nhân có doanh thu năm < 10 triệu yên không cần hợp đồng, **nhưng** "SDK Release License does not apply to works that include Expandable Applications such as avatar systems" — [Live2D Help](https://help.live2d.com/en/?p=2172); [Live2D SDK license](https://www.live2d.com/en/sdk/license/)
- Live2D phân hạng theo doanh thu (< 10 triệu yên nhỏ; < 100 triệu vừa; > 100 triệu lớn); phí cơ bản ~¥240.000 (vừa) / ¥1.200.000 (lớn) × số nền tảng (iOS, Android, HarmonyOS, Web); có gói recurring-revenue cho app có quảng cáo/thuê bao; nguồn khác nhau nêu ngưỡng 10 hoặc 20 triệu yên — [Live2D SDK license](https://www.live2d.com/en/sdk/license/); [running plan](https://www.live2d.com/en/sdk/license/running_plan01/)
- Rive web: `@rive-app/webgl2` là gói khuyến nghị (Rive Renderer trên WebGL2), `@rive-app/canvas` dùng Canvas2D; `canvas-lite` cùng API nhưng bỏ text/layout/audio/scripting; kích thước bảng tài liệu: canvas-lite 707 KB / 222 KB, canvas 1728/567, webgl2 2179/648 — [Rive canvas vs webgl](https://rive.app/docs/runtimes/web/canvas-vs-webgl); [Rive runtime sizes](https://rive.app/docs/runtimes/runtime-sizes.md); [npm canvas-lite](https://npmjs.com/package/@rive-app/canvas-lite)
- Rive có `enablePerfMarks` để đo — [Rive parameters](https://rive.app/docs/runtimes/web/rive-parameters)
- Kalidokit từng làm solver cho Live2D nhưng đã ngừng — [Kalidokit README](https://cdn.jsdelivr.net/gh/yeemachine/kalidokit@main/README.md)

### Inferences
- **Rive** hợp nhất cho iPad cũ: dùng `canvas-lite` (Canvas2D, không phụ thuộc WebGL2 trên iPadOS cũ), state machine có input số `mouthOpen`, `smile`, `blinkL/R`, `headYaw`, `headPitch` nối thẳng từ blendshape đã làm mượt. Nhân vật Rive vẽ vào một canvas riêng rồi `drawImage` vào canvas ghép đang được ghi. Cần người làm file .riv (Rive editor) — chi phí thiết kế, không phải code.
- **Live2D**: không khuyến nghị do điều khoản avatar system + yêu cầu theo doanh thu; nếu muốn dùng phải hỏi Live2D trước.
- **Rối SVG/Canvas tự viết** (mặt tròn, mắt, miệng vẽ bằng path nội suy): vài trăm dòng, không thư viện, chạy mọi máy; sức hút tuỳ hoạ sĩ — phù hợp làm bản đầu/dự phòng khi WebGL không có.
- Phong cách 2D dễ nhìn "giống Animoji/TikTok filter" kém hơn 3D; ưu tiên 3D toon cho máy khoẻ, 2D làm dự phòng iPad cũ.

### Gaps
- Không có số liệu hiệu năng Rive trên iPad A10/A12; không xác nhận được hỗ trợ WebGL2 của Rive trên iOS < 15 (nguồn thứ cấp mâu thuẫn — [Sygnal](https://sygnal.gitbook.io/sygnal-webflow-components/cc/sygnal-media/rive)).
- Giấy phép Rive runtime (MIT?) chưa kiểm trong đợt này.

## 8. Ghi hình: render avatar vào cùng canvas đang capture, đồng bộ âm thanh

### Takeaway
Giữ một canvas ghép duy nhất (video/nền + nhân vật three.js + hiệu ứng) làm nguồn `captureStream`, vẽ nhân vật vào đó trong cùng vòng rAF; không có nguồn mới riêng trong đợt này, các khuyến nghị dưới đây là suy luận dựa trên kiến trúc hiện có (bản 172–173 đã xử lý onstop WebKit).

### Cited Findings
- Bản 172 của dự án đã ghi nhận WebKit 232981 (onstop không tin cậy) và ghép clip khi có đoạn cuối hoặc sau 1,5 s — lịch sử commit `411c2f3a` trong repo (nguồn nội bộ).
- Tài liệu MediaPipe: chạy nhận dạng trên main thread chặn giao diện; dùng worker — [web guide](https://developers.google.com/edge/mediapipe/solutions/vision/face_landmarker/web_js)

### Inferences
- **Một canvas WebGL hay hai lớp?** Cách rẻ: renderer three.js có canvas riêng `alpha:true`, mỗi khung `ctx2d.drawImage(threeCanvas, …)` lên canvas ghép (cần `preserveDrawingBuffer:false` là được nếu drawImage ngay sau `renderer.render` trong cùng task). Cách tối ưu hơn: vẽ video làm texture nền ngay trong cảnh three.js và capture thẳng canvas WebGL — bớt một lần copy, nhưng thay đổi kiến trúc ghép hiện tại.
- **Chế độ thay đầu**: thứ tự vẽ = nền → người (đã giấu vùng đầu) → nhân vật → hiệu ứng tay/khung; tất cả cùng một khung rAF để đầu không trễ so với thân (thân dùng khung video hiện tại, đầu dùng kết quả mặt của khung trước → lệch 1 khung; có thể giữ video trễ 1 khung để khớp, đổi lại tăng trễ hiển thị).
- **Âm thanh**: lấy track mic từ cùng `getUserMedia` (hoặc qua AudioContext nếu trộn nhạc nền bằng MediaStreamDestination) rồi `new MediaStream([...canvasStream.getVideoTracks(), ...audioTracks])`. Lệch hình–tiếng chủ yếu do canvas tụt khung; giữ FPS ổn định quan trọng hơn mọi chỉnh sửa khác. Có thể đổi giọng ngộ nghĩnh (pitch shift) qua AudioWorklet cho hợp nhân vật.
- **Nhép môi khi bé nói nhưng mặt khuất**: có thể dùng biên độ mic (AnalyserNode) làm jawOpen dự phòng khi không thấy mặt.

### Gaps
- Chưa tìm nguồn ngoài về độ lệch A/V của MediaRecorder + captureStream trên Safari iPadOS 17–26; cần đo trên máy.
