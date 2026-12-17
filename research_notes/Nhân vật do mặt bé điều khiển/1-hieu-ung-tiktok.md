# Hiệu ứng nhân vật do khuôn mặt điều khiển trên TikTok, Snapchat, Meta, CapCut, Memoji: cơ chế và vì sao được ưa chuộng

Ghi chú (17/12/2026): khoảng 25 lượt tìm/đọc. Tài liệu chính thức của Effect House (effecthouse.tiktok.com) không đọc được: trả về 404 và công cụ tìm không lập chỉ mục. Vì vậy phần kỹ thuật chủ yếu dựa vào tài liệu Snap Lens Studio. Đây là công cụ tương đương, có cùng các khối xây dựng (Face Mesh, Head Binding, expression weights, occluder). Chỉ ghi lại cơ chế, không chép tên hay hình nhân vật thương hiệu.

## 1. Những hiệu ứng nhân vật theo mặt từng thịnh hành (2020–2026), kèm số liệu

### Takeaway
Có hai họ hiệu ứng rất khác nhau, dù người xem đều gọi là "biến thành hoạt hình":
- (a) **Lens/hiệu ứng thời gian thực**: mặt điều khiển nhân vật hoặc đầu 3D, chạy trên máy, có độ trễ thấp. Ví dụ: Cartoon 3D Style, Crying, Bitmoji head, Animoji.
- (b) **Ảnh hoặc video AI tạo sinh** kiểu "Pixar-like": chủ yếu là mẫu CapCut áp lên ảnh tĩnh, xử lý trên máy chủ, không theo mặt trực tiếp.

Số liệu đáng tin nhất là của Snap (hàng tỷ lượt xem). Với TikTok, không tìm được số liệu chính thức cho từng hiệu ứng cụ thể trong 2025–2026.

