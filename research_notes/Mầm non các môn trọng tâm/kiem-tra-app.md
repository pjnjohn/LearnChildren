# Kiểm tra app: toàn bộ nội dung mầm non của Bé Học Vui (bản 188, nhánh feat/them-noi-dung, 2026-12-18)

Phạm vi: chỉ đọc mã, không sửa file nào. Nguồn là file:dòng trong repo `D:/Document/MyData/2026/AI/LearnChildren` (đường dẫn tương đối từ gốc repo). Không tìm trên web: chuẩn chương trình mầm non ở đây lấy từ chú thích trong mã và QUY-TAC, chưa đối chiếu văn bản gốc (xem Gaps). Những gì các báo cáo trước đã nói (Lớp 1, Thế giới học, Mục bé dùng nhiều nhất, Thế giới tiếng Anh) chỉ nhắc lại một dòng và ghi nguồn báo cáo, không phân tích lại.

## (a) Bé mầm non chạm được tới những trò nào, mỗi trò dạy gì

### Takeaway
Với `settings.level='mn'` (mặc định của app), bé chạm được 57 trên 64 trò: 6 trò bị chặn theo lớp, còn 🎬 Studio thì tắt sẵn. Cửa nào quá 8 trò thì phần dư nằm sau nút "➕ Thêm trò". Phần "học" chính thức (4 môn theo lớp, Đếm số, Chữ cái, Tập tô) là màn đố. Phần hợp tuổi 3–5 nhất lại nằm trong cửa 🎪 Đóng vai: 29 trò, nhưng chỉ 8 trò hiện ra ngay.

### Cited Findings
**Cổng vào và lọc theo lớp**
- Lớp mặc định là mầm non: `settings = {… level:'mn' …}` — `js/core.js:25`. `levelNum()` trả 0 cho mầm non — `js/main.js:6`.
- `availGames()` lọc theo `minLevel`/`maxLevel` và theo việc bố mẹ bật trò — `js/main.js:121`. `ORDER` có 64 trò — `js/main.js:5`.
- 6 trò bị chặn với mầm non: `rhyme` (minLevel 1) `js/rhyme.js:66`, `wordday` (3) `js/wordday.js:163`, `circuit` (3) `js/circuit.js:326`, `logic` (2) `js/logic.js:206`, `nonogram` (2) `js/nonogram.js:217`, `fence` (1) `js/fence.js:182`.
- Studio tắt sẵn: `if(settings.enabled.studio===undefined) settings.enabled.studio=false` — `js/core.js:32`.
- Màn chính dạng bản đồ có các nơi: trường học = Chữ và số, vườn thú = Khám phá, 🌍 quả địa cầu = Thế giới tiếng Anh, nhà hát = Vẽ và truyện, sân chơi = Trò chơi, dãy phố = Đóng vai, bảng tin = Học tiếp, cột mốc = Nhiệm vụ, nhà = Góc của bé, và dải thế giới (làng, bể cá, tranh mới nhất) — `js/map.js:10-23`, `js/map-world.js:64-80`. Hàng "Bé thích" có tối đa 5 thẻ: Studio (nếu bật), Phòng vẽ, Ghép hình, trò hay mở, trò mới — `js/map-world.js:13-22`.
- Cửa nào quá 8 trò thì rút gọn ("mầm non mỗi cửa tối đa 8 trò"). Phần còn lại nằm sau "➕ Thêm trò" — `js/home.js:52-71`.
- Cách chia trò vào cửa — `js/home.js:6-12`. Sau khi lọc cho mầm non:
  - 🔤 **Chữ và số** (6): ➗ Toán theo lớp, 📖 Tiếng Việt, 🔢 Đếm số, 🔤 Chữ cái, ✍️ Tập tô, 🕐 Đồng hồ & tiền.
  - 🌍 **Khám phá** (6): 🌍 Tiếng Anh (màn đố), 🌍 Thế giới tiếng Anh, 🔬 Khoa học, 🦁 Nhận biết, 🚩 Cờ các nước, 🧼 Kỹ năng sống.
  - 🎨 **Vẽ và truyện** (6, thêm Studio nếu bố mẹ bật): 🎨 Phòng vẽ, 🖍️ Tô theo số, 🔗 Nối điểm, 🎹 Âm nhạc, 🧚 Truyện cổ tích, 🌙 Giờ đi ngủ.
  - 🧩 **Trò chơi** (10, hiện 8): 🎈 Chạm nhanh, 👨‍🍳 Đầu bếp nhí, 💧 Dẫn nước, 📐 Xưởng ghép bóng, 🦆 Hai bạn qua suối, 🃏 Lật thẻ, 🧩 Ghép hình, 🧺 Phân loại, 🔷 Màu & hình, ⚖️ To nhỏ nhiều ít.
  - 🎪 **Đóng vai** (29, hiện 8, còn 21 sau "Thêm trò"): place, fetch, stack, hide, garden, treasure, race, rescue, clinic, post, pizza, balance, train, float, band, tiles, village, aquarium, magic, robot, lantern, numline, jar, dressup, princess, cook, clean, dance, design.

