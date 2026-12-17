# Kiểm tra app: các môn ngoài tiếng Anh đang hiện ra với bé thế nào, so với 🌍 Thế giới tiếng Anh

Chỉ đọc mã, không sửa file nào. Nhánh `feat/them-noi-dung`, trạng thái ngày 17/12/2026 (sau bản 187; có thay đổi chưa commit của phiên khác ở `js/english*.js`, `js/en-phonics.js`). "Nguồn" bên dưới là đường dẫn file:dòng trong repo `D:/Document/MyData/2026/AI/LearnChildren`, không phải trang web: đây là bài kiểm tra mã, không tra cứu web.

## Câu 1. Thế giới tiếng Anh làm gì để thu hút bé, và môn nào khác đã có những thứ đó?

### Takeaway
Thế giới tiếng Anh là môn duy nhất được dựng thành **một nơi có nhân vật dẫn đường**: chủ đề hiện như những nơi để chọn, mỗi chủ đề có ba cửa Nghe/Chơi/Nói, có truyện, chant, hoạt cảnh và lối sang Giờ đi ngủ, không có sao hay âm báo sai, và cảnh lớn dần khi bé quen chủ đề. Toán, Tiếng Việt, Khoa học và Kỹ năng sống vẫn là **một màn đố chung** (`gradeGame` → `quiz`), có bộ chọn lớp kiểu menu, sao ⭐ mỗi câu đúng, âm báo sai và gấu buồn. Không môn nào ngoài tiếng Anh có đủ các yếu tố đó. Vài mảnh rời rạc đã có ở chỗ khác: chương có cảnh, Bể cá, Ngôi làng, truyện, Tàu vần.

### Cited Findings

**Các yếu tố của Thế giới tiếng Anh (b) và việc môn khác có bản tương đương hay không**

| # | Yếu tố trong Thế giới tiếng Anh | Chỗ trong mã | Môn khác có chưa? |
|---|---|---|---|
| 1 | **Một nơi riêng trên bản đồ** (quả địa cầu), chạm là vào thẳng khu, không qua trang cửa | `js/map.js:15` (place `enworld`), `js/map.js:84-90` (mở thẳng `openGame('enworld')`) | **Không.** Toán và Tiếng Việt nằm chung cửa 🔤 "Chữ và số" với 6 trò khác (`js/home.js:7`). Khoa học và Kỹ năng sống nằm chung cửa 🌍 "Khám phá" với tiếng Anh (`js/home.js:8`). Âm nhạc và Truyện ở cửa 🎨 (`js/home.js:9`) |
| 2 | **Bạn đồng hành cáo 🦊 dẫn vào bằng lời và bong bóng chữ** ở mọi màn: chọn chủ đề, cửa, trò | `js/english-world.js:404-405` (`pal()`), `:409` | **Một phần.** Gấu 🐻 (Mascot) chỉ phản ứng đúng/sai và chỉ tay (`js/core.js:633`, `:879`). Các trò Đóng vai có bạn riêng (cáo ở Ngôi làng, rùa ở Bể cá: `js/village.js:4`, `js/aquarium.js:12`). Màn Toán/TV/KH không có nhân vật nói "mình cùng làm gì" |
| 3 | **Chủ đề là những "nơi" có hình, màu, tên** (thẻ to có emoji, màu riêng `--tc`); chủ đề lớp bé trước, lớp dưới để ôn (🔁), không hiện lớp trên | `js/english-world.js:410-423`, `:399-401` | **Không.** Môn theo lớp có `<select>` chọn lớp Mầm non → Lớp 12 (`js/grade.js:42-44`): bé thấy và đổi được sang mọi lớp, kể cả lớp trên. Chủ đề chỉ là dòng chữ nhỏ `mtopic` trên câu hỏi (`js/grade.js:63`). Bé không chọn được chủ đề |
| 4 | **Ba cửa Nghe / Chơi / Nói** cho mỗi chủ đề, kèm dải từ chạm-là-nghe | `js/english-world.js:493-501` | **Không.** Mọi môn khác chỉ có một kiểu "Chơi" (đố) |
| 5 | **Nghe:** truyện chữ sáng theo giọng, 🇻🇳 chạm mới hiện nghĩa; chant có bạn nhảy theo phách; đồng dao gắn vào; 🎬 hoạt cảnh có phụ đề | `:503-517`, `:525-528` (`startStories(...{noQuiz:true})`), `:530`, `:519-523` (`EnScene`) | **Rời rạc.** Truyện tiếng Việt, truyện cười, đồng dao có ở trò 📚 Truyện (`js/stories.js`, `js/stories-fun.js:5`) nhưng **không gắn với chủ đề Toán/TV/KH nào**. Tàu vần (`js/rhyme.js`) dùng chung bảng vần `VAN1` với Tiếng Việt lớp 1 |
| 6 | **Vòng "Gặp từ" năm bước:** tranh + tiếng → cử chỉ → nói cùng → cáo nói nhầm, bé sửa → phút cuối "cáo quên tên". Lấy 3 từ ít ngày gặp nhất | `js/english-world.js:579-619` | **Không.** Toán/TV/KH bắt đầu thẳng bằng câu hỏi, không có bước "gặp" trước khi bị hỏi |
| 7 | **🙊 Bạn nói nhầm:** lỗi luôn nằm ở nhân vật, bé là người sửa | `:621-654` | **Không** ở môn nào khác |
| 8 | **Nói:** mở thẳng thẻ Studio "Bé nói tiếng Anh" với từ của chủ đề (`window.EN_WORLD_TOPIC`) | `:656-`, `js/studio.js:636` | **Có công cụ, chưa nối.** Studio đã có thẻ 📖 Bé kể lại, 📢 Bé đọc to (3 lần, nghe lại lần 1 và lần 3), 🎤 Bé giới thiệu (`js/studio-cards.js:12-15`), nhưng Toán/TV không có lối mở thẳng thẻ theo bài đang học |
| 9 | **EnSeen, sổ "quen rồi":** đếm số lần gặp và số ngày; quen = n ≥ 10 và d ≥ 3 (mầm non) / 4 (lớp 1+); khoảnh khắc khi đúng ngay ở ngày thứ 3; chỉ bố mẹ xem | `js/english-world.js:337-358`; `TAI-LIEU-DU-AN.md` mục 32 | **Khác bản chất.** Môn khác có `Review` (sổ câu sai, hẹn 1/3/7 ngày: `js/review.js:2-14`), `Path` (chủ đề "vững" theo tỉ lệ đúng ngay: `js/path.js:2-14`) và `CanDo` ("Bé làm được: …" ở màn rương: `js/cando.js`). Các sổ này đo đúng/sai, không đo "đã gặp bao nhiêu ngày" |
| 10 | **Thế giới lớn dần:** chủ đề "quen rồi" (≥ 60% từ đã quen) thêm một bạn nhỏ đi lại ở cuối màn chọn chủ đề (`.ewworld`) | `js/english-world.js:383`, `:425` | **Có ở trò Đóng vai, không có ở môn.** Ngôi làng (xây bằng khối chục/đơn vị theo lớp) và Bể cá (phép tính theo lớp) giữ thành quả và hiện trên dải thế giới màn chính (`js/map-world.js:58-75`). Nhưng học Toán trong màn đố **không đổi gì** trong làng hay bể |
| 11 | **Không chấm điểm:** không `addStar`, sai không âm báo sai, không mặt buồn (`gentle`) | `js/english-world.js` không gọi `addStar`; `js/english.js:2555` (`gentle` mọi lớp) | **Không.** `quiz` gọi `addStar()` mỗi câu đúng và thêm sao ở câu bí ẩn (`js/core.js:854`, `:858`). Sai thì `sfx.bad(); Mascot.oops()` khi không có `gentle` (`js/core.js:879`). `startMath`, `startViet`, `startScience` **không truyền `gentle`** (`js/math.js:1952-1957`, `js/viet.js:1308-1312`, `js/science.js:3146-3150`). Bộ đếm ⭐ luôn hiện trên thanh trên cùng của màn chính và màn chơi (`index.html:33`, `:40`) |
| 12 | **🌙 Lối sang Giờ đi ngủ:** cùng một truyện của chủ đề đang học trong 4 tối (`EnBed`) | `js/english-world.js:361-371`; `js/stories.js:121` | **Không.** Giờ đi ngủ chỉ nối truyện tiếng Việt chung, không theo bài Toán/TV/KH bé đang học |
| 13 | **Khu bố mẹ:** "🌍 Con đã quen" theo chủ đề, khoảnh khắc, gợi ý tuần; chọn Unit ở trường (🏫 lên đầu, không khoá chủ đề khác); "👨‍👩‍👧 10 phút cùng con" | `js/parent.js:344-346`; `TAI-LIEU-DU-AN.md` mục 35 | **Thiếu.** Báo cáo lớp 1 ghi rõ: "Chỉ Tiếng Anh có '10 phút cùng con'" (`reports/Lớp 1 các môn trọng tâm.md`, bảng "Lỗi lặp lại"). Môn khác có `talk.js` (một câu gợi ý hỏi con sau lượt/truyện, `js/talk.js:2-6`) và mục "Điểm yếu" |
| 14 | **Theo học kỳ:** `enTerm()`, chủ đề `term:1/2` | `TAI-LIEU-DU-AN.md` mục 33 | **Chưa có.** Toán/TV/KH lớp 1 trộn cả năm (`reports/Lớp 1 các môn trọng tâm.md`, điều "Hai"); kế hoạch V2/V3 đã viết, chưa làm (`docs/superpowers/plans/2026-12-17-lop-1-cac-mon.md:66-95`) |
| 15 | **Giao diện riêng dịu mắt**, biến màu `--ew-*` cho cả chế độ sáng và tối | `css/app.css:1479-1494` (khoảng 81 luật `.ew…`) | Môn theo lớp dùng khung `.tabs`/`.area`/`.prompt`/`.choices` chung cho mọi trò |

