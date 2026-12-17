# Làm nhân vật dễ thương, nguyên bản, có blendshape để mặt bé điều khiển (GLB, three.js, iPad cũ)

Ghi chú nghiên cứu, cập nhật ngày 17/12/2026. Mỗi ý đều có nguồn kèm theo; ý nào không tìm được nguồn thì nằm ở mục "Chỗ trống".

## 1. Máy tạo 3D bằng AI (Meshy, Tripo, Rodin, Hunyuan3D, TRELLIS…) có làm sẵn blendshape mặt hay khung xương mặt không?

### Ý chính
Không. Hiện chưa có máy tạo 3D AI nào ra được bộ blendshape mặt dùng ngay. Meshy và Tripo chỉ gắn xương thân (người, thú bốn chân), còn khung xương mặt hay blendshape vẫn phải làm tay trong Blender/Maya hoặc dùng công cụ chuyên dụng. Lưới (mesh) do AI tạo thường cần dựng lại lưới (remesh hoặc retopo) quanh mắt và miệng thì mới biến dạng đẹp.

### Nguồn đã dẫn
- Trang tính năng AI Rigging của Meshy nói bộ gắn xương tự động "builds the full body skeleton", còn "detailed facial rigs with jaw, eye, and mouth controls are still a manual step in Blender or Maya". — [Meshy AI Rigging](https://www.meshy.ai/features/ai-auto-rigging)
- Tuy vậy, một trang quảng cáo khác của Meshy lại viết rằng quy trình một chạm "generates blend shapes for facial animation", tức là chính Meshy tự mâu thuẫn. Trang tính năng ghi cụ thể hơn nên tin trang đó hơn. — [Meshy use-case character rigging](https://www.meshy.ai/use-cases/free-game-assets/character-rigging); so với [Meshy AI Rigging](https://www.meshy.ai/features/ai-auto-rigging)
- Meshy gắn xương được cho nhân vật người, thú bốn chân và kiểu "smart-rig", tự nhận ra loại khung xương. Nhân vật nên đứng tư thế chữ T hoặc chữ A, tay chân tách rõ. Nhận vào FBX/OBJ/GLB, xuất FBX/GLB có xương, trọng số da và hoạt ảnh. Thư viện có hơn 600 hoạt ảnh dựng sẵn. — [Meshy AI Rigging](https://www.meshy.ai/features/ai-auto-rigging)
- API của Meshy: gắn xương chạy tốt nhất với một nhân vật dạng người, tư thế chữ T hoặc A, mặt hướng trục +Z. Không gắn xương được cho đồ vật, nhà cửa, xe. — [Meshy API rigging](https://docs.meshy.ai/en/api/v2/rigging); [Meshy webapp rigging guide](https://docs.meshy.ai/en/webapp/guides/3d-model/rigging)
- Thuật ngữ học của Meshy: một số dịch vụ có thêm xương hàm và mắt cơ bản, còn hoạt ảnh mặt chi tiết "typically requires additional manual setup or a dedicated facial rigging tool". Chạy remesh trước khi gắn xương thường cho kết quả tốt hơn nhiều. — [Meshy glossary auto-rigging](https://www.meshy.ai/3d-glossary/auto-rigging)
- Giấy phép Meshy: gói miễn phí cho 100 credit/tháng, mô hình tạo ra được công bố theo **CC BY 4.0** (bắt buộc ghi công). Gói trả phí có giấy phép riêng, không cần ghi công. — [Meshy AI Rigging](https://www.meshy.ai/features/ai-auto-rigging)
- Tripo xuất được USD, FBX, OBJ, STL, GLB, 3MF. Chính bài của Tripo thừa nhận lưới thô "require extensive structural modification to meet FACS criteria": phải chỉnh vòng cạnh (edge loop) quanh mắt và miệng rồi chuyển blendshape sang. — [Tripo: facial rig/blendshapes for games](https://www.tripo3d.ai/game-development/game-development-facial-rig-blendshapes); [Tripo: fix AI blendshape errors](https://www.tripo3d.ai/media-production/fix-ai-blendshape-errors-animated-short-rigging)
- Một trang của Tripo nói về "fully automated facial rigging" nhưng cũng ghi rằng công cụ đó chủ yếu dành cho Unreal và không nhận lưới đầu tự làm. Chưa kiểm chứng được là Tripo xuất ra đủ 52 blendshape ARKit. — [Tripo: best blendshape generator](https://www.tripo3d.ai/content/en/use-case/the-best-blendshape-generator)
- Giấy phép Hunyuan3D (2.0, 2.1, Omni): "Territory" **loại trừ EU, Anh và Hàn Quốc**. Được dùng thương mại có giới hạn: trên 1 triệu người dùng hoạt động mỗi tháng (MAU) thì phải xin giấy phép riêng. — [Hunyuan3D-2 LICENSE (HF)](https://huggingface.co/tencent/Hunyuan3D-2/blob/main/LICENSE); [DeepWiki Hunyuan3D-Omni licensing](https://deepwiki.com/Tencent-Hunyuan/Hunyuan3D-Omni/6.1-licensing-and-legal)
- Mã nguồn TRELLIS (Microsoft) theo giấy phép MIT. Có một issue nêu lo ngại rằng TRELLIS phụ thuộc nvdiffrast, vốn có giấy phép phi thương mại của NVIDIA; chưa thấy câu trả lời chính thức. — [DeepWiki TRELLIS license](https://deepwiki.com/microsoft/TRELLIS/11-license); [GitHub TRELLIS issue #298](https://github.com/microsoft/TRELLIS/issues/298)
- Bài báo năm 2026 của Meta gọi việc dựng khung xương mặt là một trong những bước tốn công nhất của quy trình làm nhân vật. RigAnyFace ghi rằng các phương pháp tự động dựng khung xương mặt hiện chủ yếu nhắm vào đầu người. — [arXiv 2606.08043](https://arxiv.org/html/2606.08043v1); [RigAnyFace arXiv 2511.18601](https://arxiv.org/html/2511.18601v1)

### Suy luận
- Quy trình thực tế là: ảnh nhân vật (Gemini) → Meshy hoặc Tripo tạo lưới và gắn xương thân → Blender (remesh hoặc decimate) → thêm blendshape mặt bằng Faceit (mục 2) hoặc chuyển sang mặt 2D/xương (mục 3).
- Thú có mõm (mèo, cáo, cún) và khủng long càng khó, vì các công cụ tự động đều được huấn luyện trên đầu người.
- Nếu dùng Meshy gói miễn phí thì phải ghi công CC BY 4.0 trong mục "Giới thiệu" của ứng dụng, hoặc trả phí để có giấy phép riêng.
- Rodin/Hyper3D, Luma Genie, CSM: không tìm được tài liệu nào nói chúng tạo blendshape mặt. Có thể coi như giống Meshy/Tripo (chỉ ra lưới, có khi kèm xương thân), nhưng đây là suy đoán, chưa kiểm chứng.

### Chỗ trống
- Chưa có thông tin về số credit Meshy tính cho một lần gắn xương, cũng như giá gói gắn xương của Tripo (không lấy được trang giá).
- Không tìm được tài liệu blendshape của Rodin/Hyper3D, Luma Genie, CSM.
- Mixamo: không tìm lại nguồn mới. Theo hiểu biết chung, Mixamo chỉ gắn xương thân dạng người, không có mặt (chưa có nguồn trong đợt này).

## 2. Công cụ thêm 52 blendshape ARKit vào một đầu có sẵn; công sức với người không chuyên; bộ blendshape rút gọn

### Ý chính
Đường rẻ nhất mà người không chuyên vẫn làm được là **Faceit** (add-on Blender, 78–99 USD). Faceit tạo bán tự động 52 shape key ARKit, dùng được cho nhân vật hoạt hình hoặc nhân hoá (trang sản phẩm có ví dụ con thỏ). Thuê người trên Fiverr làm 52 blendshape có giá từ khoảng 50 USD mỗi đầu. Polywink nay tính từ 499 EUR cho 157 blendshape FACS và trang web đang trong tình trạng bảo trì. Nên làm một bộ rút gọn khoảng 10–14 shape để giảm công sức và dung lượng tệp.

### Nguồn đã dẫn
- Bảng giá Faceit trên Superhive (tên mới của Blender Market): Faceit 1.8 (biểu cảm ARKit) 78 USD; Faceit 2.3 (không giới hạn biểu cảm) 99 USD; Studio 289 USD. Dùng được cho "a photorealistic human, anthropomorphic or cartoon model", có ví dụ con thỏ được tạo tự động đủ 52 shape key ARKit. Các bước làm: đặt điểm mốc (landmark) lên mặt → dựng khung xương mặt bán tự động, chọn bề mặt cho từng bộ phận mặt → "bake" thành shape key. Có sẵn preset biểu cảm ARKit và công cụ nhập dữ liệu mocap ARKit. — [Faceit trên Superhive](https://superhivemarket.com/products/faceit)
- Trang Blender Market cũ ghi giá "60$". Giá này đã cũ, khác với 78/99 USD hiện tại. — [Faceit Blender Market](https://blendermarket.com/products/faceit); hướng dẫn: [Faceit docs](https://faceit-doc.readthedocs.io/)
- ARKit Toolset (8–10 USD) chỉ quản lý shape key ARKit đã có, không tạo ra shape key. — [ARKit Toolset itch.io](https://andy-hellgrim.itch.io/arkit-toolset); [Superhive](https://superhivemarket.com/products/arkit-toolset)
- Các add-on khác có tạo blendshape ARKit: FaceFlex, FaceKeys (chưa xem giá). — [Faceflex](https://blendermarket.com/products/faceflex); [FaceKeys](https://superhivemarket.com/products/facekeys)
- Polywink (trang chủ hiện tại): Blendshapes On Demand 499 EUR (157 blendshape FACS, dùng được cho mẫu từ hoạt hình đến người thật); Advanced Rig 999 EUR (236 blendshape); Motion Capture Avatar from iPhone 299 EUR. Giao trong vòng 24 giờ. Trang có banner báo đang bảo trì và đề nghị liên hệ contact@eisko.com. Trang chủ không còn nhắc tới gói 52 ARKit. — [Polywink](https://www.polywink.com/)
- Polywink có dịch vụ iPhone X/ARKit từ năm 2018 (51 shape) và bản tích hợp Unity 52 blendshape ARKit năm 2019. — [CG Channel 2018](https://www.cgchannel.com/2018/07/polywink-creates-blendshapes-and-rigs-for-any-head-model/); [CGW 2019](https://www.cgw.com/Press-Center/News/2019/Polywink-Releases-New-Facial-Animation-Solution.aspx)
- Fiverr có nhiều người nhận làm 52 blendshape ARKit, giá khởi điểm khoảng 50 USD. Một người làm tự do khác báo giá 140 EUR cho trọn bộ. — [Fiverr chombacreations](https://www.fiverr.com/chombacreations/create-52-blendshapes-for-apple-arkit); [Fiverr tanvirten](https://www.fiverr.com/tanvirten/rig-face-with-arkit-blendshapes); [Nelaire's ARKit commissions](https://nelairearkit.carrd.co/)
- Bản dịch tóm tắt từ kết quả tìm kiếm nói MediaPipe Face Landmarker xuất ra hệ số blendshape (theo bộ tên ARKit) cho web. Đây là đầu vào để điều khiển nhân vật. — [MediaPipe Face Landmarker](https://developers.google.com/edge/mediapipe/solutions/vision/face_landmarker?tab=Web)

### Suy luận
- Với một chủ dự án không chuyên, mỗi đầu nhân vật dùng Faceit có lẽ mất nửa ngày đến một ngày, nhất là lần đầu: đặt mốc, sửa vùng môi và mí mắt, bake. Đây là ước lượng, chưa có nguồn đo.
- **Bộ rút gọn đề xuất** (khoảng 12 shape), lấy từ 52 tên của ARKit: jawOpen, mouthSmileLeft/Right, eyeBlinkLeft/Right, eyeWideLeft/Right, browInnerUp, browDownLeft/Right, mouthPucker, cheekPuff, cộng thêm mouthFunnel và tongueOut nếu muốn. Bộ này đủ cho há miệng, cười, nháy mắt, ngạc nhiên, chu môi và phồng má, là những trò vui nhất với trẻ. Trong Faceit, có thể bake đủ 52 shape rồi xoá bớt trước khi xuất GLB. Hoặc thuê ngoài chỉ làm 12 shape để rẻ hơn.
- Giữ đúng tên shape theo ARKit thì code sẽ ánh xạ thẳng từ `faceBlendshapes` của MediaPipe sang `morphTargetDictionary` của three.js.
- Reallusion Character Creator/AccuFACE và Mesh2MetaHuman đều nặng, thiên về người thật, dành cho máy bàn hoặc Unreal, nên không hợp với dự án này. Chưa lấy được nguồn giá.

### Chỗ trống
- Chưa lấy được giá hiện tại và giấy phép xuất GLB của Reallusion CC/AccuFACE.
- Không tìm thấy dự án mã nguồn mở nào tạo blendshape ARKit đủ tin cậy cho đầu thú hoạt hình. Có bài báo RigAnyFace (nghiên cứu) nhưng chưa phải công cụ dùng được ngay.
- Chưa có số liệu đo thời gian làm Faceit cho người mới.

## 3. Hướng đơn giản: mắt, mí, miệng tách rời, điều khiển bằng xương hoặc đổi texture (mặt 2D trên đầu 3D)

### Ý chính
Đây là kỹ thuật rất phổ biến trong game mascot và hoạt hình nhẹ. Mắt và miệng là các "miếng dán" (decal hay plane) hoặc ô trong sprite sheet, đổi bằng dịch UV (UV offset). Con ngươi di chuyển bằng UV offset, mí mắt và hàm điều khiển bằng vài xương. Cách này không cần điêu khắc blendshape, hợp với lưới AI và rất nhẹ cho iPad cũ.

### Nguồn đã dẫn
- PlayCanvas: vẽ các biểu cảm thành lưới (ví dụ 5x5) rồi dịch UV mỗi bước 20% để đổi mặt. — [PlayCanvas forum: 2D facial animations on a 3D character](https://forum.playcanvas.com/t/2d-facial-animations-on-a-3d-character/22284)
- Godot: mắt và miệng là các plane giống miếng dán trên mặt; con ngươi là texture phủ lên, có mask và UV offset để chỉnh hướng nhìn; có thể đổi tức thì, không cần chuyển tiếp. — [Godot forum: facial expressions Blender→Godot](https://forum.godotengine.org/t/managing-3d-characters-facial-expressions-from-blender-to-godot/130242)
- Unreal: nhân đôi phần lưới mặt, trải UV ở kênh thứ hai, dùng flipbook để chọn khung hình. — [Unreal forum: overlaying a textured-on face](https://forums.unrealengine.com/t/overlaying-a-textured-on-face/351804)
- Một game làm trong Global Game Jam dùng 4 trạng thái mặt trên một sprite sheet và lật đối xứng mắt, miệng để tiết kiệm texture. — [Godot forum: Bubble Ranch GGJ 2025](https://forum.godotengine.org/t/bubble-ranch-for-global-game-jam-2025/99859/2)
- Snap Lens Studio có mẫu "Paper Head": miệng là texture riêng, trượt theo chuyển động miệng thật. Đây đúng là kiểu mặt bé điều khiển nhân vật 2.5D. — [Snap Lens Studio Paper Head](https://developers.snap.com/lens-studio/features/ar-tracking/face/face-templates/paper-head)
- Lưu ý từ Polycount: nếu UV đã dùng hết vùng 0–1 thì phải đổi cả texture lúc chạy, không dịch UV được. — [Polycount](https://polycount.com/discussion/comment/2737176)
- Pixar có bài "Eyes Without a Face": mắt và các bộ phận mặt tách rời, đặt tự do trên đầu và tô bóng riêng. — [Pixar DFF paper](https://graphics.pixar.com/library/DFF/paper.pdf)
- Có người đề nghị Reallusion hỗ trợ quy trình "2D facial organs onto 3D heads", cho thấy đây là hướng lai được quan tâm. — [Reallusion Feedback Tracker](https://www.reallusion.com/FeedBackTracker/Issue/Feature-Request-Hybrid-Character-Workflow-Mapping-2D-Facial-Organs-onto-3D-Heads)

### Suy luận
- Ánh xạ cho Studio: eyeBlink → co giãn mí mắt (scale Y) hoặc đổi sang ô "mắt nhắm"; jawOpen → xương hàm xoay, hoặc co giãn miếng miệng 2D theo trục dọc; mouthSmile → đổi ô miệng cười hoặc uốn bằng 2 xương khoé miệng; browInnerUp → dịch miếng lông mày; eyeLookIn/Out → dịch UV con ngươi; cheekPuff → co giãn xương má. Mỗi nhân vật chỉ cần khoảng 6–8 xương mặt, hoặc một atlas mặt 512×512.
- Làm vậy thì có thể lấy lưới AI (Meshy/Tripo) **xoá phần mặt AI vẽ** đi, gắn bộ mặt 2D vẽ chung cho mọi con (cùng phong cách, mắt to). Dùng chung một hệ điều khiển cho mèo, gấu, robot, khủng long. Nhân vật robot hợp nhất: mắt LED dùng texture.
- Rủi ro: trông "kém điện ảnh" hơn blendshape, nhưng trẻ 3–6 tuổi chủ yếu cần thấy nhân vật nháy mắt và há miệng đúng lúc mình làm.

### Chỗ trống
- Không tìm được hướng dẫn chuẩn nào gom đủ mắt, miệng và UV offset cho three.js. Phải tự ghép các kỹ thuật trên.

## 4. Nguồn nhân vật miễn phí, CC0 hoặc CC-BY có blendshape ARKit; giấy phép

### Ý chính
Hiếm có nhân vật thú hoạt hình CC0 hay CC-BY nào có sẵn blendshape ARKit. Ready Player Me đã đóng cửa ngày 31/01/2026. Mô hình `facecap.glb` của three.js là mặt người thật, trong ví dụ chỉ ghi "model by Face Cap" chứ không ghi giấy phép. Mô hình VRoid xuất ra là VRM có blendshape, nhưng muốn đưa vào một ứng dụng thì có thể cần xin "application creation license". Thực tế nên tự làm (mục 1–3) hoặc mua mẫu có giấy phép royalty-free.

### Nguồn đã dẫn
- Ready Player Me: Netflix mua lại (công bố 19/12/2025). Trình tạo avatar công khai, API dành cho nhà phát triển và PlayerZero ngừng ngày 31/01/2026 (một nguồn ghi 30/01). Các tệp GLB đã xuất vẫn mở được trong công cụ glTF thông thường. Các nguồn này chủ yếu là blog của đối thủ cạnh tranh. — [Wikipedia Ready Player Me](https://en.wikipedia.org/wiki/Ready_Player_Me); [FrameVR RPM Closure](https://learn.framevr.io/blog/rpm-closure); [Ryan Schultz 22/12/2025](https://ryanschultz.com/2025/12/22/); [Avatar SDK migration guide](https://avatarsdk.com/blog/2026/07/07/ready-player-me-migration-guide/)
- Ví dụ `webgl_morphtargets_face` của three.js ghi công "model by Face Cap", có liên kết tới bannaflak.com/face-cap, **không ghi giấy phép**. Ví dụ dùng KTX2Loader và MeshoptDecoder, tức là facecap.glb đã được nén meshopt và KTX2. Mã nguồn three.js theo MIT, nhưng MIT không nhất thiết áp dụng cho tài nguyên mẫu. — [three.js webgl_morphtargets_face.html](https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/webgl_morphtargets_face.html)
- Mô hình đầu gấu mèo (raccoon) trong demo MediaPipe: không tìm được giấy phép. Mã mẫu MediaPipe theo Apache 2.0. Diễn đàn Google có người hỏi giấy phép của gói `face_landmarker.task` nhưng chưa có trả lời chính thức. — [Google AI forum](https://discuss.ai.google.dev/t/mediapipe-face-landmarker-license-coverage-and-third-party-hosting-clarification/197824)
- VRoid: theo hướng dẫn chính thức (tóm tắt qua kết quả tìm kiếm, trang gốc trả lỗi 403), mesh, texture và preset do VRoid Studio cung cấp đều bán và dùng thương mại được, trừ khi có điều khoản đặc biệt. Muốn có giấy phép tạo ứng dụng thì "contact us" và công ty có thể từ chối. Mỗi mô hình có siêu dữ liệu giấy phép do tác giả đặt khi xuất. — [VRoid Studio Guidelines](https://vroid.com/en/studio/guidelines); [VIVERSE: VRM explained](https://news.viverse.com/post/vrm-models-explained)
- Có tin (từ VIVERSE, nguồn thứ cấp, chưa kiểm trên tài liệu VRoid) rằng VRM xuất từ VRoid có sẵn blendshape tương thích ARKit ("Perfect Sync"). Phong cách VRoid là anime người, không phải thú hay phong cách phim hoạt hình 3D. — [VIVERSE](https://news.viverse.com/post/vrm-models-explained)
- OpenGameArt có mục "VRoid Studio CC0 models". — [OpenGameArt VRoid CC0](https://opengameart.org/content/vroid-studio-cc0-models)
- Quaternius: Universal Base Characters (6 nhân vật, CC0) và Universal Animation Library 2 (hơn 130 hoạt ảnh, CC0) chỉ có hoạt ảnh thân. Không thấy ghi có shape key mặt. — [Quaternius Universal Base Characters](https://quaternius.com/packs/universalbasecharacters.html); [Digital Production 02/2026](https://digitalproduction.com/2026/02/10/130-animations-one-rig-zero-drama/)
- Gói "Animated Character" của Zsky có shape key Happy/Angry/Sad/Surprise…, giấy phép CC-BY 4.0. — [itch.io zsky2000](https://zsky2000.itch.io/animated-character)
- Sketchfab: "animal company – Cutie [BlendShapes]" có giấy phép CC Attribution (07/2025), chưa xác nhận tên shape theo ARKit; "head expressions" (CC BY, 2014) là đầu hoạt hình có nhiều morph target. — [Sketchfab Cutie BlendShapes](https://sketchfab.com/3d-models/animal-company-cutie-blendshapes-c5c0266aa8a04c4c887cb280e8375572); [Sketchfab head expressions](https://sketchfab.com/3d-models/head-expressions-86e58ee1bda5406480e30c796e1a2df4)
- Mẫu trả phí có ARKit: POLYPUNK Bear Cub (32 blendshape tương thích ARKit, bán trên Fab); Giant Panda Cub ARKit trên CGTrader; mèo hoạt hình CGTrader có 52 blendshape ARKit (giấy phép royalty-free). — [POLYPUNK Bear Cub](https://forums.unrealengine.com/t/polypunk-bear-cub-rigged-arkit-blendshapes/2484797); [CGTrader Panda Cub](https://www.cgtrader.com/3d-models/character/child/giant-panda-cub-arkit-blendshapes-rigged); [CGTrader cute stylized boy 54 blendshapes](https://www.cgtrader.com/3d-models/character/child/cute-stylized-cartoon-boy-3d-character-rigged-54-blendshapes)

### Suy luận
- **Không nên** đưa facecap.glb hay đầu gấu mèo MediaPipe vào sản phẩm vì không rõ giấy phép. Chỉ dùng để thử nghiệm nội bộ.
- Mẫu CC-BY trên Sketchfab dùng được nếu ghi công trong ứng dụng. Mẫu royalty-free trả phí (CGTrader/Fab) thường cho phép nhúng vào ứng dụng nhưng không cho phân phối lại tệp gốc. Lưu ý: PWA cho tải tệp GLB về được, cần đọc kỹ điều khoản "editorial/standard" của từng chợ.
- VRoid chỉ ra kiểu nhân vật người anime, không khớp yêu cầu "thú hoạt hình điện ảnh", lại vướng giấy phép ứng dụng, nên ưu tiên thấp.
- Phía Studio đã có `js/studio-mask.js` (chưa commit). Nên dùng nhân vật tự làm để giữ tính nguyên bản như quy tắc dự án.

### Chỗ trống
- Chưa kiểm được giấy phép thật của tài nguyên Face Cap (bannaflak) và đầu gấu mèo MediaPipe.
- Kenney: không tìm được gói nhân vật CC0 nào có shape key mặt (chưa có nguồn trong đợt này).
- Không lấy được nguyên văn điều khoản VRoid (Điều 11) vì trang trả lỗi 403.

## 5. Tối ưu cho iPad cũ: gltf-transform, meshopt, Draco, KTX2, số tam giác, dung lượng; ảnh hưởng của morph target

### Ý chính
Dùng `gltf-transform` với quantize + meshopt (meshopt nén được cả morph target, còn Draco thì không hợp với morph), kèm `sparse` cho morph target và KTX2 (ETC1S/UASTC) cho texture. Ví dụ facecap của three.js dùng đúng bộ đôi meshopt và KTX2. three.js trên WebGL2 lưu morph trong texture float nên gần như không giới hạn số lượng. Tuy vậy, mỗi morph target thêm khoảng 12 byte cho mỗi đỉnh, và thiết bị di động có thể biên dịch lại shader khi số morph đang hoạt động thay đổi. Vì vậy nên dùng bộ rút gọn khoảng 12 shape và tránh để số shape đang bật lên xuống liên tục.

### Nguồn đã dẫn
- `meshopt()` trong gltf-transform nén hình học, **morph target** và hoạt ảnh; nó bọc sẵn reorder và quantize. Quantize thường chạy trước khi nén. — [gltf-transform meshopt](https://gltf-transform.dev/modules/functions/functions/meshopt); [EXTMeshoptCompression](https://gltf-transform.dev/modules/extensions/classes/EXTMeshoptCompression)
- `sparse()` chuyển accessor sang dạng thưa khi tỷ lệ số 0 vượt ngưỡng (mặc định 1/3). Cách này "may significantly reduce file sizes for morph-target animation". — [gltf-transform sparse.ts](https://cdn.jsdelivr.net/npm/@gltf-transform/functions@4.3.0/src/sparse.ts)
- Diễn đàn PlayCanvas: morph target làm GLB to gần gấp đôi; mỗi morph target thêm khoảng 12 byte cho mỗi đỉnh. Một người đã dùng meshopt thành công trên mô hình có morph sau vài lần lỗi. — [PlayCanvas forum: decrease morph target sizes](https://forum.playcanvas.com/t/tricks-to-decrease-morph-target-sizes/18628)
- three.js forum: morph target dạng texture chạy được cùng lưới nén meshopt. — [three.js forum: texture based morph targets with meshopt](https://discourse.threejs.org/t/texture-based-morph-targets-with-meshopt-compressed-mesh/36799)
- three.js trên WebGL2 lưu morph trong texture float, số lượng gần như không giới hạn (theo giới hạn texture của máy). Máy không có WebGL2 thì chỉ được khoảng 4–8 morph đang hoạt động. — [three.js forum: overcoming morph target limitations](https://discourse.threejs.org/t/overcoming-morph-target-limitations/14937); [three.js forum: >8 morph targets](https://discourse.threejs.org/t/having-more-than-8-morph-targets/26859)
- Lỗi morph target trên một số thiết bị di động chạy WebGL2, có thể do giới hạn 256 uniform vector. — [Lightrun: morph targets broken on some mobile devices](https://lightrun.com/answers/mrdoob-three-js-morph-targets-broken-on-some-mobile-devices-using-webgl-2)
- Shader bị biên dịch lại khi số morph đang hoạt động (influence khác 0) thay đổi, gây giật trên di động (thread Babylon, cơ chế tương tự trong three.js). Với WebGPURenderer, mô hình nhiều morph biên dịch shader lâu. — [Babylon forum: blendshapes FPS drops](https://forum.babylonjs.com/t/babylon-blendshapes-animation-player-fps-drops-and-glitch/41884); [three.js forum: WebGPURenderer shader compile long with many morphs](https://discourse.threejs.org/t/webgpurenderer-shader-compilation-time-is-long-with-models-with-a-lot-of-morphs/60446)
- Ví dụ three.js dùng KTX2Loader (`detectSupport(renderer)`) và MeshoptDecoder để nạp facecap.glb. — [three.js webgl_morphtargets_face.html](https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/webgl_morphtargets_face.html)
- Mẫu Vite có so sánh các kiểu nén GLB trong three.js. — [klich3/threejs-gltf-with-compressions-sample](https://github.com/klich3/threejs-gltf-with-compressions-sample)

### Suy luận
- Ngân sách đề xuất cho mỗi nhân vật trên iPad cũ (iPad 6/7, A10/A12): **khoảng 8–15 nghìn tam giác**; vùng mặt có morph chỉ khoảng 2–4 nghìn đỉnh (tách mặt thành mesh riêng thì morph chỉ áp lên phần đó); **1 texture 1024² (KTX2 ETC1S)** hoặc atlas 2048² cho cả thân; **12 morph** thay vì 52. Ước tính: 3.000 đỉnh × 12 morph × 12 byte ≈ 432 KB trước nén, sau quantize + meshopt + sparse còn khoảng 100–200 KB. Toàn bộ GLB có thể dưới 1–2 MB, trong ngưỡng 2–3 MB. Đây là tính toán dựa trên con số 12 byte/đỉnh/morph, chưa đo thực tế.
- Lưới thô từ Meshy/Tripo thường hàng trăm nghìn tam giác, phải decimate hoặc remesh trong Blender (hoặc bằng tuỳ chọn đa giác thấp của chính dịch vụ) trước khi làm mặt.
- Tránh Draco cho nhân vật có morph target. Draco nén morph kém và cần bộ giải mã WASM khá nặng; meshopt hợp hơn. Đây là suy luận từ tài liệu meshopt, chưa có nguồn đối chiếu Draco trong đợt này.
- Để tránh biên dịch lại shader: giữ influence nhỏ (ví dụ 0,001) thay vì đúng 0, hoặc làm nóng shader lúc tải. Đây là suy luận từ cơ chế nêu trên, cần thử trên máy.
- Chạy `gltf-transform inspect` để xem dung lượng morph, rồi thử lần lượt `quantize → sparse → meshopt → ktx2 (etc1s)` và so sánh.
- Theo quy tắc "No UI blocking" của dự án: tải GLB ngầm, lưu đệm có giới hạn, giải mã meshopt nhanh nên không cần Worker.

### Chỗ trống
- Không có số đo chính thức về hiệu năng morph target của three.js trên iPad cũ. Phải thử trên máy thật.
- Chưa có số đo trước và sau khi nén cho một nhân vật thật có morph.

## 6. Hướng 2D: Live2D Cubism, Rive, Spine; vẽ nhân vật 2D bằng AI rồi gắn xương

### Ý chính
**Rive** hợp nhất về giấy phép: runtime theo MIT, không thu phí bản quyền hay chia doanh thu. Gói miễn phí vẫn được phát hành sản phẩm nhưng tệp xuất có màn chào (splash) Rive; gói Cadet 9 USD/tháng thì bỏ màn chào. **Live2D**: cá nhân hoặc doanh nghiệp nhỏ (doanh thu dưới 10 triệu yên/năm) được miễn giấy phép phát hành và miễn phí SDK, **trừ "Expandable Application"**. Ứng dụng VTuber theo dõi mặt bị xếp vào loại này, nên Studio (mặt bé điều khiển nhân vật) có nguy cơ rơi vào đây, cần hỏi Live2D.

### Nguồn đã dẫn
- Bảng giá Rive: Free 0 USD (tệp xuất có splash screen, 3 tệp cộng tác, 50 lần publish CLI/tháng); Cadet 9 USD/seat/tháng (không splash, tối đa 3 seat); Voyager 32 USD; Enterprise 120 USD (cho công ty doanh thu trên 10 triệu USD/năm). Gói miễn phí "you can ship what you make". Runtime "open source under the MIT license", không thu bản quyền, chia doanh thu hay phí runtime. — [Rive pricing](https://rive.app/pricing)
- Toolradar ghi Rive thêm gói Voyager 32 USD và Enterprise 120 USD ngày 03/11/2026, bỏ gói Pro. — [Toolradar Rive pricing](https://toolradar.com/tools/rive/pricing)
- Live2D SDK: "Individuals and Small-Scale Enterprises are exempted from the license and payment (except Expandable Application)". Chỉ cần giấy phép khi phát hành. Ứng dụng web được định nghĩa là nội dung không cài vào máy người dùng mà chạy qua trình duyệt. "Expandable Application" là tác phẩm có khả năng mở rộng đáng kể; ví dụ phần mềm VTuber theo dõi mặt để phát trực tiếp "falls under the category of 'Expandable Applications'" và cần ký hợp đồng riêng. — [Live2D SDK license](https://www.live2d.com/en/sdk/license/)
- Ngưỡng doanh nghiệp nhỏ là doanh thu dưới 10 triệu yên/năm; doanh nghiệp vừa dưới 100 triệu yên. Bản Cubism Editor PRO for indie phải chuyển sang PRO for business khi doanh thu đạt 10 triệu yên. — [Live2D EULA (EN)](https://www.live2d.com/eula/live2D-editor-software-license-agreement_en.html); [Live2D help](https://help.live2d.com/en/?p=2172)
- Cubism PRO giảm giá 20% đến 27/07/2026. Chi tiết giá trong bài tiếng Nhật, chưa lấy con số. — [koubo.jp](https://koubo.jp/article/99033)

### Suy luận
- "Bé Học Vui" miễn phí, doanh thu 0, nên thuộc nhóm cá nhân. Rủi ro duy nhất với Live2D là điều khoản "Expandable Application" vì có theo dõi mặt. Studio không phải công cụ phát trực tiếp mà là trò chơi có nhân vật cố định, nhưng vẫn nên hỏi Live2D bằng văn bản trước khi dùng.
- Rive: runtime web dùng WASM, dung lượng chưa rõ (xem Chỗ trống). Rive có State Machine với input số, nên đẩy thẳng jawOpen, eyeBlink, mouthSmile từ MediaPipe vào input là nhân vật cử động. Không cần blendshape 3D, chỉ cần vẽ 2D. Rive cũng hợp với ảnh nhân vật Gemini: tách lớp mắt, miệng, lông mày (bằng tay hoặc AI tách lớp) rồi gắn xương.
- Màn chào của gói Rive miễn phí có thể gây khó chịu cho trẻ. Gói Cadet 9 USD/tháng chỉ cần trả trong thời gian làm tệp; runtime vẫn MIT. Có nên trả tiền định kỳ hay không là việc chủ dự án quyết định.
- Spine: không tìm thông tin trong đợt này. Theo hiểu biết chung, Spine cần giấy phép Essential/Pro trả một lần và runtime yêu cầu người dùng có giấy phép Spine (chưa có nguồn, cần kiểm).
- Vì quy tắc dự án ưu tiên offline và nhẹ, hướng 2D (Rive) hoặc hướng 3D có mặt 2D (mục 3) đều nhẹ hơn nhiều so với 52 blendshape.

### Chỗ trống
- Chưa có dung lượng runtime web của Rive (WASM, khoảng vài trăm KB?), chưa tìm được nguồn.
- Chưa có giá và điều khoản runtime của Spine.
- Chưa có xác nhận của Live2D xem trò chơi có theo dõi mặt cho trẻ có bị coi là "Expandable Application" hay không.
- Chưa có công cụ AI cụ thể nào tách ảnh nhân vật thành lớp để gắn xương 2D (chưa tìm trong đợt này).