**Toán**
- Ngân hàng câu mầm non gồm 19 hàm sinh câu: thêm/gộp (×2), bớt (×2), tách – gộp trong 10 (×2), số liền trước/sau, số lớn/bé nhất, nhiều – ít – bằng nhau (×2), quy luật (×2), trên – dưới – trái – phải (×2), đo lường, buổi trong ngày, hôm qua – ngày mai, mùa, khối 3D — `js/math.js:1796`. Bài kiểu mới: xếp 4 số trong 1–10 — `js/math.js:1890`.
- Chú thích ghi rõ đối tượng là "TOÁN MẦM NON (mẫu giáo 5–6 tuổi…)" — `js/math.js:36-40`. Nhưng tên lớp lại hiện "Mầm non (3–5 tuổi)" — `js/math.js:1876`. Hai chỗ mâu thuẫn nhau.
- 🔢 Đếm số: đếm tới 10 ("mầm non 5–6 tuổi… mới chơi 1–7, đúng liên tiếp thì 1–10"). Chạm từng vật thì vật hiện số và có giọng đọc số. Có hai kiểu bài: bỏ N vật vào giỏ, tìm hết vật đang chuyển động. Đáp án là chữ số — `js/basic.js:14-58`.
- ⚖️ To nhỏ, nhiều ít: chọn giữa 2 tranh to. 4 câu đầu chỉ hỏi to/nhỏ, sau đó mới hỏi nhiều/ít (1–6 vật) — `js/compare.js:10-17`.
- 🔷 Màu & hình: tab học màu, học hình, đố — `js/shapes.js:75-76`.
- Đóng vai có nội dung toán riêng cho mầm non (theo chú thích đầu file):
  - Bể cá: đếm 1–4 cá — `js/aquarium.js:4-5`.
  - Cân thăng bằng: đo bằng khối — `js/balance.js:3-4`.
  - Tiệm pizza: chia đều — `js/pizza.js:3-4`.
  - Bác đưa thư: ghép màu mái nhà + đếm 1–5 chấm — `js/post.js:3-5`.
  - Đua xe: đường thẳng 10 ô, xúc xắc 1–3, gấu đọc số ô — `js/race.js:8`.
  - Đội cứu hộ: thuyền chở 2–3 bạn — `js/rescue.js:5`.
  - Thợ lát gạch: 3–6 ô, gấu đếm — `js/tiles.js:3`.
  - Đoàn tàu quy luật: AB/AAB/ABB/ABC, gấu đọc to — `js/train.js:4`.
  - Mũ ảo thuật: hình giống nhau, đếm 1–5 thỏ — `js/magic.js:4-5`.
  - Cầu phao trục số: dây 0–5, vạch nào cũng ghi số — `js/numline.js:6`, `:40`.
  - Hũ gộp số: 1+1→2…→8 — `js/jar.js:5`.
  - Ngôi làng: trả giá 1–5 bằng khối — `js/village.js:5`.
  - Rô-bốt: mỗi lần chạm mũi tên đi một bước — `js/robot.js:4`.
  - Tìm kho báu: 2 chặng, mỗi chặng 1–2 bước — `js/treasure.js:5`.
  - Trốn tìm: trong, dưới, sau, trên — `js/hide.js:3-4`.
- 🕐 Đồng hồ & tiền ở mức mầm non: tiền 1.000–10.000 đ, đi chợ giá tới 10.000 đ, chỉnh kim theo nấc 30 phút — `js/clockmoney.js:51-53`, `:155`, `:276-278`, `:384-388`.

**Tiếng Việt / ngôn ngữ**
- Ngân hàng tiếng Việt mầm non có 11 hàm sinh câu: âm đầu (×2), tranh cùng âm đầu, câu đố (×2), đồng dao, nghe hiểu (×2), từ trái nghĩa, lời nói lịch sự, từ chỉ hoạt động — `js/viet.js:1193`. Chú thích ghi "5–6 tuổi… đáp án ưu tiên là hình" — `js/viet.js:1121-1122`.
- Bài kiểu mới: xếp tranh theo trình tự câu chuyện (10 chuyện) và tìm tranh cùng âm đầu — `js/viet.js:1244-1268`.
- 🔤 Chữ cái: lưới 29 chữ, nối chữ hoa – chữ thường, tìm bóng có chữ, nghe rồi chọn chữ — `js/basic.js:77-118`. Chữ cái hiện được ở mầm non tới lớp 2 (`maxLevel:2`) — `js/basic.js:330`.
- ✍️ Tập tô có 3 tab: tô số 0–9, tô chữ (29 chữ in hoa), tô **vần** (VAN1, nội dung lớp 1, hiện cả cho mầm non khi app chạy tiếng Việt) — `js/trace.js:8`, `:196-197`.
- 🏮 Phố đèn lồng mức mầm non: "nhìn hình chọn chữ cái đầu (🐟 → C), hay nhìn chữ chọn hình (M → 🐱)" — `js/lantern.js:5`.
- Truyện: câu hỏi sau truyện là chọn hình — `js/stories-quiz.js:2-12`. Gấu hỏi một câu mở ở giữa truyện, không chấm đúng sai — `js/storyask.js:2-7`. Có Truyện cười và Đồng dao — `js/stories-fun.js:2-5`. Bé thu giọng mình chỉ ở nhóm `fun`, `rhyme`, `enrhyme` — `js/stories.js:206`.
- Giờ đi ngủ kể chuỗi truyện, có lối sang nhạc ru — `js/stories.js:141-148`.