**Cấu trúc hiện tại (a)**
- Màn chính mặc định là **bản đồ** (`MapHome.on()` khi bố mẹ chưa chọn dạng cửa: `js/map.js:46`). Các nơi trên bản đồ: `words` (trường học = cửa Chữ và số), `explore` (vườn thú = Khám phá), `enworld` (quả địa cầu), `create` (nhà hát = Vẽ và truyện), `play` (sân chơi), `mini` (dãy phố = Đóng vai), `learn` (bảng tin Học tiếp), `quest` (cột mốc Nhiệm vụ), `corner` (nhà của bé), cùng `world` (dải thế giới) — `js/map.js:12-23`. Bản 179 tự xếp các nơi theo `rank/aw/minPx`. Thêm một nơi chỉ cần thêm một dòng (`js/map.js:25-28`, `TAI-LIEU-DU-AN.md` mục 30).
- Chạm một nơi-cửa: avatar của bé đi tới (0,45 giây), rồi `openDoor(id)` (`js/map.js:79`, `js/map-world.js:45-51`). `openDoor` vẽ trang cửa gồm lưới ô trò; cửa chỉ có 1 trò thì mở thẳng (`js/main.js:15-20`, `:55-71`). Theo tuổi, mầm non thấy tối đa 8 ô, lớp 1–3 thấy 12, lớp 4+ thấy hết; phần còn lại nằm sau nút "➕ Thêm trò" (`js/home.js:47-49`).
- **Hàng "Bé thích"**: tối đa 5 thẻ gồm Studio (nếu bố mẹ bật), Phòng vẽ, Ghép hình, ❤️ trò mở nhiều nhất 14 ngày, 🆕 trò mới/chưa mở (`js/map-world.js:13-22`). Không thẻ nào trỏ vào một môn học, trừ khi môn đó tình cờ là trò mở nhiều nhất.
- **Dải thế giới**: nhà đã xây ở Ngôi làng, cá và đồ trang trí ở Bể cá, tranh mới nhất (`js/map-world.js:54-79`). Thành quả của các môn không có mặt ở đây.
- **Bảng tin Học tiếp** trên bản đồ: nút ▶️ cùng 🐢🐰🦁 để bé chọn mức (`js/map.js:120-131`), mở thẳng bài do `Path.plan()` chọn. Ở bản đồ **không hiện tên chương** (Chapter): `Chapter.tag` chỉ được gọi ở màn chính dạng cửa (`js/main.js:82`).
- **Vào môn:** mọi môn theo lớp gọi `gradeGame(stage, {bank, tasks, grades:['mn',1..12], say, sayRight})` (`js/math.js:1952`, `js/viet.js:1308`, `js/science.js:3146`). Màn chơi gồm một hàng `🎓 [select lớp]`, con đường 🐻→🎁, khung câu hỏi (nhãn chủ đề + câu), 4 nút đáp án hoặc dạng kéo-thả/ghép/xếp (`js/formats.js`), và nút 🔊 (`js/grade.js:42-44`, `js/core.js:776-781`). Mỗi lượt 5 câu (mầm non), 6 câu (lớp 1–2) hoặc 8 câu (lớp 3+) (`js/core.js:765`). Hết lượt thì `Reward.showChest` với lời "Xong N câu – nghỉ tay rồi chơi tiếp nhé!" (`js/core.js:801-805`). Rương sticker mặc định tắt, màn tự chơi tiếp (`js/reward.js:10-12`, `:58-63`).
- **Kỹ năng sống** dùng `tabbed(stage, …)` gồm 4 tab: Thứ tự, Cảm xúc, Nên/không nên, An toàn. Mỗi tab là một `quiz` (`js/lifeskills.js:2-4`, `js/core.js:943`). Lời sai vẫn mang ý phán xét, ví dụ "Cách này chưa hay lắm…" (`js/lifeskills.js:606`).
- **Âm nhạc**: đàn, trống, đàn con vật, đàn theo bài dân gian (`js/music.js:2`, `:11-12`). **Mĩ thuật**: Phòng vẽ (`color`), tô theo số, nối điểm, Bé thiết kế (`js/home.js:9`). **Truyện**: thư viện theo nhóm (`STORY_GROUPS`, `js/stories.js:20`) có gấu hỏi giữa truyện (`js/storyask.js`).
- **Thứ được giữ lâu dài:** Ngôi làng (`vl_<làng>`, `js/village.js:42`), Bể cá (`aq_<bể>`, `js/aquarium.js:37`), Vườn (`js/garden.js:31`, chỉ lưu chỗ làm dở), Kho báu (`js/treasure.js:41`), sổ sticker 10 bộ (`js/stickers.js`, rương mặc định tắt), sao ⭐ (`js/core.js:716`), Nhiệm vụ hôm nay 3 việc cùng rương vàng (`js/quest.js:2-9`; chuỗi ngày 🔥 vẫn còn trong mã nhưng không hiện từ bản 79: `js/main.js:96`), chương của Học tiếp có 12 cảnh như Rừng xanh, Đảo san hô… (`js/chapter.js:2-12`), Ô chữ hôm nay bằng tiếng Anh (`js/wordday.js`), sổ ôn câu sai (`js/review.js`), Góc của bé bày tranh/công chúa và lời nhờ nhỏ của gấu (`js/corner.js:2-7`).
- **Bạn đồng hành ở môn học:** gấu 🐻 nhắc sau 8 giây lưỡng lự, chỉ tay nấc 3, `cheer` khi được sao, `oops` khi sai (`docs/TINH-NANG.md` dòng 19, 27; `js/core.js:716`, `:879`). Bé lớp 4+ (`Grown.on()`) thì gấu ẩn trong trò, lời khen ngắn, không pháo hoa (`js/core.js:591-596`, `:639`).