### Cited Findings
- Snap công bố top lens toàn cầu năm 2022 là: 1) Crying Lens, "đã được xem hơn 9,8 tỷ lần kể từ khi ra mắt"; 2) Shook; 3) Cartoon Kid; 4) Cute Anime. Cả 4 đều là lens biến đổi khuôn mặt hoặc biến mặt thành hoạt hình. Ở Úc, Tongue Twister (lens lè lưỡi) đứng thứ 3. Lens trên Snapchat được bật khoảng 6 tỷ lần mỗi ngày — [iTWire](https://itwire.com/your-it-news/entertainment/snapchat-reveals-the-most-popular-lenses-and-top-trends-of-2022)
- Lens 3D Cartoon (mặt kiểu hoạt hình Disney) được cho là đạt "hơn 7 tỷ lượt xem", 2,8 tỷ lượt hiển thị trong tuần đầu. Con số này chỉ thấy trong bản tóm tắt kết quả tìm kiếm, chưa đọc được nguồn gốc nên cần coi là chưa kiểm chứng — [kết quả tìm kiếm Snap/ARInsider](https://arinsider.co/2020/12/14/data-dive-snapchat-lenses-keep-rolling/); trang Snap "Lens on the Year 2021" không ghi số liệu cho từng lens — [Snap Newsroom](https://newsroom.snap.com/lens-on-the-year-2021)
- Lens cộng đồng của Snap có hơn 1 nghìn tỷ lượt xem. Lens phổ biến nhất đạt tới 3 tỷ lượt xem. Hơn 180 triệu người xem lens mỗi ngày. Lens Studio 3.3 có mẫu (template) "biến khuôn mặt thành nhân vật 3D hoạt hình" — [ARInsider 12/2020](https://arinsider.co/2020/12/14/data-dive-snapchat-lenses-keep-rolling/)
- Lens Cartoon Face của Snapchat có từ khoảng tháng 12/2020. Người dùng thường quay bằng Snapchat rồi đăng lên TikTok. Hashtag #CartoonFilter được ghi nhận hơn 47,4 triệu lượt xem, nhưng bài không ghi rõ năm — [Elite Daily](https://www.elitedaily.com/p/why-dont-i-have-a-cartoon-face-filter-on-tiktok-this-snapchat-lens-requires-a-few-steps-55267896); [Distractify](https://www.distractify.com/p/cartoon-filter-on-tiktok)
- Bộ lọc "AI Pixar Character" lan truyền trên TikTok khoảng tháng 9–10/2024. Thực chất đây là **mẫu CapCut áp lên ảnh**, không phải camera trực tiếp: làm mịn da, tăng màu, thêm nét mặt kiểu Pixar. Bài viết không có số liệu cụ thể — [Dexerto](https://dexerto.com/tiktok/how-to-get-the-ai-pixar-character-filter-on-tiktok-2287522)
- TikTok có nhiều bộ lọc AI hoạt hình theo phong cách (anime, kiểu sitcom hoạt hình, kiểu Disney…). Nguồn là trang SEO, không có số liệu — [Filmora](https://filmora.wondershare.com/trend-topic/tiktok-ai-filter.html)
- Bộ lọc AI Mermaid (5/2025) có hơn 5,4 triệu video tính đến 28/5/2025. Có video đạt 11 triệu lượt xem trong 6 ngày. Bộ lọc này là AI biến hình, không phải nhân vật theo mặt — [Know Your Meme](https://amp.knowyourmeme.com/memes/tiktok-ai-mermaid-filter)
- Các hiệu ứng "đầu thành vật/con vật" vẫn được quảng bá năm 2026. Ví dụ: lens biến đầu thành quả dâu nhưng **giữ lại mắt và miệng thật** (kỹ thuật face inset), hiệu ứng biến mặt thành đầu ngựa. Nguồn là trang quảng cáo của Filmora — [Filmora strawberry](https://filmora.wondershare.com/trending-topic/strawberry-filter.html); [Filmora horse face](https://filmora.wondershare.com/templates/horse-face-filter.html)
- Các bộ lọc mặt trên TikTok "đạt hàng triệu lượt xem nhưng gây tranh cãi" — [Good Morning America](https://www.goodmorningamerica.com/wellness/story/tiktok-face-filters-rack-up-millions-of-views-while-stirring-up-controversy-97443381)
- Bộ lọc "Teenage" (2/2023) của TikTok là hiệu ứng AI biến đổi tuổi, trông rất thật — [TechCrunch](https://techcrunch.com/2023/02/24/tiktoks-teenage-filter-has-us-confronting-our-own-mortality); bộ lọc AI siêu thực khiến người dùng sốc — [PetaPixel](https://petapixel.com/2023/03/01/hyper-realistic-ai-face-filter-shocks-tiktok-users/)

### Inferences
- Các lens có lượt xem lớn nhất đều cho thấy **phản ứng tức thì và hài hước** của chính người dùng: khóc giả, mặt "shook", mặt hoạt hình trẻ con, lè lưỡi. Đó là hiệu ứng cho cảm giác "gương thần": mặt mình cử động thì nhân vật cử động theo ngay. Đây là loại phù hợp nhất để làm offline với MediaPipe.
- Các trào lưu AI "Pixar-like" năm 2024–2025 phần nhiều là ảnh tĩnh do máy chủ tạo ra. Không thể và không nên làm bản offline cho trẻ: cần máy chủ, gửi ảnh mặt trẻ ra ngoài.
- Clip TikTok mà chủ dự án thích nhiều khả năng thuộc họ (a): đầu hoặc nhân vật 3D bám theo đầu, có nháy mắt, há miệng.

### Gaps
- Không có số lượt dùng chính thức cho từng hiệu ứng TikTok 2023–2026. TikTok Creative Center không đọc được qua công cụ.
- Không xác minh được con số "7 tỷ lượt xem" của lens 3D Cartoon từ nguồn gốc của Snap.
- Không tìm được báo cáo xu hướng 2026 (Later, Hootsuite) nói riêng về hiệu ứng nhân vật theo mặt.

## 2. Cách xây dựng trong Effect House / Lens Studio / Meta Spark

### Takeaway
Công thức chung gồm 5 phần, và cả năm đều có tương đương trong MediaPipe (478 điểm, 52 blendshape, ma trận tư thế đầu):
1. Theo dõi mặt để lấy **tư thế đầu** (Head Binding) gắn vật thể 3D vào đầu.
2. Lấy **trọng số biểu cảm** (khoảng 51–52 blendshape, giá trị 0–1) truyền vào blendshape cùng tên trên mô hình nhân vật.
3. Đặt **occluder đầu** (lưới vô hình ghi chiều sâu) để che hoặc lộ đúng chỗ.
4. Thêm tùy chọn: **xoay nhãn cầu** theo mắt, **mô phỏng tóc/chuỗi vật lý**, **face inset** (khoét mắt/miệng thật dán lên vật).
5. Thêm các **bộ kích hoạt** (trigger) theo biểu cảm.

Meta Spark đã đóng cửa ngày 14/1/2025.

### Cited Findings
- Lens Studio: "Face tracking báo cáo 51 biểu cảm, mỗi biểu cảm ứng với một chuyển động cơ mặt". Mỗi biểu cảm có trọng số, ví dụ `EyeBlinkLeft` tăng khi nháy mắt. Dữ liệu đọc qua sự kiện `onExpressionWeightsUpdate`, gồm mảng names và values — [Lens Studio docs: Face Expressions](https://docs.lensstudio.com/develop/capabilities/ar/face/face-expressions)
- Mẹo trong tài liệu: trọng số **có thể không bao giờ chạm đúng 0,0 hoặc 1,0** vì mỗi khuôn mặt cho giá trị khác nhau, nên dùng ngưỡng hoặc khoảng thay vì so sánh chính xác. Muốn ẩn lưới mặt mà vẫn theo dõi thì tắt các kênh Color Mask, nhưng đối tượng Face Mesh phải luôn bật — [Lens Studio docs: Face Expressions](https://docs.lensstudio.com/develop/capabilities/ar/face/face-expressions)
- Mẫu Face Expressions (Lens Studio 4.55.1): nếu tên blendshape trên mô hình **trùng với danh sách trong API** thì mô hình "tự động được điều khiển". Có tham số **Scale nhân trọng số biểu cảm** để phóng đại mà không cần sửa mô hình, nhưng "không nên dựa vào Scale cho thay đổi lớn". Có **Eyeball Tracking**: đặt nhãn cầu dưới đối tượng mắt, `Copy Rotation` chỉ lấy góc xoay. Có Customize Expression để ánh xạ lại theo nhóm (Brows, Cheeks, Eyes, Jaw, Lips, Mouth, Face) và bảng Expressions Debug để xem trọng số — [Lens Studio 4.55.1: Face Expressions template](https://developers.snap.com/lens-studio/4.55.1/references/templates/face/face-expressions)
- Head Binding gắn vật thể 2D/3D vào các phần của mặt. Với nhiều mặt thì dùng Face Index, bắt đầu từ 0 — [Lens Studio: working with multiple faces](https://developers.snap.com/lens-studio/4.55.1/references/guides/lens-features/tracking/face/working-with-multiple-faces)
- Head Binding kết hợp tài nguyên Face Mesh tạo được **mặt nạ 3D bám mặt**. Texture vẽ theo UV của Face Mesh. Face Mesh "mô phỏng biểu cảm người dùng theo thời gian thực" — [Lens Studio: Face Mesh](https://developers.snap.com/lens-studio/references/guides/lens-features/tracking/face/face-effects/face-mesh)
- Face Morph: giữ lưới mặt chuẩn nhưng thêm blendshape để biến dạng (mặt to, cằm nhọn…), chỉnh độ mạnh qua Head Binding. Face Stretch kéo giãn các điểm trên mặt. Face Mask dán texture 2D lên da, méo theo biểu cảm — [Lens Studio: Face Morph](https://developers.snap.com/lens-studio/4.55.1/references/templates/face/face-morph); [Lens Studio: Face Effects overview](https://developers.snap.com/lens-studio/features/ar-tracking/face/face-effects-overview)
- Bitmoji Head trong Lens Studio "làm đầu Bitmoji bắt chước biểu cảm" của người dùng, lấy avatar riêng của họ và phản chiếu nét mặt theo thời gian thực — [Lens Studio: Bitmoji Avatar overview](https://developers.snap.com/lens-studio/features/bitmoji-avatar/overview); [Bitmoji 3D](https://developers.snap.com/lens-studio/platform-solutions/bitmoji-avatar/bitmoji-3d?lang=en-US)
- Bằng sáng chế của Snap ("Augmented expression system") mô tả việc **thay đầu người dùng bằng đầu 3D** bắt chước biểu cảm, bằng cách ánh xạ chuyển động điểm mốc sang các định nghĩa biểu cảm — [Justia patent 10719968](https://patents.justia.com/patent/10719968)
- Mô phỏng tóc (Hair Component): có độ cứng, giảm chấn, ma sát, trọng lực. Va chạm dùng Head Collider. Nên bắt đầu từ Hair Template vì lớp blur, "bald ML" (xoá tóc thật) và collider phải phối hợp — [Lens Studio: Hair Simulation](https://developers.snap.com/lens-studio/features/ar-tracking/face/face-templates/hair-simulation)
- Tóc và vải mô phỏng rất nặng, có thể giảm FPS — [Lens Studio: Physics overview](https://developers.snap.com/lens-studio/features/physics/physics-overview)
- Hoa tai: Ear Binding gắn vào điểm mốc tai, Head Visibility ẩn sau tóc, **Chain component** tạo đung đưa vật lý. Kỹ thuật này cũng dùng được cho tai thỏ, ăng-ten nảy — [Lens Studio: Earring Try-On](https://developers.snap.com/lens-studio/features/try-on/earring-try-on)
- Occluder đầu hiếm khi khớp đúng lưới đầu nên có khe nhỏ là bình thường. Có người tự làm occluder từ lưới đầu để che cả vai và tóc phía sau — [Snap community forum](https://support.lensstudio.snapchat.com/hc/en-us/community/posts/360062304832/comments/360010519331)
- Banuba (SDK AR thương mại) cũng dùng mô hình "action units" cho biểu cảm — [Banuba docs](https://docs.banuba.com/face-ar-sdk/effect_constructor/examples/action_units)
- Effect House cung cấp mẫu PSD chỉ chỗ đặt từng phần cho face mask, texture kích thước lũy thừa 2. Nguồn là khoá học bên thứ ba, không phải tài liệu chính thức — [Platzi](https://platzi.com/cursos/efectos-faciales-tiktok/disena-tu-face-mask-en-effect-house/)
- Meta công bố ngày 27/8/2024 đóng Meta Spark (công cụ và nội dung bên thứ ba). Từ **14/1/2025** hiệu ứng AR của bên thứ ba bị gỡ khỏi Facebook, Instagram, Messenger, chỉ giữ hiệu ứng do Meta tự làm. Lý do: ưu tiên đầu tư khác, ví dụ kính — [Meta Spark blog](https://spark.meta.com/blog/meta-spark-announcement/); [TechCrunch](https://techcrunch.com/2024/08/27/creators-are-angered-by-metas-spark-ar-shutdown-saying-theyll-be-out-of-work-with-little-notice); [Social Media Today](https://www.socialmediatoday.com/news/metas-shutting-down-spark-ar-studio/725443/)

### Inferences
- Ánh xạ sang dự án: MediaPipe trả 52 blendshape theo đúng tên ARKit (`jawOpen`, `eyeBlinkLeft`…), kèm `facialTransformationMatrixes`. Như vậy dự án có đủ "Head Binding + Face Expressions". Nếu mô hình GLB có morph target đặt **trùng tên ARKit** thì nối thẳng được, giống mẫu Lens Studio.
- "Occluder đầu" trong three.js: một lưới đầu chỉ ghi depth (`colorWrite=false`) đặt theo ma trận đầu, để tai hay vật phía sau bị che đúng. Khi muốn **giấu hẳn đầu thật**, cần nhân vật đủ to phủ kín đầu hoặc dùng segmentation (dự án đã có selfie segmentation).
- Không có tongue blendshape trong MediaPipe. Đây là hạn chế so với ARKit (xem mục 5).

### Gaps
- Không đọc được tài liệu Effect House chính thức (404). Chưa xác nhận tên các tính năng của Effect House như Head Tracker, Face Inset, Head Segmentation, Facial Expression drivers, GAN effects.
- Chưa có nguồn xác nhận hiệu ứng AI kiểu "cartoon" của TikTok chạy trên máy chủ hay trên máy. Bài Dexerto chỉ cho biết bản CapCut làm trên ảnh.

## 3. Mẹo thiết kế tạo cảm giác "phép màu"

### Takeaway
Cảm giác "đang điều khiển chính nhân vật" đến từ độ bám sát và độ trễ thấp. Thêm vào đó là: phóng đại biểu cảm (nhân trọng số), mắt xoay theo, vật lý phụ (tóc, tai, chuỗi nảy), occluder để che đúng, và trigger theo biểu cảm. Những lens được xem nhiều nhất khuếch đại một cảm xúc dễ hiểu (khóc, sốc, cười, lè lưỡi).

### Cited Findings
- Người đánh giá Animoji: "nó thật sự cảm giác như tôi đang điều khiển khuôn mặt trên màn hình". TrueDepth "theo chuyển động của tôi chính xác" nhưng vùng hoạt động nhỏ hơn — [Macworld: Animoji vs AR Emoji](https://www.macworld.com/article/3261099/android/iphone-x-animoji-vs-galaxy-s9-ar-emoji.html)
- Giới hạn khiến mất phép màu: tối quá thì ngừng theo dõi. Mặt ra khỏi khung cũng mất theo dõi, nên Apple khuyên giữ mặt trong ô — [Macworld FAQ](https://www.macworld.com/article/3235993/animoji-faq-everything-you-need-to-know-about-apples-adorable-animated-emoji.html); [iMore](https://www.imore.com/animoji-problems-and-how-fix-them)
- Quay đầu sang ngang thì cả máy có TrueDepth lẫn không có đều mất theo dõi. ARKit có bộ theo dõi mặt thứ hai không cần TrueDepth — [Worth Doing Badly](https://worthdoingbadly.com/memoji2/)
- Phóng đại bằng hệ số Scale nhân trọng số; dùng ngưỡng vì trọng số không chạm 0/1 — [Lens Studio template](https://developers.snap.com/lens-studio/4.55.1/references/templates/face/face-expressions); [Lens Studio docs](https://docs.lensstudio.com/develop/capabilities/ar/face/face-expressions)
- Vật lý phụ: tóc có stiffness/damping/gravity; Chain cho vật đung đưa — [Hair Simulation](https://developers.snap.com/lens-studio/features/ar-tracking/face/face-templates/hair-simulation); [Earring Try-On](https://developers.snap.com/lens-studio/features/try-on/earring-try-on)
- Face inset: lens đầu thành quả dâu vẫn giữ mắt và miệng thật nên vẫn thấy biểu cảm thật — [Filmora](https://filmora.wondershare.com/trending-topic/strawberry-filter.html)
- Trẻ 10–11 tuổi dùng filter chủ yếu cho vui: chuộng tai chó và lưỡi phóng đại để "làm mọi người cười" — [Phys.org (tóm tắt nghiên cứu)](https://phys.org/news/2023-04-beauty-filters-tiktok-bold-glamor.pdf)
- Âm thanh khuếch đại sức lan truyền: Snap Sounds tạo hơn 1,2 tỷ video Snap và 77 tỷ lượt xem — [Snap Newsroom](https://newsroom.snap.com/lens-on-the-year-2021)

### Inferences
- Các mẹo nên áp dụng cho Studio của bé. Đây là kinh nghiệm phổ biến trong nghề, không có nguồn trực tiếp cho từng mục:
  - Làm mượt One Euro để vừa nhanh vừa không rung (dự án đã có ở bản 173).
  - Phóng đại ×1,3–1,6 cho `jawOpen` và `browInnerUp`.
  - Chuyển động nghỉ (idle): thở, nháy mắt tự động khi mất mặt.
  - Tai hoặc đuôi nảy dùng lò xo đơn giản thay cho vật lý nặng.
  - Há miệng to thì phát hạt hoặc âm thanh, nhướng mày thì đổi nhân vật.
  - Mất mặt thì nhân vật "chờ" một cách dễ thương thay vì đứng hình.
  - Cho chọn nhiều nhân vật.
  - Ghép với nhạc nhảy sẵn có.
- Các lens kiểu "lè lưỡi" và "tai chó" được trẻ 10–11 tuổi yêu thích. Đây là hướng an toàn và vui, không chạm tới chuẩn đẹp.

### Gaps
- Chưa tìm được nguồn đo đạc về ngưỡng độ trễ (ms) cho AR mặt, hay nghiên cứu "secondary motion tăng mức yêu thích" cho filter.

## 4. Biến thể hợp với trẻ em, phê phán của phụ huynh, chính sách TikTok cho trẻ vị thành niên

### Takeaway
Phụ huynh và giới nghiên cứu chỉ trích **bộ lọc làm đẹp** (đổi kích thước mắt, môi, da), không phải nhân vật hoạt hình. Từ cuối 2024, TikTok hạn chế các hiệu ứng thay đổi ngoại hình cho người dưới 18 tuổi trên toàn cầu. Kết luận cho thiết kế: hiệu ứng cho bé phải là **nhân vật hoặc con vật hài hước**, không làm đẹp, không làm mịn da, không thu gọn mặt.

### Cited Findings
- TikTok (Diễn đàn An toàn châu Âu, 26/11/2024) cho biết sẽ triển khai toàn cầu việc **hạn chế một số hiệu ứng ngoại hình cho thiếu niên dưới 18** — [TikTok Newsroom](https://newsroom.tiktok.com/en-eu/updates-from-our-european-safety-forum-strengthening-safety-for-our-now-175-m-strong-european-community)
- Các bộ lọc bị khoá là loại "làm đẹp" như Bold Glamour, thay đổi khuôn mặt theo cách trang điểm không làm được — [PetaPixel](https://petapixel.com/2024/12/02/tiktok-will-ban-teenagers-from-using-beauty-filters); [TechCrunch](https://techcrunch.com/2024/11/27/tiktok-will-restrict-some-beauty-filters-for-under-18s/); [Engadget](https://www.engadget.com/big-tech/tiktok-is-limiting-appearance-altering-effects-for-anyone-under-18-140006448.html)
- Phạm vi gồm hiệu ứng đổi kích thước mắt, độ dày môi, màu da (theo The Guardian). TikTok sẽ giải thích rõ hơn hiệu ứng thay đổi ngoại hình thế nào và thêm tài nguyên trên Effect House cảnh báo người làm hiệu ứng — [Dawn](https://images.dawn.com/news/amp/1193020); [Tubefilter](https://www.tubefilter.com/2024/11/27/tiktok-tackles-idealized-beauty-standards-by-restricting-filters-among-under-18-users/)
- TikTok không nói cách ngăn trẻ khai sai tuổi — [Tech.co](https://tech.co/news/tiktok-restrictions-under-18s)
- Khảo sát Harris Poll cho On Our Sleeves (2023): khoảng 69% phụ huynh có con dưới 18 cho rằng app chỉnh ảnh và bộ lọc làm đẹp ảnh hưởng xấu đến hình ảnh cơ thể của con — [Medical Xpress](https://medicalxpress.com/news/2023-05-survey-parents-social-media-image.pdf); [Spectrum News](https://spectrumlocalnews.com/tx/south-texas-el-paso/news/2023/06/29/social-media-filters-impacting-children-s-body-image)
- Trẻ 10–11 tuổi dùng filter để vui (tai chó, lưỡi), nhưng bé gái cũng dùng filter để đạt vẻ ngoài lý tưởng và nhận like — [Phys.org](https://phys.org/news/2023-04-beauty-filters-tiktok-bold-glamor.pdf)
- Áo, 2024: 41% trong 400 thanh thiếu niên 11–17 tuổi chỉnh ảnh/video bằng filter để trông đẹp nhất — [Better Internet for Kids (EU)](https://better-internet-for-kids.europa.eu/en/news/new-study-about-beauty-ideals-internet)
- Bộ lọc "Bold Glamour" gây tranh luận về chuẩn đẹp độc hại — [The News](https://www.thenews.com.pk/latest/1048481-tiktoks-bold-glamour-filter-sparks-debate-over-toxic-beauty-standards)
- AAP có hướng dẫn về ảnh chỉnh sửa và trẻ em — [AAP](https://www.aap.org/en/patient-care/media-and-children/center-of-excellence-on-social-media-and-youth-mental-health/qa-portal/qa-portal-library/qa-portal-library-questions/viewing-and-creating-curated-images/)

### Inferences
- Nên ghi quy tắc cho dự án:
  - Không có bộ lọc làm đẹp: không đổi mắt/môi/da, không làm thon mặt.
  - Nhân vật phải rõ ràng là "nhân vật" (con vật, robot, quái vật dễ thương), không "nâng cấp" mặt bé.
  - Xử lý hoàn toàn trên máy, không gửi ảnh mặt đi đâu. Điều này khớp quy tắc quyền riêng tư camera ở bản 172.
- Phong cách "AI Pixar" làm mịn da (Dexerto) thực chất có yếu tố làm đẹp. Nên tránh.

### Gaps
- Chưa có nghiên cứu riêng về bộ lọc hoạt hình hay con vật ở trẻ mầm non và tiểu học. Bằng chứng hiện có chủ yếu là khảo sát, chỉ cho thấy tương quan.
- Chưa xác minh chính sách TikTok sau 2024 có thay đổi gì không.

## 5. Apple Memoji/Animoji, Snap Bitmoji 3D và mức chất lượng người dùng kỳ vọng

### Takeaway
Animoji (2017, iPhone X) đặt chuẩn: 52 hệ số blendshape ARKit (0–1), có theo dõi lưỡi từ 2018, cảm giác "điều khiển trực tiếp". Memoji (2018) thêm avatar cá nhân hoá. Snap đưa Bitmoji của chính người dùng thành đầu 3D bắt chước biểu cảm. Người dùng mong đợi: bám sát, nháy mắt và miệng khớp, không rung, không mất theo dõi khi quay nhẹ.

### Cited Findings
- ARKit `ARFaceAnchor.BlendShapeLocation`: 52 vị trí, mỗi giá trị 0,0–1,0. Có các nhóm mắt, hàm, miệng, mày, má, mũi và **lưỡi (`tongueOut`)**. Trang Apple không render được qua công cụ, nội dung này dựa trên hiểu biết chung về ARKit — [Apple Developer](https://developer.apple.com/documentation/arkit/arfaceanchor/blendshapelocation)
- Năm 2018 Apple thêm Animoji ma, koala, hổ, khủng long "**có theo dõi lưỡi**" và ra mắt Memoji (avatar tự tạo) — [TechCrunch](https://techcrunch.com/2018/06/04/apples-memoji-brings-an-animated-you-to-your-iphone)
- Animoji ra mắt cùng iPhone X (9/2017), dùng camera TrueDepth — [MacRumors](https://www.macrumors.com/2017/09/12/animoji-iphone-x-exclusive-feature/); [Wikipedia](https://en.wikipedia.org/wiki/Animoji)
- Animoji nổi đến mức các hãng khác (Samsung) làm avatar hoạt hình riêng — [Tom's Guide](https://www.tomsguide.com/us/apple-memoji-hands-on,news-27359.html)
- So sánh: Animoji theo dõi sát hơn AR Emoji của Galaxy S9, tạo cảm giác điều khiển thật — [Macworld](https://www.macworld.com/article/3261099/android/iphone-x-animoji-vs-galaxy-s9-ar-emoji.html)
- Bitmoji Head trong Lens Studio phản chiếu biểu cảm thời gian thực của chính avatar người dùng — [Lens Studio Bitmoji](https://developers.snap.com/lens-studio/features/bitmoji-avatar/overview); Bitmoji 3D xuất hiện trong AR của Snap từ 2017 qua World Lens, khi đó chưa theo mặt — [TechCrunch 2017](https://techcrunch.com/2017/09/14/snapchat-brings-bitmoji-to-the-real-world-with-world-lenses/)

### Inferences
- MediaPipe Face Landmarker trả 52 blendshape theo tên ARKit. Trong số đó, `_neutral` thay cho `tongueOut`, nên **không có lưỡi**. Nếu muốn có "lè lưỡi" (trẻ rất thích, theo Phys.org và Snap Tongue Twister) thì cần mẹo, ví dụ: miệng há + dùng phân đoạn hoặc màu vùng miệng. Có thể bỏ qua ở bản đầu.
- Mức chất lượng tối thiểu để trẻ thấy "giống Memoji":
  - Nháy mắt đồng bộ (`eyeBlink`).
  - Miệng mở theo `jawOpen`.
  - Cười theo `mouthSmile`.
  - Mày nâng.
  - Đầu nghiêng/xoay theo ma trận.
  - Mắt nhìn theo `eyeLook*`.
  - Không rung (làm mượt).
  - Khung hình ổn định trên iPad.
- Ý tưởng tạo nhân vật kiểu Memoji (bé tự chọn tóc, màu, tai) khớp quy tắc "bạn đồng hành, bé được chọn" của dự án.

### Gaps
- Không đọc được nội dung trang ARKit qua công cụ. Danh sách 52 tên lấy từ hiểu biết chung, nên đối chiếu lại.
- Không có số liệu người dùng Memoji/Bitmoji 3D gần đây (2025–2026).