**Khoa học / thế giới**
- Khoa học mầm non gồm: con vật ở nước/bay, giác quan, thời tiết, thói quen tốt, cây xanh — `js/science.js:10-51`. Thêm `SCI_MN_X`: tiếng kêu, con vật, lớn lên thành gì, rau củ quả, bầu trời, giữ an toàn, xe cộ, chăm sóc cơ thể — `js/science.js:144-224`. Thêm `SCI_MN_SOC`: gia đình, trường mầm non, nghề nghiệp, Tết – Trung thu — `js/science.js:650-700`, `:789`.
- Bài kiểu mới: thí nghiệm nổi/chìm, pha màu, nghe âm, kéo con vật vào giỏ nước/cạn, tìm con vật biết bay — `js/science.js:3102-3110`.
- Đóng vai có thêm khoa học:
  - Vườn của bé: đào hố → gieo → tưới → nắng → hái (mầm non 3 luống) — `js/garden.js:3-5`.
  - Chìm hay nổi: đoán rồi thả — `js/float.js:3-6`.
  - Phòng khám thú cưng: chỗ đau có vòng đỏ, gấu nói tên bộ phận — `js/clinic.js:3-6`.
- 🚩 Cờ các nước: mầm non chỉ có dạng "flag", nhóm cờ dễ nhất — `js/flags.js:238`, `:276-277`.

**Kỹ năng sống / an toàn**
- 🧼 Kỹ năng sống có 5 tab: Thứ tự (mầm non 3 bước), Cảm xúc, Nên hay không nên, An toàn (bỏ câu `old` với mầm non), Cùng giải quyết — `js/lifeskills.js:53`, `:551`, `:612-619`.
- 🛁 Bé sạch sẽ có 9 cảnh chà – xả – lau — `js/clean.js:2-5`. 🍳 Bếp của bé — `js/cook.js:2-4`. 👗 Mặc đồ theo dịp — `js/dressup.js:2-5`.

**Nghệ thuật / âm nhạc**
- 🎹 Âm nhạc có 4 tab: nghe nhạc, đàn, trống, tiếng kêu con vật — `js/music.js:111-112`.
- 🥁 Ban nhạc tiết tấu mức mầm non: gõ lại 2–4 tiếng — `js/band.js:3`.
- 🖍️ Tô theo số mức mầm non: tối đa 4 màu, 14 vùng — `js/numpaint.js:49`, `:54`.
- 💃 Sàn nhảy chỉ là **bấm nút** (bắt chước chuỗi, bấm theo nhịp, tự do). Bé không cử động người — `js/dance.js:2-6`.
- Không có file `artbook.js` trong repo (danh sách `js/`). Tranh của bé được bày ở 🏠 Góc của bé — `js/corner.js:2-6`.

**Tiếng Anh, Studio**
- Thế giới tiếng Anh mầm non có 3 chủ đề (`lvl:'mn'` xuất hiện 3 lần trong `js/english-world.js`). Báo cáo trước đã đếm 22 từ, 3 truyện — `reports/Thế giới tiếng Anh hấp dẫn hơn.md:62`.
- Studio có thẻ học mầm non: Bé kể lại, Bé nói tiếng Anh, Nói theo (đồng dao, không chữ), Bé giới thiệu — `js/studio-plan.js:10-11`. Studio còn quay clip bằng camera trước, có đồ đội bám đầu, phông nền và bạn nhảy — `js/studio.js:2-8`.

### Inferences
- Bé 3–5 tuổi có rất nhiều trò. Nhưng trò "học" chính thức của mầm non là 4 màn đố theo lớp, và bảng 📋 Học tiếp (`PATH_BANKS = {math, viet, english, science}`, `js/path.js:14`) cũng dẫn bé vào chính các màn đố đó. Trong khi đó, trò hợp tuổi nhất (Đóng vai) có 21/29 trò bị giấu sau "Thêm trò".

### Gaps
- Chưa chạy app để đếm chính xác số trò hiện ra trên từng loại màn hình. Thứ tự 8 trò hiện ra phụ thuộc lịch sử mở trò (`doorSplit`, `js/home.js:61-71`).
- Chưa đọc hết lời thoại từng cảnh Đóng vai. Mức mầm non ghi ở trên lấy từ chú thích đầu file.

## (b) Đối chiếu với 5 lĩnh vực mầm non; chỗ trống, chỗ sai mức, phân biệt 3–4 / 4–5 / 5–6

### Takeaway
Lĩnh vực **nhận thức** được phủ dày. **Thẩm mỹ** khá. **Ngôn ngữ** có, nhưng nhiều câu đòi biết chữ. **Tình cảm – xã hội** mỏng và có chỗ chấm sai cảm xúc của bé. **Thể chất** hầu như không có: không có nét tiền viết, vận động thô chỉ có trong Studio đang tắt. App chỉ phân biệt tuổi trong mầm non ở đúng một chỗ: số tranh của thẻ Studio. Toàn bộ ngân hàng câu được viết cho 5–6 tuổi.

### Cited Findings
**Không phân biệt tuổi trong mầm non**
- Toán ghi "mẫu giáo 5–6 tuổi" — `js/math.js:36`. Tiếng Việt ghi "5–6 tuổi" — `js/viet.js:1121`. Đếm số ghi "mầm non 5–6 tuổi đếm tới 10" — `js/basic.js:14`.
- Chỗ duy nhất có chọn tuổi là thẻ Studio: "Thẻ học mầm non cho bé: 3–4 tuổi (kể ít tranh, 2 câu) / lớn hơn" — `js/parent.js:163`.
- Lượt đố mầm non dài 5 câu, cùng một độ dài cho mọi tuổi — `js/core.js:767`. Hồ sơ bé không có trường tuổi hay năm sinh (`js/profiles.js` không có từ khoá tuổi).