### Inferences
- Thứ làm Thế giới tiếng Anh hấp dẫn không nằm ở nội dung mà ở **cách đóng gói**: nơi chốn, bạn dẫn đường, bé được chọn chủ đề và kiểu hoạt động, có "gặp" trước khi bị hỏi, lỗi là của nhân vật, có truyện/hoạt cảnh, và thế giới lớn lên. Đóng gói này tách được khỏi tiếng Anh. Kho chủ đề `EN_TOPICS` là dữ liệu thuần, bộ máy (`startEnWorld`) chỉ đọc dữ liệu.
- Các yếu tố thiếu ở môn khác, xếp theo mức gây cảm giác "danh sách đố": (1) không có nơi và chủ đề để chọn; (2) sao, âm báo sai, gấu buồn; (3) không có Nghe (truyện/hoạt cảnh) theo bài; (4) học không làm thế giới thay đổi; (5) bố mẹ không có "10 phút cùng con".
- Mâu thuẫn trong chính app: Ngôi làng và Bể cá đã dạy Toán theo lớp (giá trị theo hàng, cộng/trừ, nhân, chia, phân số, tỉ số, xác suất: `js/village.js:4-9`, `js/aquarium.js:4-12`) đúng kiểu "học xong thì thế giới thay đổi", nhưng lại nằm ở cửa 🎪 Đóng vai, không nối với ➗ Toán. Toán thực ra đã có hai mảnh thế giới, chỉ chưa ghép lại.

### Gaps
- Không đo được bé thực sự cảm nhận thế nào. Không có quan sát trẻ dùng Thế giới tiếng Anh (bản 181–186 mới ra, chưa có người dùng thật).
- Chưa đọc hết `js/parent.js` để biết "Điểm yếu" và "Lộ trình" hiện gì cho bố mẹ ở từng môn.

## Câu 2. Bé 4, 7 và 10 tuổi vào Toán hôm nay thấy gì, và chỗ nào giống danh sách đố?

### Takeaway
Ở cả ba tuổi, đường vào Toán là: bản đồ → trường học → trang cửa có 8–12+ ô → ô "➗ Toán theo lớp" → màn đố có menu chọn lớp. Không có nhân vật chào, không có chủ đề để chọn, không có câu chuyện. Bé 4 tuổi gặp menu chữ và nhãn chủ đề mà bé không đọc được, rồi bị kêu "sai" bằng âm thanh. Bé 7 tuổi nhiều câu không được đọc to. Bé 10 tuổi gặp một bài tập khô 8 câu, gấu ẩn đi.