**Thể chất – vận động tinh**
- Tập tô chỉ có số, chữ in hoa và vần — `js/trace.js:8`, `:197`. Không có nét cơ bản (thẳng, cong, móc) hay đường tiền viết. Không thấy tab nào như vậy trong `GAMES.trace`.
- Kéo – thả có trong nhiều trò. Có chế độ "chạm rồi chạm" thay cho kéo "(tay bé 3–4 tuổi kéo chưa vững)" — `js/core.js:973`.
- Chà rửa bằng ngón tay — `js/clean.js:3`. Vuốt để cắt — `js/reflex.js:154`, `js/cook.js:2`.

**Thể chất – vận động thô**
- 💃 Sàn nhảy chỉ bấm nút — `js/dance.js:2-6`.
- Nhảy theo tư thế bằng camera nằm trong Studio (mầm non chỉ đo mức hăng say, có khởi động và thả lỏng) — `QUY-TAC.md:50`. Nhưng Studio tắt sẵn — `js/core.js:32`.

**Nhận thức**
- Phủ đầy đủ: đếm, so sánh, quy luật, vị trí, đo lường, thời gian, khối, khám phá khoa học, thí nghiệm (dẫn chứng ở mục a).

**Ngôn ngữ**
- Câu hỏi được đọc to ở 4 môn (`say` của math/viet/science) — `js/math.js:1954`, `js/viet.js:1310`, `js/science.js:3148`.
- Nhưng có 6/11 hàm sinh câu tiếng Việt mầm non có đáp án là **chữ**:
  - `mnAmDau` (×2): đáp án chữ in hoa "C", "B", "CH" — `js/viet.js:1125-1126`.
  - Đồng dao: "tre / me / cây / lá" — `js/viet.js:1143-1152`.
  - Trái nghĩa: "nhỏ / to / cao / dài" — `js/viet.js:1164-1173`.
  - Lời nói lịch sự: cả câu dài, ví dụ "Cháu cảm ơn bà ạ!" — `js/viet.js:1174-1182`.
  - Từ chỉ hoạt động: "chạy / ngủ / ăn / vẽ" — `js/viet.js:1183-1192`.
- `mnAmDau` còn trộn âm và chữ: "ếch → Ê", "ong → O" là nguyên âm, "nhà → NH", "trứng → TR". Bé phải biết tên chữ ghép — `js/viet.js:1123-1124`.
- Đồ Đóng vai có giọng đọc tên hai thứ tiếng (bảng `MNAME`) — `js/mini.js:10-36`. Đây là kiểu ngôn ngữ gắn với thao tác.

**Tình cảm – xã hội**
- Cảm xúc dạng "tình huống" (ví dụ "Bé được tặng quà. Bé thấy thế nào?") chỉ chấp nhận một đáp án. Chọn khác thì nghe "Chưa đúng rồi. Bé thử nghĩ lại xem nhé!" kèm âm báo sai — `js/lifeskills.js:153-183`, `:127-131`. App đang chấm sai cảm xúc của chính bé.
- Lời khi chọn sai ở tab Cùng giải quyết ("Cách này chưa hay lắm" / "That is not a kind way") — `js/lifeskills.js:606`. Báo cáo Lớp 1 đã nêu.
- An toàn mầm non: ổ điện, thuốc lạ, bơi có người lớn, lạc ở siêu thị, lửa, dao, mũ bảo hiểm, nắm tay qua đường, gặp bác sĩ — `js/science.js:197-206`. Không thấy câu về vùng riêng tư hay người lạ chạm vào người ở mức mầm non. Báo cáo Lớp 1 ghi phòng xâm hại chỉ có ở lớp 5 (`science.js:553-556`).
- Tự phục vụ (rửa tay, đánh răng, mặc đồ) có trong clean, dressup, `lifeSequence` — `js/clean.js`, `js/dressup.js`, `js/lifeskills.js:40-50`.

**Thẩm mỹ**
- Phòng vẽ, tô theo số, nối điểm, âm nhạc 4 tab, ban nhạc, thiết kế, công chúa (mục a).
- Bài hát tiếng Việt chỉ có đồng dao và ru con. Báo cáo Lớp 1 đã nêu (`songs-vn.js:2-7`).

**Sai mức / quá khó với 3–4 tuổi (và có khi cả 5–6)**
- Tô vần lớp 1 hiện cho mầm non — `js/trace.js:197`.
- Chữ in hoa ở Tiếng Việt mầm non — `js/viet.js:1126`. Phố đèn lồng mầm non cũng dùng chữ cái — `js/lantern.js:5`.
- Toán:
  - "Số nào lớn nhất: 3, 7, 2" là so sánh chữ số trừu tượng, mà giọng đọc lại bỏ mất các số: `say: "Số nào lớn nhất?"` — `js/math.js:63-65`.
  - Số liền trước/sau cũng chỉ có chữ số — `js/math.js:59-62`.
  - Hôm qua/ngày mai có đáp án chữ "Thứ Hai…" — `js/math.js:122-124`.
  - Khối 3D có đáp án chữ "Khối cầu / Khối trụ…" — `js/math.js:144-160`.
  - "Nhiều hơn" có đáp án chữ "Quả táo nhiều hơn / Bằng nhau" — `js/math.js:68-75`.
- Đồng hồ & tiền ở mức mầm non (tiền giấy 1.000–10.000 đ, giá tới 10.000 đ, nửa giờ) — `js/clockmoney.js:51-53`, `:155`, `:276-278`. Theo chú thích trong mã, chương trình toán mầm non chỉ có "buổi, thứ, mùa" (`js/math.js:38`), không có tiền hay đọc giờ.
- Trò chơi khó mà vẫn mở cho mầm non: Dẫn nước "cho tuổi 6–12, bé nhỏ chơi được màn đầu" — `js/pipes.js:3`. Hai bạn qua suối: 20 màn, phím mũi tên, hai người — `js/creek.js:3-8`.
- Cảm xúc dạng tình huống chấm một đáp án duy nhất (đã nêu ở trên).
- Gia đình: "Gia đình có ông bà, bố mẹ và các con sống chung gọi là gì? → Gia đình nhiều thế hệ" (đáp án chữ) — `js/science.js:657`.

### Inferences
- Theo hiểu biết chung về chương trình GDMN (5 lĩnh vực: thể chất, nhận thức, ngôn ngữ, tình cảm – kỹ năng xã hội, thẩm mỹ; chưa trích văn bản gốc, xem Gaps), lệch lớn nhất là ở **thể chất** và **tình cảm – xã hội**.
- Cần ít nhất hai mức trong mầm non: 3–4 tuổi (đếm tới 5, chỉ có tranh, không chữ, không so số) và 5–6 tuổi (tới 10, làm quen chữ cái, âm đầu). Chỗ cắm sẵn có rồi: `settings.level='mn'`. Thêm `settings.mnAge` (giống `parent.js:163`) để chọn ngân hàng câu và `countMax`.
- Câu lớp 1 đang lọt vào mầm non (vần, chữ in hoa, tiền, giờ) đi ngược quy tắc "đi theo lớp, không nhảy cóc" (`QUY-TAC.md:7`).

### Gaps
- Chưa có văn bản chương trình GDMN thí điểm (mục tiêu theo độ tuổi 3–4, 4–5, 5–6) để đối chiếu từng câu. Việc phân mức ở đây dựa vào chú thích trong mã và hiểu biết chung.
- Chưa kiểm câu chuyện cổ tích (Tấm Cám, Thánh Gióng…) có đoạn đáng sợ với bé 3–4 tuổi hay không.

## (c) Bé chưa biết đọc có dùng được không

### Takeaway
Bản đồ và Đóng vai dùng được mà không cần đọc. Hỏng ở 4 chỗ:
1. Đáp án chữ trong các màn đố, mà app không đọc đáp án khi bé chạm thử.
2. Menu `<select>` chọn lớp, và nút "🎓 Mầm non" trên màn chính đổi được lớp cho cả app mà không qua cổng bố mẹ.
3. Âm báo sai cùng gấu buồn ở mọi môn trừ tiếng Anh, kể cả nhiều trò Đóng vai vốn "không phạt".
4. Không có điểm dừng: màn đố và Đóng vai tự chơi tiếp sau 2,5 giây, vòng lặp không có hồi kết.

### Cited Findings
**Menu và chữ**
- Màn đố theo lớp luôn có hàng trên cùng: 🎓 cùng một `<select class="gradesel">` liệt kê "Mầm non … Lớp 12". Chữ cỡ 20px — `js/grade.js:38-41`, `css/app.css:241`. Đổi lựa chọn là đổi lớp ngay — `js/grade.js:71`.
- Nút 🎓 trên màn chính mở bảng chọn 13 lớp mà không qua cổng bố mẹ. Bé chạm là đổi `settings.level` cho cả app — `js/main.js:288-297`. Đối chiếu: nút bố mẹ thì có `parentGate` — `js/main.js:286`.
- Ô trò có biểu tượng và tên bằng chữ. Chạm vào là mở luôn, không đọc tên trước — `js/main.js:39-44`. Mở cửa thì gấu đọc tên cửa và "Bé chọn một trò nhé!" — `js/main.js:19`.
- Tab trong trò là emoji + chữ (ví dụ "🦷 Thứ tự", "🎯 Tìm chữ") — `js/lifeskills.js:613-618`, `js/basic.js:330`.

**Lời đọc**
- Câu hỏi đọc to sau 450 ms. Bé im 8 giây thì gấu chỉ và đọc lại (tối đa 2 lần). Có nút 🔊 — `js/core.js:940-950`.
- Đáp án chữ **không** được đọc khi bé chạm sai. `wrongText` chung chỉ nói "Chưa đúng, bé thử lại nhé!" — `js/grade.js:68`. Chỉ khi chọn đúng thì đáp án mới được đọc (`sayRight` với mầm non) — `js/viet.js:1311`, `js/science.js:3149`, `js/math.js:1955`.
- Chữ cái thì có đọc tên chữ khi bé chọn sai — `js/basic.js:117`.
- Báo cáo Thế giới tiếng Anh đã nêu nút chỉ có chữ trong "Bạn cáo nói nhầm" (`english-world.js:603`, `:645`).