### Cited Findings
**Đường đi chung (map mặc định):** chạm 🏫 trường học → avatar đi tới → `openDoor('words')` → trang cửa "🔤 Chữ và số" có lời "Chữ và số. Bé chọn một trò nhé!" (`js/main.js:15-20`) → lưới ô: math, viet, rhyme, wordday, count, letters, trace, clock (`js/home.js:7`); trò vừa chơi lên đầu, trò mới lên đầu (`js/home.js:38-45`, `js/main.js:62`) → chạm ➗ → `openGame('math')` (`js/main.js:218-235`) → `startMath` → `gradeGame`. Cách khác: nút ▶️ Học tiếp trên bảng tin mở thẳng một chủ đề do app chọn (`js/map.js:120-124`, `js/path.js:2-14`).

**Bé 4 tuổi (mầm non, `settings.level='mn'`):**
- Trang cửa: tối đa 8 ô (`js/home.js:47`), có cả "Toán theo lớp" và "Đếm số", "Chữ cái", "Tập tô". Tên ô là chữ (bé chưa đọc), có emoji.
- Màn Toán: hàng trên cùng có `🎓` và một `<select>` ghi "Mầm non" (`js/grade.js:42-44`). Bé chạm vào thì menu hệ điều hành mở ra với 13 lớp, bé có thể lỡ chọn "Lớp 12".
- Câu hỏi lấy ngẫu nhiên trong `MATH.mn`: cộng, trừ, tách số, số liền sau, lớn hơn, nhiều hơn, quy luật, vị trí, đo, giờ, ngày, mùa, khối 3D (`js/math.js:1796`). Có đọc to (`mnSpeak`, `js/math.js:1954`). Nhãn chủ đề là chữ nhỏ (`js/grade.js:63`). Không có chủ đề để chọn; chủ đề nhảy liên tục vì `quiz` chống lặp chủ đề (`docs/TINH-NANG.md` dòng 17).
- Đúng: `sfx.good`, `addStar()` (⭐ góc trên tăng), lời khen, pháo nhỏ ở nút (`js/core.js:854`). Sai: **`sfx.bad()` cùng `Mascot.oops()`** (`js/core.js:879`), ô sai mờ đi, sai 3 lần thì ô đúng sáng lên và bàn tay chỉ.
- 5 câu → màn rương "Xong 5 câu – nghỉ tay rồi chơi tiếp nhé!" → tự chơi lượt mới (`js/core.js:801-805`, `js/reward.js:58-63`).
- Chương trình mầm non chỉ cần "đếm, nhận số" bằng nghe-chạm. Báo cáo cũ đã ghi rằng trẻ chưa đọc thì "bấm lung tung" ở bài cần đọc (`reports/Mục bé dùng nhiều nhất.md`, mục Việt Nam).

**Bé 7 tuổi (lớp 2):**
- Trang cửa tối đa 12 ô. Màn Toán lớp 2: cộng/trừ có nhớ trong 100, bảng nhân 2, chia 5, lời văn (`docs/TINH-NANG.md` dòng 35-41), cộng các dạng kéo-thả, ghép, xếp (`js/math.js:1890+` `MATH_TASKS`).
- Câu hỏi chỉ được đọc khi có `q.say`; nếu không thì im lặng (`js/math.js:1954`: `g<=3 ? (q.say||'')`). Bé 7 tuổi đọc chậm sẽ thấy nhiều câu không có tiếng.
- Khoảng 1/6 số câu là "🔁 Ôn lớp 1" (`js/grade.js:58-59`). Vẫn có sao, âm báo sai, gấu buồn (không có `gentle`). 6 câu mỗi lượt.
- Toán lớp 1–2 gần như chỉ có chữ số, thiếu chấm, khung mười, que tính (`reports/Lớp 1 các môn trọng tâm.md`, điều "Bốn"). Học kỳ 1 và 2 trộn nhau.

**Bé 10 tuổi (lớp 4–5):**
- `Grown.on()` bật (lớp ≥ 4): gấu ẩn trong trò, không pháo hoa, lời khen một từ như "Đúng.", "Chuẩn." (`js/core.js:591-596`, `:639`, `:700`). Câu hỏi không đọc to (`js/math.js:1954`: lớp > 3 trả về `''`).
- 8 câu mỗi lượt. Vẫn `sfx.bad()` khi sai (gấu ẩn nên `oops` không thấy). Vẫn ⭐ ở góc. Thực chất là một phiếu bài tập.
- Cửa hiện mọi trò (`doorCap` = vô hạn). Không có trò suy luận theo màn hay kỷ lục của chính mình gắn với Toán. Báo cáo cũ cho rằng đó là thứ giữ được nhóm 8–10 (`reports/Mục bé dùng nhiều nhất.md`, ưu tiên 3). Có Ngôi làng lớp 4–5 (số 6 chữ số) và Bể cá lớp 4–5 (phân số) ở cửa khác.

**Chỗ khác cũng là danh sách đố:**
- Tiếng Việt: cùng `gradeGame`, đọc to mầm non – lớp 3, không `gentle` (`js/viet.js:1308-1312`). Thiếu sách nhỏ bé tự đọc được và thiếu vần (55/≈129) (`reports/Lớp 1 các môn trọng tâm.md`, điều "Năm").
- Khoa học: cùng `gradeGame`, không `gentle` (`js/science.js:3146-3150`). Đã có trò rời là ⚡ Mạch điện (`circuit`), 🦁 Nhận biết, cờ (`js/home.js:8`).
- Kỹ năng sống: 4 tab đố, lời sai mang tính phán xét (`js/lifeskills.js:606`), mỗi lượt có sao (`addStar` 1 chỗ).
- Truyện: màn hết truyện có ⭐☆ theo số câu đúng (`reports/Lớp 1 các môn trọng tâm.md`, bảng lỗi: `stories.js:170`). Kế hoạch V0 định bỏ (`docs/superpowers/plans/2026-12-17-lop-1-cac-mon.md:31`).