**Cỡ vùng chạm**
- Quy tắc tối thiểu 48 px, gần 56 px — `QUY-TAC.md:20`.
- Nút đáp án to `.choice` 110–180 px, đáp án chữ `.choice.wide` cao ≥ 70 px — `css/app.css:108`, `:256`. Tab 17–26px chữ, đệm 7–10 px — `css/app.css:101`, `:436`.

**Kéo hay chạm**
- Có chế độ chạm rồi chạm thay cho kéo — `js/core.js:973`. Phân loại (`js/sort.js`) và Gắn đúng chỗ (`js/mini.js`) là kéo.

**Âm báo sai, gấu buồn**
- `sfx.bad()` là tiếng trượt 400→200 Hz — `js/core.js:230`. `Mascot.oops()` là hoạt cảnh buồn — `js/core.js:664`.
- Trong `quiz` chung, nếu trò không truyền `gentle` thì phát `sfx.bad(); Mascot.oops()` — `js/core.js:877-881`. Chỉ Tiếng Anh truyền `gentle` — `js/english.js:2555`. Vậy Toán, Tiếng Việt, Khoa học (qua `gradeGame`), Đếm số, Chữ cái, To nhỏ, Màu & hình, Cờ, Kỹ năng sống đều kêu âm sai với mầm non.
- Ngay trong các trò Đóng vai, vốn "chơi tự do, không phạt" (`QUY-TAC.md:13`, `:16`), vẫn có `sfx.bad()`:
  - Gắn đúng chỗ — `js/mini.js:382`.
  - Nghe và đưa (kèm `Mascot.oops`) — `js/fetch.js:102`.
  - Vườn — `js/garden.js:89`, `:105`.
  - Sàn nhảy ("Ồ, chưa đúng rồi") — `js/dance.js:79`.
  - Chạm nhanh — `js/reflex.js:77`.
  - Phân loại — `js/sort.js:43`.
  - Kho báu — `js/treasure.js:91`.
  - Và có trong 29 file (`grep -c "sfx.bad()"`), gồm clinic, pizza, robot, band, stack, train, post, rescue, tiles, lantern, magic, float, balance, dressup.
- Truyện: chọn sai sau truyện thì `sfx.bad()` — `js/stories.js:162`. Màn hết truyện hiện ⭐/☆ theo số câu đúng — `js/stories.js:170`. Báo cáo Lớp 1 đã nêu dòng 170.

**⭐ và 🎁**
- Bộ đếm ⭐ luôn hiện trên thanh trên của màn chính, màn chơi và trang bố mẹ — `index.html:33`, `:40`, `:45`. Mỗi câu đúng `addStar()` — `js/core.js:718`, `:852`.
- Mỗi lượt có một câu bí ẩn ⭐ kèm `Surprise.pop` — `js/core.js:779`, `:855`.
- Thanh tiến độ 🐻→🎁 — `js/core.js:777-779`.
- Rương sticker tắt sẵn (`Reward.on()` chỉ bật khi `settings.stickers===true`) — `js/reward.js:14`.

**Kết thúc phiên**
- Hết 5 câu: "Xong 5 câu – nghỉ tay rồi chơi tiếp nhé!" — `js/core.js:791`. Nhưng màn rương tự bấm "🔁 Chơi lượt nữa" sau 2,5 giây — `js/reward.js:93`, `:104`.
- Đóng vai xong cảnh thì tự sang cảnh kế sau 2,5 giây — `js/mini.js:218-235`.
- Gấu gợi ý nghỉ mặc định tắt — `js/rest.js:2-6`, `QUY-TAC.md:15`. Giới hạn giờ mặc định 0 (không giới hạn) — `js/core.js:25`.
- Chỉ Studio có màn chào kết và không tự mở thẻ tiếp — `js/studio-plan.js:7`, `QUY-TAC.md:49`.

### Inferences
- Lời mời "nghỉ tay" xuất hiện cùng lúc với việc tự chơi tiếp sau 2,5 giây là hai thông điệp ngược nhau. Với bé 4 tuổi, cả app không có điểm dừng tự nhiên. Đây là chỗ báo cáo "Mục bé dùng nhiều nhất" dặn tránh (Cooney Center, dòng 63).
- Đổi 1 dòng là áp `gentle` cho mọi môn mầm non: trong `gradeGame` lấy mặc định `gentle: g => g==='mn'||g<=3`. Thêm một cờ cho quiz cấp app (`Mini`/`quiz` đọc `levelNum()===0`) là gỡ âm báo sai khỏi Đếm số, Chữ cái, Đóng vai.

### Gaps
- Chưa đo cỡ thật trên iPad hay điện thoại dọc. Kích thước ở trên lấy từ CSS.
- Chưa nghe thử giọng đọc cho từng đáp án emoji khi bé chạm sai (có thể đọc tên emoji lạ). Không kiểm bằng máy được.

## (d) Bé 4 tuổi thích video đóng vai và clip camera: app đã có gì, còn thiếu gì