**Nội dung bé không thấy được hoặc không nên thấy:**
- Ngược với tiếng Anh: môn theo lớp **không khoá lớp nào**. Menu cho chọn mọi lớp, kể cả lớp trên (`js/grade.js:42-44`). Vấn đề ở đây là bé không biết có gì ngoài màn đố hiện tại: chủ đề không hiện như những nơi để đi, các chủ đề đã "vững" không hiện ra, và chương (`Chapter`) gần như vô hình trên bản đồ (`js/main.js:82` chỉ ở dạng cửa; `js/reward.js:54` chỉ hiện khi qua hết chương).
- Rút gọn theo tuổi giấu trò sau "➕ Thêm trò" (`js/home.js:42-47`). Ở mầm non, 8 trò của cửa Chữ và số vừa đủ nên không bị giấu.

### Inferences
- Với bé 4 tuổi, Toán hiện tại trái với ba nguyên tắc đã chốt: sai không âm báo (QUY-TAC §5 cho tiếng Anh; báo cáo lớp 1 khuyên mở rộng), không cần đọc (báo cáo "Mục bé dùng nhiều nhất", ưu tiên 5), và có bạn đồng hành nói lời nhắc (QUY-TAC §4). Trò "Đếm số", Bể cá và Ngôi làng hợp với bé 4 tuổi hơn ô "Toán theo lớp".
- Với bé 7 tuổi, thiếu lớn nhất là hình trực quan (CRA) và lời đọc to ổn định. Đây là nội dung, không phải đóng gói, và V2 đã lên kế hoạch.
- Với bé 10 tuổi, đóng gói "thế giới có cáo dẫn" có lẽ kém hiệu quả hơn so với trò nhiều màn, kỷ lục của chính mình và thành quả xây dựng. Ngôi làng (khối nhị phân lớp 6+) là mẫu có sẵn.
- `gradeGame` là một điểm nghẽn tốt: sửa một chỗ (truyền `gentle`, bỏ `addStar` khi có cờ, ẩn `<select>` sau cổng bố mẹ) thì cả 4 môn đổi theo.

### Gaps
- Không chạy app để chụp màn thật; mô tả màn hình suy ra từ mã. Chưa kiểm chính xác `MATH[2]`/`MATH[4]` có bao nhiêu câu kèm `q.say`.
- Chưa rõ lớp 3 "câu nào cũng đọc to" (`docs/TINH-NANG.md` dòng 38) đến từ đâu nếu `say` chỉ trả `q.say`. Có thể các hàm lớp 3 tự gán `say`; chưa kiểm.

## Câu 3. Có những khối nào dùng lại được để dựng thế giới cho từng môn với chi phí thấp?

### Takeaway
Gần như đủ khối để dựng "Thế giới Toán" và "Thế giới Tiếng Việt" theo khuôn Thế giới tiếng Anh mà không cần tranh hay tệp âm thanh mới: một dòng `MAP.places`, bộ máy chọn chủ đề → ba cửa của `english-world.js`, bộ máy hoạt cảnh `EnScene`, truyện `startStories`, Ngôi làng/Bể cá làm "thế giới lớn dần" cho Toán, Tàu vần và Studio "Bé đọc to" cho Tiếng Việt, cùng giọng AI tiếng Việt và `KidRec`. Cách rẻ nhất là **tổng quát hoá `startEnWorld` thành bộ máy "thế giới môn" đọc một kho chủ đề**, rồi viết kho chủ đề cho Toán và Tiếng Việt.

### Cited Findings
| Khối | Làm gì | Chỗ | Dùng cho thế giới môn thế nào |
|---|---|---|---|
| `MAP.places` + `mapAuto` | Thêm nơi trên bản đồ bằng một dòng `{id, file, ar, rank, aw}`; nơi chưa có `x,y` thì mọi màn tự xếp hàng, không vỡ | `js/map.js:12-28`, `:34-58`; mẫu `enworld` `js/map.js:84-90` | Nơi "Toán" và "Tiếng Việt" mở thẳng thế giới môn (giống `enworld`). Cần ảnh SVG `img/map/*.svg` hoặc dùng lại `school.svg` |
| `MapWorld.band` | Dải thế giới hiện thành quả, chạm là mở | `js/map-world.js:54-79` | Thêm ô thành quả môn, ví dụ "vườn số" hay "tủ sách bé đọc được" |
| `startEnWorld` | Chủ đề → ba cửa → truyện/chant/hoạt cảnh/gặp từ/bạn nói nhầm/Studio; theo lớp và học kỳ; ôn lớp dưới; `pal()` bạn đồng hành; `.ewworld` thế giới lớn dần | `js/english-world.js:392-666` | Khuôn cho thế giới môn. Phần gắn chặt với tiếng Anh: `EnSeen` theo từ, `speakRaw(...,'en')`, `enSp`, `EN_G1_LETTERS` |
| `EnSeen` | Sổ "gặp n lần, d ngày"; `known()`, `order()` ưu tiên thứ ít ngày gặp | `js/english-world.js:337-358` | Tổng quát hoá thành sổ "đã gặp" cho vần, phép tính, khái niệm, giữ nguyên ngưỡng n ≥ 10, d ≥ 3/4 |
| `EnScene` | Hoạt cảnh canvas: nền vẽ bằng code (`room, park, kitchen, class, farm, night, home`), nhân vật emoji (`CAST`), 15 động tác, điểm dừng `ask/tap/yes` chờ bé, phụ đề sáng theo giọng; kịch bản ≤ 5 KB chỉ nạp khi mở | `js/english-scene.js:11-14`, `:20-21`, `:29`, `:39`, `:65-68`; `js/en-scenes/mn.js` (2,9 KB), `g1.js` (12,2 KB) | Hoạt cảnh Toán ("Bạn gấu có 3 quả táo, bạn thỏ cho thêm 2…" với `ask` chờ bé chạm) và hoạt cảnh Tiếng Việt. Cần cho bộ máy đọc tiếng Việt (giọng `vi`) và chỗ nạp kịch bản theo môn |
| `startStories(stage, {story, back, noQuiz})` | Truyện có trang, nền `STORY_BG`, chữ sáng theo giọng, gấu hỏi giữa truyện, KidRec | `js/stories.js:30`, `:128`, `:200-203`; `js/storyask.js` | Truyện theo chủ đề Toán (đếm, so sánh), sách nhỏ tự đọc cho vần Tiếng Việt (V3 đã lên kế hoạch `tools/vi_check.mjs`) |
| Ngôi làng | Xây công trình bằng khối đơn vị/chục/trăm theo lớp, khối nhị phân lớp 6+, cáo đi cùng, giữ làng | `js/village.js:2-11`, `:42` | "Thế giới lớn dần" có sẵn cho Toán: mỗi chủ đề Toán bé quen thì làng thêm một công trình, hoặc cửa "Xây" của thế giới Toán mở thẳng làng |
| Bể cá | Cá bơi, phép tính theo lớp từ đếm đến xác suất, bé chọn đồ trang trí giữ mãi, rùa đi cùng | `js/aquarium.js:2-13`, `:37` | Cửa "Chơi" của thế giới Toán; đồ trang trí là thành quả |
| Vườn | Trình tự trồng cây, đếm quả | `js/garden.js:2-8` | Khoa học mầm non (cây cần nước, nắng) |
| `Mini.run` + `Mini.ambient` | Khung chơi tự do, lưu dở, nền chuyển động theo cảnh | `js/mini.js:132-134`, `:152`, `:166` | Mọi cảnh trong thế giới môn có nền "sống" (QUY-TAC §4) |
| Tàu vần | Vần theo `VAN1`, tàu chạy khi đủ toa | `js/rhyme.js:2-6` | Cửa "Chơi" của Tiếng Việt lớp 1 |
| Studio thẻ học | 📖 Bé kể lại, 🗣️ nói, 📢 Bé đọc to (lần 1 và lần 3), 🎤 giới thiệu; mở thẳng qua biến toàn cục | `js/studio-cards.js:12-15`; `js/studio.js:636-637` | Cửa "Nói/Đọc" của Tiếng Việt: mở thẳng "Bé đọc to" với câu của bài; Toán: "Bé giải thích" (lớp 4+) |
| `KidRec` | Bé thu giọng đọc theo trang, nghe lại, giữ 12 bản | `js/kidrec.js:2-12` | Đọc lại nhiều lần ở Tiếng Việt HK2 (V5 đã ghi) |
| `AIVoice` (tiếng Việt) | Piper `vais1000` trong Worker, offline, tải ngầm ~80 MB khi bố mẹ chọn | `js/aivoice.js:2-8` | Giọng kể hoạt cảnh/truyện Tiếng Việt và Toán. Phương án B đã chốt: không thêm tệp âm thanh cho đánh vần (`docs/superpowers/plans/2026-12-17-lop-1-cac-mon.md:25`) |
| `Buddy3D` | Bạn nhảy 3D trong Studio | `js/studio-3d.js:6`; `js/studio.js:336-352` | Nặng, chỉ chạy trong Studio. Không nên dùng làm bạn dẫn đường của thế giới môn (QUY-TAC §5 về hiệu năng) |
| `Chapter` | 12 cảnh (Rừng xanh, Đảo san hô, Núi tuyết…), mỗi chương 4 chủ đề theo thứ tự chương trình | `js/chapter.js:2-12`; `js/main.js:82`; `js/reward.js:54` | Đã có sẵn "chủ đề là nơi": có thể vẽ chương thành các vùng trong thế giới Toán/TV thay vì chỉ là một nhãn trên nút Học tiếp |
| `Path` / `CanDo` / `Review` | Chọn bài vừa sức, "Bé làm được", ôn 1/3/7 ngày | `js/path.js`; `js/cando.js`; `js/review.js` | Giữ làm lõi chọn bài. Thế giới môn chỉ thay phần đóng gói |
| `quiz(o.gentle)` | Chế độ sai không phạt có sẵn | `js/core.js:874-879`; mẫu `js/english.js:2555` | Truyền `gentle` cho Toán/TV/KH (V0 đã lên kế hoạch, chưa làm) |
| `talk.js` | Câu gợi ý hỏi con sau lượt | `js/talk.js:2-6` | Nền cho "10 phút cùng con" của các môn |

### Inferences
- Thứ tự rẻ nhất, tác động cao nhất (suy luận):
  1. **Sửa trong `gradeGame`, gần như không tốn** (V0 đã lên kế hoạch): `gentle` cho Toán/TV/KH/Kỹ năng sống; ẩn `<select>` lớp với mầm non – lớp 3 (bố mẹ đổi lớp ở khu bố mẹ); bỏ `addStar` và ⭐ ở môn học, giống tiếng Anh. Cách này bỏ phần "phạt và điểm" trước khi làm thế giới.
  2. **Tổng quát hoá `startEnWorld` thành `startSubjectWorld(kho)`**: đọc `{id, ic, vi, lvl, term, c, items, story, scene, play:[trò có sẵn], talk}`. Toán dùng Bể cá/Ngôi làng/Trục số/`gradeGame` với `only` = chủ đề (`js/grade.js:36-38` đã hỗ trợ luyện một chủ đề qua `Review.focus`) làm cửa Chơi. Tiếng Việt dùng Tàu vần/Tập tô/`gradeGame` chủ đề vần làm cửa Chơi, truyện tự đọc làm cửa Nghe, Studio "Bé đọc to" làm cửa Nói.
  3. **Thế giới lớn dần bằng thứ đã có**: chủ đề Toán quen → làng thêm công trình hoặc bể thêm cá. Chủ đề vần quen → "tủ sách" thêm một cuốn bé tự đọc được. Hiện trên dải thế giới.
  4. **Hoạt cảnh tiếng Việt**: cho `EnScene` nhận ngôn ngữ, viết kịch bản Toán/TV ≤ 5 KB mỗi cảnh. Chỉ tốn công viết nội dung, không tốn công dựng bộ máy.
  5. "10 phút cùng con" cho Toán (đếm đồ trong nhà, khung mười bằng hộp trứng) và Tiếng Việt (đọc sách nhỏ cùng con), dùng lại khung ở `js/parent.js:344`.