### Takeaway
App có rất nhiều đóng vai bằng tay: bếp, phòng khám, tiệm pizza, đưa thư, mặc đồ, công chúa, thiết kế, tắm rửa. App cũng có thứ làm ra được và giữ lại: làng, bể cá, tranh, phòng. Thứ duy nhất cho bé "thấy mình" là 🎬 Studio, mà Studio tắt sẵn và đang có lỗi micro/nút chờ sửa. Còn thiếu: nhân vật xuyên suốt có tên, có tính cách và biết bé (mỗi trò một bạn thú khác nhau); hoạt cảnh kiểu "tập phim" bằng tiếng Việt; một cách đưa mặt hay giọng của bé vào chính các trò Đóng vai.

### Cited Findings
- Đóng vai có nhân vật nói cả câu: "Trời mưa rồi, lấy giúp tớ cái ô!" — `js/dressup.js:3`. "Cho tớ quả táo nào!" — `js/fetch.js:3`. Bạn thú đến khám, gấu kể bệnh — `js/clinic.js:3`.
- Làm ra và giữ lại:
  - Làng lớn dần — `js/village.js:3-4`.
  - Bể cá giữ đồ trang trí — `js/aquarium.js:3-4`.
  - Tác phẩm thiết kế (tối đa 30) — `docs/TINH-NANG.md` mục D2, `js/design.js:2-6`.
  - Góc của bé bày tranh, công chúa, phòng — `js/corner.js:2-6`.
  - Dải thế giới trên bản đồ — `js/map-world.js:64-80`.
- Thấy mình:
  - Studio quay clip 15 giây bằng camera trước, đồ đội bám đầu, bạn nhảy — `js/studio.js:2-8`. Tắt sẵn — `js/core.js:32`.
  - Avatar trên bản đồ là emoji hồ sơ — `js/map-world.js:28-31`.
  - Bố mẹ chụp ảnh thật cho từng mục — `js/parent.js:415-457`.
  - Bé thu giọng đọc truyện cười, đồng dao — `js/stories.js:206`.
  - Không thấy chỗ nào đưa ảnh, clip hay giọng của bé vào cảnh Đóng vai.
- Studio đang có báo cáo lỗi "Studio micro và nút không chạy" (`reports/`). Phiên khác đang sửa dở `js/studio*.js` (git status lúc bắt đầu: M `js/studio.js`, `js/studio-cards.js`, `js/studio-dance.js`, `js/studio-plan.js`).
- Nhân vật mỗi nơi một kiểu:
  - Gấu 🐻 trong màn đố — `js/core.js:778`.
  - Cáo 🦊 ở Ngôi làng — `js/village.js:4`, và ở Thế giới tiếng Anh — `js/english-world.js:666`.
  - Ếch 🐸 ở Dẫn nước — `js/pipes.js:8`. Ong ở Hũ gộp số — `js/jar.js:8`.
  - Phần lớn trò Đóng vai tắt linh vật (`mascot:false` ở hầu hết `GAMES.*` trong `js/*.js`).
- Bằng chứng nền: ở tuổi 3–5, video chiếm khoảng ba phần tư thời gian màn hình. Trẻ quay lại vì nhân vật và công cụ tạo hình — `reports/Mục bé dùng nhiều nhất.md:7-23`. Trẻ ở nhà đã chọn trò khác, video và clip TikTok (bộ nhớ dự án "No real users yet"). Nhân vật hiện hình và biết đáp lời giúp trẻ 3–6 tuổi học toán tốt hơn — `reports/Thế giới học thu hút bé.md:31`.
- Hoạt cảnh tiếng Anh mầm non có 3 cảnh — `js/en-scenes/mn.js:2` (bản 186). Không có hoạt cảnh tiếng Việt nào.

### Inferences
- Bé thích video đóng vai và clip camera, nên đòn bẩy lớn nhất là **cho bé làm "tập phim" của mình**: Studio có đồ hoá trang theo vai (bác sĩ, đầu bếp, đưa thư) nối với chính trò Đóng vai vừa chơi. Ví dụ: xong 🏥 Phòng khám thì mời bé quay 15 giây "con là bác sĩ". Mọi mảnh ghép đã có (Studio, đồ đội, thẻ "Bé giới thiệu"). Còn thiếu cầu nối và một mặc định bật có cổng bố mẹ.
- Một nhân vật chung cho mầm non (có tên, có nhu cầu như đói, buồn ngủ, nhớ tên bé) đi qua các trò Đóng vai sẽ cho bé cái "tập phim" mà video đang cho.

### Gaps
- Không có số liệu dùng thật: GoatCounter mới chỉ có lượt thử. Không biết bé đang chạm trò nào nhiều nhất.
- Chưa kiểm Studio có chạy ổn trên iPad hay không, vì lỗi micro/nút đang được phiên khác sửa.

## (e) Cải tiến rẻ mà tác động lớn, xếp theo thứ tự

### Takeaway
Năm việc nhỏ, mỗi việc vài dòng, gỡ được phần lớn chỗ vấp cho bé 3–5 tuổi:
1. Bỏ âm báo sai và gấu buồn ở mầm non.
2. Gỡ chỗ đổi lớp mà bé chạm được.
3. Có điểm dừng thật.
4. Đọc to đáp án chữ, hoặc đổi sang tranh.
5. Dời nội dung lớp 1 ra khỏi mầm non.

Sau đó mới tới việc vừa: hai mức tuổi trong mầm non, đưa Đóng vai lên trước, nối Studio với Đóng vai.