- Khoa học, Kỹ năng sống và Nghệ thuật đi sau. Khoa học có Vườn, Mạch điện, Nhận biết. Kỹ năng sống có thể dùng `EnScene` cho truyện tình huống có lựa chọn (`docs/TINH-NANG.md` dòng 114-116 đã đề xuất). Nghệ thuật vốn đã là nơi bé "làm ra", nên chỉ cần nối "đề vẽ hôm nay" với chủ đề môn.

### Gaps
- Chưa đo dung lượng hay thời gian nạp nếu tách `english-world.js` (666 dòng) thành bộ máy chung. Chưa kiểm test `english-world` có phụ thuộc tên lớp CSS `.ew…` hay không: tổng quát hoá có thể phải đổi tiền tố CSS và sửa test.
- `EnScene` hiện gắn với `AIVoiceEn` và `speakRaw.onword` cho tiếng Anh. Chưa kiểm phụ đề sáng theo giọng tiếng Việt (giọng máy hoặc AI Việt) có báo từng chữ được không.

## Câu 4. Điều gì sẽ va với quy tắc đã chốt hoặc bố cục bản đồ màn chính?

### Takeaway
Rủi ro chính là chật bản đồ (đã có 9 nơi cùng dải thế giới) và quy tắc "dạng 5 cửa giữ nguyên". Thêm 2 nơi Toán/Tiếng Việt thì được về kỹ thuật (bản 179 tự xếp), nhưng mỗi nơi sẽ nhỏ hơn, nhất là trên điện thoại ngang. Các quy tắc về điểm, chuỗi ngày, emoji, Safari cũ và hiệu năng đều phải giữ. Bỏ ⭐ ở môn học đụng tới hệ sticker hiện có.

### Cited Findings
- **Bản đồ:** đã có `words, explore, enworld, create, play, mini, learn, quest, corner` cùng dải `world` (`js/map.js:13-22`). `mapAuto` thử 2–5 nơi mỗi hàng, ưu tiên "nơi nào cũng ≥ `minPx`" (96 px, bảng tin 150, cột mốc 130) (`js/map.js:34-49`). Điện thoại ngang (khung < 380 px cao): hàng "Bé thích" thành cột trái, không có dải thế giới (`js/map.js:67`, `docs/superpowers/specs/2026-12-17-the-gioi-cua-be-design.md`, mục "Bố cục"). Bản đồ rộng vẽ tay (iPad ngang) **chỉ dùng khi mọi nơi có `x, y`**. Thêm nơi chưa có toạ độ thì iPad ngang cũng chuyển sang tự xếp hàng (`js/map.js:49`, `TAI-LIEU-DU-AN.md` mục 30). Test `home-map-auto` kiểm nhãn không chen nhau, kể cả khi thêm 2 nơi giả (`TAI-LIEU-DU-AN.md` mục 30).
- **Dạng 5 cửa:** "Dạng 5 cửa (bố mẹ chọn) giữ nguyên" (spec thế giới của bé, mục Ràng buộc). `enworld` là nơi riêng, "không phải cửa thứ 6", và trong dạng cửa thì nằm trong cửa Khám phá (`TAI-LIEU-DU-AN.md` mục 32; `js/home.js:8`). Thế giới môn phải theo cùng mẫu: nơi trên bản đồ, nhưng vẫn là một trò trong cửa hiện có ở dạng cửa.
- **Quy tắc phần thưởng:** không bảng xếp hạng, chuỗi ngày, vòng quay, cửa hàng, phạt (QUY-TAC §2). Popup chặn màn phải có công tắc của bố mẹ và mặc định tắt (QUY-TAC §2; memory "calm rewards"). Tiến bộ tiếng Anh chỉ bố mẹ thấy (QUY-TAC §5, Thế giới tiếng Anh). Bỏ ⭐ ở môn học: sao còn dùng cho sticker cũ (`js/stickers.js:7-8`, `stickerCost` chỉ để chuyển đổi), câu bí ẩn (`js/core.js:858`) và hơn 20 trò khác gọi `addStar` (đếm bằng grep: basic, circuit, clockmoney, logic, music, rhyme, stories…). Cần quyết định bỏ sao toàn app hay chỉ ở môn học.
- **"Học xong thì thế giới thay đổi… không thay bằng sticker. Thành quả… hiện luôn trên bản đồ màn chính (dải thế giới)"** (QUY-TAC §4). Thế giới môn có thành quả lâu dài **phải** thêm vào `MapWorld.band`. Dải chỉ cao `BAND_H` 170 đơn vị (`js/map.js:28`) và đang chứa 3 ô.
- **Thêm trò/nơi:** đăng ký ở 5 chỗ (index.html, `sw.js` FILES, `ORDER`, cửa trong `home.js`, số trò trong `tests/integration.mjs`), tiền tố CSS riêng, tăng `APP_VERSION`/`CACHE`, `NEW_GAMES` (QUY-TAC §6). Kịch bản hoạt cảnh theo mẫu `en-scenes` không nằm trong index.html hay danh sách tải trước (`TAI-LIEU-DU-AN.md` mục 36).
- **Kỹ thuật:** emoji ≤ Unicode 12 (danh sách bị loại ở QUY-TAC §3); không `:has()`, không `??`; chỉ animate `transform/opacity`, tắt khi giảm chuyển động; canvas theo DPR và phải giải phóng (QUY-TAC §3, §5); việc nặng chạy trong Worker (memory "No UI blocking").
- **Nội dung:** mở rộng theo lớp, không nhảy cóc (QUY-TAC §1; memory "Content by grade order"). Kế hoạch lớp 1 V0–V6 đang xếp hàng sau Bản 188 và trước tiếng Anh lớp 2 (`docs/superpowers/plans/2026-12-17-lop-1-cac-mon.md:9-10`). Thế giới môn nên đi cùng V2/V3 (Toán HK1, Tiếng Việt HK1) thay vì chen trước.
- **Tên/nhân vật:** chỉ học cách chơi của app khác, không chép tên, nhân vật, hình, nhạc (QUY-TAC §1). Bạn đồng hành hiện có: cáo 🦊 (tiếng Anh, Ngôi làng), rùa 🐢 (Bể cá), gấu 🐻 (Mascot).
- **Bé lớn:** `Grown.on()` từ lớp 4: không pháo hoa, bạn đồng hành chỉ hiện chữ (QUY-TAC §4). Thế giới môn cho lớp 4+ phải theo kiểu này.
- **Quy trình:** một nhánh `feat/them-noi-dung`; một phiên khác có thể sửa cùng cây thư mục, nên chỉ `git add` file của mình; không đưa lên Claude artifacts (QUY-TAC §7; memory).