### Cited Findings (căn cứ cho từng việc, đều đã dẫn ở trên)
1. **Không phạt ở mầm non (rẻ nhất):**
   - Mặc định `gentle` trong `gradeGame` cho `'mn'` (và lớp 1–3) — `js/grade.js:65`.
   - Trong `quiz` cũng như `Mini`/trò Đóng vai, khi `levelNum()===0` thì thay `sfx.bad(); Mascot.oops()` bằng `sfx.tap()` cộng lời đồng hành nhận nhầm — `js/core.js:881`, `js/mini.js:382`, `js/fetch.js:102`, `js/dance.js:79`, `js/sort.js:43`, `js/stories.js:162`.
   - Bỏ ⭐☆ ở hết truyện — `js/stories.js:170`.
   - Cảm xúc dạng tình huống thì nhận mọi đáp án, kèm lời "nhiều bạn thấy…" — `js/lifeskills.js:153-183`.
2. **Gỡ chỗ đổi lớp bé chạm được:**
   - Ẩn `<select>` lớp khi `settings.level==='mn'` (hoặc ≤3) — `js/grade.js:38-41`.
   - Đưa `pickLevel` của nút 🎓 qua `parentGate` — `js/main.js:288`.
3. **Điểm dừng thật cho mầm non:**
   - Sau 2–3 lượt hoặc cảnh thì hiện màn chào kết như Studio (`js/studio-plan.js:7`), thay cho tự chơi tiếp — `js/reward.js:104`, `js/mini.js:220-235`.
   - Đổi câu "nghỉ tay rồi chơi tiếp" — `js/core.js:791`.
4. **Đáp án chữ phải nghe được:**
   - Chạm sai thì đọc lựa chọn bé vừa chạm, như Chữ cái đã làm (`js/basic.js:117`), trong `gradeGame.wrongText` — `js/grade.js:68`.
   - Về lâu dài, đổi 6 hàm sinh câu tiếng Việt và 4 dạng toán có đáp án chữ sang tranh — `js/viet.js:1125-1192`, `js/math.js:63-75`, `:122-160`.
   - Thêm các số vào lời đọc của "Số nào lớn nhất" — `js/math.js:65`.
5. **Dời nội dung lớp 1 ra khỏi mầm non:**
   - Tab Tô vần chỉ hiện từ lớp 1 — `js/trace.js:197`.
   - `mnAmDau` đổi sang "nghe âm, chọn tranh" (giống `mnSame`) — `js/viet.js:1125-1128`.
   - Đồng hồ & tiền đặt `minLevel:1` hoặc cho mầm non chỉ có tab xem buổi — `js/clockmoney.js:392`.
   - Dẫn nước và Hai bạn qua suối đặt `minLevel:1` — `js/pipes.js:202`, `js/creek.js:235`.
6. **(Vừa) Hai mức tuổi trong mầm non:**
   - `settings.mnAge` ('small' 3–4 / 'big' 5–6), dùng lại công tắc của Studio — `js/parent.js:163`.
   - Mức 3–4: `countMax` tới 5 (`js/basic.js:16`), bỏ các dạng chữ số trừu tượng, lượt 3–4 câu (`js/core.js:767`).
7. **(Vừa) Đưa Đóng vai lên trước cho mầm non:**
   - Với mầm non, nâng mức trần cửa 🎪 hoặc chọn sẵn 8 trò hợp tuổi — `js/home.js:52`.
   - Học tiếp của mầm non xen trò Đóng vai có nội dung toán, như Bể cá, Đua xe, Bác đưa thư — `js/path.js:14`.
8. **(Vừa) Nối Đóng vai với Studio, phương án "tập phim của bé":**
   - Xong cảnh Đóng vai thì mời quay 15 giây trong vai đó (đồ đội theo nghề).
   - Cần bố mẹ bật Studio có cổng (QUY-TAC §5b) và phải sửa xong lỗi micro/nút trước — `reports/Studio micro và nút không chạy.md`.
9. **(Vừa) Bù lĩnh vực thể chất:**
   - Thêm tab "nét cơ bản" (thẳng, ngang, xiên, cong, vòng) vào Tập tô cho mầm non — `js/trace.js:5-8`.
   - Thêm một bài "vận động theo gấu" không cần camera vào Sàn nhảy: lời đọc kèm hình động tác, bé đứng dậy làm — `js/dance.js:2-6`.
10. **(Vừa) Tình cảm – xã hội:**
    - Thêm câu an toàn mầm non về vùng riêng tư và người lạ chạm vào người vào `science.js` ở khối "Giữ an toàn" — `js/science.js:197-206`.

### Inferences
- Việc 1–5 đều là sửa dữ liệu hoặc một điều kiện. Không cần tranh hay âm thanh mới. Theo QUY-TAC (`QUY-TAC.md:64-70`), làm xong thì làm chung một đợt, chạy bộ test một lần.
- Việc 1 trùng với mục "0. Bỏ phạt và điểm" của kế hoạch Thế giới học (`reports/Thế giới học thu hút bé.md:109`). Nên gộp vào cùng đợt, chỉ thêm phần Đóng vai và truyện mà kế hoạch đó chưa ghi.

### Gaps
- Việc 8 và 9 cần chủ dự án quyết: có bật Studio mặc định (có cổng) hay không, và có làm bài vận động không camera hay không.
- Chưa ước lượng chi phí test cho từng việc: số test phải sửa trong `tests/` khi đổi `gentle` hay ẩn `<select>`.