### Inferences
- Cách ít va chạm nhất với bản đồ: **không thêm nơi mới**, mà đổi hành vi của nơi 🏫 `words`: chạm trường học thì mở một "sân trường" có 2 khu Toán và Tiếng Việt (mỗi khu là một thế giới môn), các trò còn lại của cửa nằm ở một góc. Hoặc thêm đúng 2 nơi `math`/`viet` có toạ độ vẽ tay cho iPad ngang để giữ bản đồ rộng. Cách thứ hai cần tranh SVG mới và chạy lại test `home-map-auto`.
- Không dùng chung con cáo cho mọi thế giới. Mỗi môn nên có một bạn riêng đã có trong app (rùa cho Toán theo Bể cá, cáo cho Ngôi làng…) hoặc một bạn mới không chép của ai. Đây là quyết định thiết kế, cần chủ dự án chốt.
- Bỏ ⭐ chỉ ở môn học sẽ tạo hai chuẩn trong một app. Quyết định này nên hỏi chủ dự án. Báo cáo lớp 1 khuyên "cân nhắc bỏ đếm sao hiện cho bé".

### Gaps
- Chưa thử dựng bản đồ với 11 nơi để xem trên iPhone ngang mỗi nơi còn bao nhiêu px. Cần chạy `home-map-auto` với 2 nơi thật.
- Không rõ chủ đề "Bé thích" có nên có thẻ môn hay không. Spec bản 171 giới hạn 5 thẻ và thứ tự cố định.

## Câu 5. Đã có số liệu dùng nào (telemetry, quan sát ở nhà)?

### Takeaway
Không có số liệu đáng tin về việc bé dùng môn nào. GoatCounter mới là lượt thử. Tín hiệu thật duy nhất là quan sát ở nhà: bé 4 tuổi của chủ dự án chơi app nhanh chán, đòi game app khác, đòi YouTube (hoạt hình, kênh trẻ đóng vai, live camera kiểu TikTok). App có sẵn công cụ đo trên máy để kiểm giả thuyết sau khi có người dùng.

### Cited Findings
- Chủ dự án (15/12/2026): app chưa có người dùng thật, số GoatCounter không có ý nghĩa; vài bé ở nhà thích game khác, xem video, quay clip TikTok hơn Bé Học Vui (memory `no-real-users-yet.md`).
- Spec bố cục 14/12: "Bé 4 tuổi (con chủ dự án) chơi app nhanh chán, đòi game của app khác hoặc đòi xem YouTube (hoạt hình, kênh trẻ con đóng vai kiểu Nastya / Diana & Roma, live camera kiểu TikTok)" (`docs/superpowers/specs/2026-12-14-bo-cuc-toan-man-design.md:7`). Spec thế giới của bé: mục tiêu "để bé muốn mở app ra chơi thay vì xem YouTube hay TikTok"; thứ bé thích nhất là quay clip, vẽ, ghép hình (`docs/superpowers/specs/2026-12-17-the-gioi-cua-be-design.md`, mục "Ý định").
- GoatCounter đếm `game/<trò>`, `back/<trò>/dN` (bé có quay lại), `quit/<trò>/<màn>`, `solve/…`; luôn bật, không gửi tên hay nội dung (`TAI-LIEU-DU-AN.md` mục 8).
- Trên máy: `stats.open` đếm lượt mở mỗi trò theo ngày, giữ 35 ngày (`js/home.js:71-77`). Trang bố mẹ có "❤️ Bé hay mở gì nhất 14 ngày qua" (`js/parent.js:98`). `Metrics` đo số ngày chơi trong tuần, dừng ở điểm tự nhiên hay bỏ ngang, tỉ lệ đúng ngay ở câu chưa gặp (`js/metrics.js:2-8`).
- Bằng chứng ngoài app đã tổng hợp: trẻ tự chọn hoạt động đọc nhiều gấp khoảng 3 lần toán (số do nhà phát hành đặt làm); trò phiêu lưu học vần có nhân vật được chơi nhiều hơn hẳn thư viện bài; Toán, Khoa học, Kỹ năng sống "không nằm trong nhóm ưu tiên vì mục đích trẻ tự quay lại… do thiếu bằng chứng", nên đưa bài vào trò suy luận, xưởng sáng tạo, truyện (`reports/Mục bé dùng nhiều nhất.md`, mục cuối và bảng ưu tiên). Tiêu chí đo đề xuất: số ngày tự mở trong tuần, tỉ lệ dừng ở điểm tự nhiên, đúng lần đầu ở mục chưa luyện, số lần quay lại thứ tự làm ra (`reports/Thiết kế game học cho trẻ cập nhật.md`, Conclusion).

### Inferences
- Vì bé ở nhà chọn video, đóng vai và camera, thế giới môn nên mượn các thứ đó: hoạt cảnh (`EnScene`) gần với "xem hoạt hình", Studio "Bé đọc to/kể lại" gần với "quay clip", Ngôi làng/Bể cá gần với "xây và chăm". Đó là hướng có lý, nhưng chưa có số liệu kiểm chứng.
- Khi có người dùng, nên so `back/math` với `back/enworld` và `back/village`, xem đóng gói thế giới có làm bé quay lại hay không.

### Gaps
- Không có quan sát nào về bé dùng Thế giới tiếng Anh (bản 181–186) so với trò Toán cũ. Chủ dự án chưa ghi lại bé ở nhà mở mục nào trong app.
- Không có dữ liệu theo tuổi 7 và 10 từ người dùng thật. Mọi nhận xét về hai tuổi này là suy luận từ mã và báo cáo cũ.
