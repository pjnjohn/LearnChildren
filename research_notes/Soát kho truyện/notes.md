# Soát kho truyện (truyện cổ tích, truyện cười, đồng dao, giờ đi ngủ)

Ngày: 2026-12-18. Chỉ đọc mã, không sửa mã.

**Phạm vi đã đọc hết:**
- `js/stories-vn.js`, `stories-vn2.js`, `stories-princess.js`, `stories-world.js`, `stories-world2.js`, `stories-fun.js`, `stories-en.js`
- `js/stories-quiz.js` (câu hỏi sau truyện), `js/storyask.js` (gấu hỏi giữa truyện)
- `js/stories.js` (giá sách, giờ đi ngủ kể nối truyện, `bedNext`)

Đọc lướt `js/english-world.js` (15 truyện chủ đề, giờ đi ngủ có kể thêm "truyện tiếng Anh hôm nay"). Phần này EN-FIX đã soát từng câu (`research_notes/Soát nội dung tiếng Anh/bang-f4.md`), nên ở đây chỉ đếm.

**Dữ liệu dump:** chạy `node dump.js inv|<file>` trong scratchpad. Script nạp các file truyện bằng `vm`.

**Kết quả chính:**
- **Không có truyện CC BY** (StoryWeaver, Book Dash): chưa có truyện nào, cũng chưa có trường ghi công.
- **Không có trường lớp hay tuổi**: bé 3 tuổi và bé 15 tuổi thấy cùng một kho.
- **Không có nhãn thể loại**: truyền thuyết chưa có nhãn "📖 Truyền thuyết", Lê Lợi chưa có nhãn "👤 Người thật".

---

## 1. Danh mục (68 truyện trong `STORIES` + 15 truyện Thế giới tiếng Anh)

Cột "chữ VI" là tổng số chữ tiếng Việt. Cột "câu dài nhất" đếm số chữ, có tính cả lời thoại sau dấu ":". Không truyện nào có trường lớp hay tuổi.

Lớp/tuổi ghi theo **đề xuất** của mình, dựa vào cách đọc (đọc to cho nghe hay bé tự đọc) và nội dung. Đây không phải dữ liệu có trong app.

### Truyện Việt Nam (`grp:'vn'`, 14 truyện)

| id | Tên | Thể loại | Trang | Chữ VI | Câu dài nhất | Câu hỏi | Đề xuất tuổi |
|---|---|---|---|---|---|---|---|
| cay-khe | Cây khế | Cổ tích | 12 | 243 | 15 | 3 | MN 4+ |
| so-dua | Sọ Dừa | Cổ tích | 12 | 269 | 19 | 3 | MN 5+ |
| thanh-giong | Thánh Gióng | **Truyền thuyết** | 10 | 204 | 25 | 3 | MN 5+ |
| su-tich-dua-hau | Sự tích dưa hấu | Truyền thuyết thời Hùng Vương (*chưa kiểm*: có sách xếp vào cổ tích) | 10 | 208 | 17 | 3 | MN 4+ |
| tam-cam | Tấm Cám (chỉ nửa đầu, kết ở đám cưới) | Cổ tích | 11 | 216 | 18 | 3 | MN 4+ |
| con-rong-chau-tien | Con Rồng cháu Tiên | **Truyền thuyết** | 10 | 184 | 17 | 3 | MN 4+ |
| cay-tre-tram-dot | Cây tre trăm đốt | Cổ tích | 11 | 232 | 19 | 3 | MN 4+ |
| son-tinh-thuy-tinh | Sơn Tinh Thủy Tinh | **Truyền thuyết** | 10 | 207 | 17 | 3 | MN 5+ |
| banh-chung-banh-giay | Bánh chưng bánh giầy | **Truyền thuyết** | 10 | 207 | 21 | 3 | MN 4+ |
| su-tich-ho-guom | Sự tích Hồ Gươm | **Truyền thuyết** (Lê Lợi là người thật) | 9 | 200 | 17 | 3 | MN 5+ |
| coc-kien-troi | Cóc kiện trời | Cổ tích loài vật | 10 | 209 | 20 | 3 | MN 4+ |
| chu-cuoi | Sự tích chú Cuội cung trăng | Cổ tích | 10 | 208 | 20 | 3 | MN 4+ |
| su-tich-cay-vu-sua | Sự tích cây vú sữa | Cổ tích | 10 | 202 | 17 | 3 | MN 5+, có người lớn nghe cùng |
| thach-sanh | Thạch Sanh | Cổ tích | 12 | 272 | 18 | 3 | MN 5+ |

### Công chúa (`grp:'princess'`, 8 truyện; nguyên tác Perrault, Grimm, Andersen đều đã hết bảo hộ)

| id | Tên | Nguồn gốc | Trang | Chữ VI | Câu dài nhất | Câu hỏi |
|---|---|---|---|---|---|---|
| co-be-lo-lem | Cô bé Lọ Lem | Perrault 1697 | 12 | 224 | 14 | 3 |
| cong-chua-ngu-trong-rung | Công chúa ngủ trong rừng | Perrault, Grimm | 12 | 220 | 17 | 3 |
| bach-tuyet-va-bay-chu-lun | Bạch Tuyết và bảy chú lùn | Grimm | 12 | 201 | 15 | 3 |
| nang-cong-chua-va-hat-dau | Nàng công chúa và hạt đậu | Andersen 1835 | 10 | 164 | 14 | 3 |
| co-be-ti-hon | Cô bé Tí Hon | Andersen | 12 | 237 | 14 | 3 |
| hoang-tu-ech | Hoàng tử ếch | Grimm | 11 | 180 | 18 | 3 |
| nang-tien-ca | Nàng tiên cá | Andersen | 12 | 235 | 16 | 3 |
| muoi-hai-nang-cong-chua-khieu-vu | Mười hai nàng công chúa khiêu vũ | Grimm | 12 | 214 | 17 | 3 |

### Truyện thế giới (không có `grp`, mặc định 'world'; 14 truyện)

| id | Tên | Nguồn gốc | Trang | Chữ VI | Câu dài nhất | Câu hỏi |
|---|---|---|---|---|---|---|
| tho-va-rua | Thỏ và Rùa | Aesop | 11 | 155 | 14 | 3 |
| su-tu-va-chuot | Sư tử và chuột | Aesop | 11 | 153 | 13 | 3 |
| cao-va-qua | Cáo và quạ | Aesop / La Fontaine | 10 | 144 | 13 | 3 |
| ba-chu-heo-con | Ba chú heo con | Dân gian Anh | 11 | 160 | 13 | 3 |
| vit-con-xau-xi | Vịt con xấu xí | Andersen | 11 | 159 | 14 | 3 |
| kien-va-chau-chau | Kiến và châu chấu | Aesop | 11 | 174 | 17 | 3 |
| co-be-toc-vang | Cô bé tóc vàng và ba chú gấu | Dân gian Anh (Southey 1837) | 12 | 225 | 14 | 3 |
| co-ga-mai-do | Cô gà mái đỏ | Dân gian | 12 | 198 | 18 | 3 |
| chuot-thanh-pho-chuot-dong-que | Chuột thành phố và chuột đồng quê | Aesop | 11 | 177 | 15 | 3 |
| cau-be-chan-cuu | Cậu bé chăn cừu | Aesop (kết đã viết lại theo kế hoạch lớp 1) | 12 | 189 | 14 | 3 |
| bo-quan-ao-moi-cua-hoang-de | Bộ quần áo mới của hoàng đế | Andersen | 11 | 183 | 17 | 3 |
| nguoi-tho-giay-va-chu-lun | Người thợ giày và những chú lùn | Grimm | 12 | 204 | 13 | 3 |
| cu-cai-khong-lo | Củ cải khổng lồ | Dân gian Nga | 11 | 159 | 11 | 3 |
| gio-va-mat-troi | Gió và Mặt Trời | Aesop | 10 | 140 | 13 | 3 |

### Truyện cười tự viết (`grp:'fun'`, 10 truyện, 4 trang, 52–70 chữ, cho bé 5–7 tuổi)

Gồm: ga-trong-ngu-quen, voi-so-chuot, chiec-mu-biet-bay, ech-con-hoc-hat, gau-di-mua-mat, meo-con-soi-guong, lon-con-tam-bun, rua-con-di-hoc, vet-hoc-noi, cai-bong-cua-be. Mỗi truyện có 2 câu hỏi.

### Đồng dao (`grp:'rhyme'`, 12 bài dân gian, 16–42 chữ)

Gồm: Chi chi chành chành, Nu na nu nống, Dung dăng dung dẻ, Rồng rắn lên mây, Con mèo mà trèo cây cau, Kéo cưa lừa xẻ, Tập tầm vông, Lạy trời mưa xuống, Con kiến mà leo cành đa, Bà còng đi chợ, Con gà cục tác lá chanh, Chú Cuội ngồi gốc cây đa.

### Đồng dao tiếng Anh (`grp:'enrhyme'`, `lang:'en'`, 10 bài, đã hết bảo hộ)

Gồm: Twinkle Twinkle, Humpty Dumpty, Baa Baa Black Sheep, Hickory Dickory Dock, One Two Buckle My Shoe, Rain Rain Go Away, Hey Diddle Diddle, Row Row Row Your Boat, Pat-a-Cake, Jack and Jill.

### Thế giới tiếng Anh (`english-world.js`, `grp:'enworld'`, 15 truyện)

- 3 truyện mầm non: enw-animals, enw-colors, enw-body.
- 12 truyện lớp 1: g1-hello, school, colours, family, numbers, toys, face, animals, food, move, home, park.

Đều do app tự viết. EN-FIX đã soát.

---

## 2. Bảng lỗi mới

Mức độ xếp theo thứ tự: **BQ** (bản quyền) > **SỢ** (đáng sợ, bạo lực hoặc không hợp tuổi/giờ ngủ) > **NHÃN** (nhãn, sự thật) > **NN** (ngôn ngữ) > **HỎI** (câu hỏi).

Trong mỗi nhóm, **cao / vừa / thấp** là mức cần làm.

| # | file:dòng | Truyện | Vấn đề | Đề xuất sửa | Nguồn / căn cứ | Mức |
|---|---|---|---|---|---|---|
| 1 | `stories-vn2.js:97-99` | Sự tích cây vú sữa | Ba hình ảnh trùng gần như nguyên văn với bài tập đọc "Sự tích cây vú sữa" trong SGK Tiếng Việt 2: "quả … xanh óng", "dòng sữa trắng … thơm ngọt như sữa mẹ", "lá một mặt xanh, một mặt đỏ hoe như mắt mẹ chờ con". Bản SGK là bản kể lại có ghi tên người kể ("Theo Ngọc Châu", *chưa kiểm*), nên còn bảo hộ. Cốt truyện dân gian thì dùng tự do. | Tự viết lại bằng hình ảnh khác. Ví dụ: "Quả tròn, căng mọng, chín tím." / "Cậu cắn nhẹ, một dòng nước trắng ngọt lịm chảy ra, như dòng sữa mẹ vẫn cho cậu." / "Mặt dưới lá có màu tím hồng, như đôi mắt mẹ ngày nào cũng nhìn ra ngõ." | Luật SHTT 2026: bản kể lại có tác giả được bảo hộ (`reports/Kiểm chứng điểm còn mở.md` mục 3) | BQ vừa |
| 2 | `stories-vn2.js:24-25, 29` | Sơn Tinh Thủy Tinh | Ba cụm gần nguyên văn bản SGK Ngữ văn 6 (*chưa kiểm* tên người kể; nhớ là "Theo Huỳnh Lý"): "vẫy tay về phía đông … về phía tây", "gọi gió, gió đến … hô mưa, mưa về", "nước dâng cao bao nhiêu … núi cao lên bấy nhiêu". Đây là những câu đã thành công thức, có trong hầu hết các bản kể, nên rủi ro thấp. | Nên tự đổi cách nói cho chắc. Ví dụ: "Sơn Tinh giơ tay, núi đồi nhô lên, rừng xanh mọc kín." / "Thủy Tinh thổi một hơi là gió nổi, vung tay là mưa rơi." / "Nước lên tới đâu, Sơn Tinh nâng núi cao hơn tới đó." | như trên | BQ thấp |
| 3 | `stories-vn.js:41, 44` | Thánh Gióng | "Mẹ ơi, mời sứ giả vào đây", "lớn nhanh như thổi", "vươn vai một cái, thành một tráng sĩ" giống SGK. Nhưng đây là những chi tiết cốt lõi của truyền thuyết và thành ngữ chung, không phải câu văn riêng của ai. | Giữ nguyên. Ghi vào danh sách đã xét. | | BQ thấp (không sửa) |
| 4 | `stories-fun.js:64-66` | Nu na nu nống | Bản "Đánh trống phất cờ / Mở cuộc thi đua / Chân ai sạch sẽ…" là **bản cải biên hiện đại** dùng ở trường mầm non, không phải bài truyền miệng cổ ("Cái cống nằm trong / Con ong nằm ngoài…"). Chưa rõ tác giả (*chưa kiểm*), nhưng app đang ghi chung là "bài dân gian". | Cách 1: đổi sang bản cổ, bỏ đoạn "Phật ngồi phật khóc" nếu muốn. Cách 2: kiểm tác giả trước khi giữ. | | BQ thấp, *chưa kiểm* |
| 5 | `stories.js:133-137` (`bedNext`), `:52-53` (🎲) | Giờ đi ngủ | Giờ đi ngủ tự kể tiếp một truyện bất kỳ cùng nhóm, hoặc khác nhóm nếu hết. Không có cờ "hợp giờ ngủ". Vì vậy có thể tự kể truyện đánh giặc, phun lửa (Thánh Gióng), chằn tinh, đại bàng (Thạch Sanh), lũ dâng (Sơn Tinh), sói (Ba chú heo, Cậu bé chăn cừu), táo độc (Bạch Tuyết), mẹ đi mãi chưa về (Vú sữa), mèo đuổi, "tim đập thình thịch" (Chuột thành phố), Thần Sét (Cóc kiện trời). | Thêm trường `bed:false` cho các truyện này. `bedNext` và nút 🎲 chỉ chọn trong truyện không có `bed:false`. Bé vẫn tự chọn được trên giá sách. Danh sách đề xuất ở mục 3. | QUY-TAC 2 (không làm phiền), yêu cầu "truyện giờ ngủ kết êm" | SỢ cao |
| 6 | `stories-vn2.js:95, 100` | Sự tích cây vú sữa | Bản dân gian có mẹ mất; app làm nhẹ đi thành "mẹ đã đi tìm cậu ở nơi rất xa, chưa về". Nhưng tới cuối truyện mẹ **vẫn chưa về** ("chờ mẹ trở về"). Bé 3–6 tuổi nghe lúc sắp ngủ dễ lo bị bỏ lại. | Thêm trang kết: "Một chiều, mẹ về tới ngõ. Cậu chạy ra ôm chầm lấy mẹ: Con biết lỗi rồi! Hai mẹ con cùng ngồi dưới gốc vú sữa." Cách khác là giữ kết cũ và gắn `bed:false`. **Cần chủ dự án duyệt.** | Nhiều bản kể cho trẻ hiện nay cho mẹ con gặp lại | SỢ vừa |
| 7 | `stories-princess.js:39` | Bạch Tuyết | "Nàng công chúa da trắng như tuyết. Mọi người gọi nàng là Bạch Tuyết" đề cao da trắng là đẹp. Ở Việt Nam đang có trào lưu làm trắng da, nên câu này dễ thành định kiến ngoại hình. | "Nàng sinh vào một ngày tuyết rơi trắng xoá, nên được đặt tên là Bạch Tuyết." Giữ gương thần. | Yêu cầu: không chê bai ngoại hình | SỢ thấp (định kiến ngoại hình) |
| 8 | `stories-vn2.js:83, 85` | Chú Cuội | Lỗi đổ cho vợ "hay quên". Câu kết "lời dặn … phải nhớ kỹ" làm người vợ thành bài học xấu. Kết truyện Cuội xa nhà mãi mãi. | "Một hôm trời tối, vợ Cuội vội quá nên lỡ tưới nước bẩn." Thêm câu kết êm: "Mỗi đêm trăng, Cuội ngồi gốc đa nhìn xuống, chúc các bạn nhỏ ngủ ngon." | | SỢ thấp (định kiến giới) |
| 9 | `stories-vn2.js:8`, `:79` (Cuội), `stories-princess.js:126` | Cây tre trăm đốt, Chú Cuội, 12 nàng công chúa | Cô gái được "gả" như phần thưởng, không thấy cô đồng ý. | Thêm nửa câu, không đổi cốt truyện. Ví dụ: "cô gái cũng quý anh Khoai" / "nàng công chúa cả gật đầu đồng ý". | | SỢ thấp (định kiến giới); **chủ dự án duyệt** |
| 10 | toàn nhóm `princess` | 8 truyện công chúa | Cả 8 truyện đều kết bằng đám cưới. Ở 4 truyện, hoàng tử hoặc chàng lính là người giải quyết chuyện. | Không sửa truyện gốc. Khi thêm truyện mới thì chọn truyện nữ chính tự xoay xở, vẫn hết bảo hộ, ví dụ "Molly Whuppie", "Vasilisa" (*chưa kiểm* độ hợp tuổi). | | SỢ thấp (ghi nhận) |
| 11 | `stories-vn2.js:65, 69` | Cóc kiện trời | Cọp được giới thiệu nhưng không làm gì. Bản dân gian, Cọp vồ Thần Sét; app đã làm nhẹ nhưng quên Cọp. | Trang 7: "… Cua bò ra giơ càng, Cọp gầm lên một tiếng. Thần Sét giật mình, vội chạy về." | | NN thấp (mạch truyện) |
| 12 | `stories-vn.js:37`, `stories-vn2.js:20, 34, 48`, `stories-vn.js:51, 80` | 6 truyền thuyết | Không có nhãn "📖 Truyền thuyết". Bé dễ coi Thánh Gióng bay lên trời, trăm trứng nở trăm con, rùa nói được là chuyện thật. Trong khi `viet.js:208` dạy đúng 5 truyện này là "Truyền thuyết". Kế hoạch lớp 4 đã chốt dùng nhãn này. | Thêm trường `kind:'legend'` và hiện nhãn "📖 Truyền thuyết · Legend" trên thẻ truyện và trang đầu. Sự tích dưa hấu: *chưa kiểm* thể loại, có thể ghi "📖 Truyện cổ". | `docs/superpowers/plans/2026-12-18-lop-4-cac-mon.md:46-47`, `viet.js:208` | NHÃN vừa |
| 13 | `stories-vn2.js:53, 55-57` | Sự tích Hồ Gươm | Lê Lợi là người thật (1385–1433). Ông lãnh đạo khởi nghĩa Lam Sơn 1418–1427 và lên ngôi năm 1428. Truyện không phân biệt phần thật với phần kì ảo. | Thêm dòng cuối hoặc chú thích cho bố mẹ: "👤 Lê Lợi là người thật, lãnh đạo nghĩa quân Lam Sơn đánh đuổi giặc Minh. Chuyện gươm thần và Rùa Vàng là truyền thuyết." | Năm tháng: sử thông dụng | NHÃN vừa |
| 14 | `stories-vn.js:90` | Con Rồng cháu Tiên | "Người con cả lên làm vua" thiếu chi tiết người con cả **theo mẹ** lên Phong Châu. Trang 7–8 vừa chia 50/50 nên bé có thể thắc mắc. | "Người con cả theo mẹ lên núi, được tôn làm vua, gọi là vua Hùng, đóng đô ở Phong Châu." | Truyền thuyết theo SGK Ngữ văn 6 | NHÃN thấp |
| 15 | `parent.js:435-442` | Ghi công | Mục "Ghi công & giấy phép" chưa có dòng nào nói về truyện. | Thêm dòng: "Truyện cổ tích, truyền thuyết, đồng dao: dân gian, Bé Học Vui tự kể lại. Truyện cười, truyện Thế giới tiếng Anh: Bé Học Vui tự viết. Đồng dao tiếng Anh: dân gian, đã hết bảo hộ." Sau này thêm truyện CC BY thì mỗi truyện có dòng riêng: tác giả, họa sĩ, giấy phép, đường dẫn. | Quyền được nêu tên không bao giờ hết | NHÃN thấp |
| 16 | `stories-fun.js:93` | Bà còng đi chợ | "Đưa bà qua quãng đường **đông**" – bản quen thuộc là "đến quãng đường **cong**" (vần với "còng"). | Đổi lại thành "Đưa bà đến quãng đường cong / Đưa bà vào tận ngõ trong nhà bà". | Bản truyền miệng phổ biến | NN thấp |
| 17 | `stories-fun.js:97` | Con gà cục tác | "**Mẹ** ơi đi chợ mua tôi đồng riềng". Bản phổ biến là "**Bà** ơi". | Đổi thành "Bà ơi" (hoặc giữ, vì có dị bản; *chưa kiểm* độ phổ biến). | | NN thấp |
| 18 | `stories-quiz.js:41` | Sơn Tinh Thủy Tinh | "Thủy Tinh" trong câu hỏi viết kiểu cũ. VI-FIX chỉ ghi `stories-quiz.js:142`, nên dòng này chưa có trong kế hoạch. | "Thuỷ Tinh". Gộp vào mục 1 của VI-FIX. | VI-FIX mục 1 | NN thấp |
| 19 | `stories-vn2.js:20` (tên) | Sơn Tinh Thủy Tinh | Tên truyện không có dấu phẩy, trong khi `viet.js:208` viết "Sơn Tinh, Thuỷ Tinh". | Thống nhất thành "Sơn Tinh, Thuỷ Tinh" (theo SGK). | | NN thấp |
| 20 | `stories-vn2.js:114` (Lý Thông) | Thạch Sanh | "Lý" là họ, tên riêng. Theo quy ước i Hán Việt thì công cụ kiểm sẽ báo lỗi. | Thêm "Lý Thông" vào danh sách cho phép của lint (đừng đổi thành "Lí"). | VI-FIX: tên riêng ghi vào allowlist | NN thấp |
| 21 | toàn kho | Lời thoại | Lời nhân vật đặt sau dấu ":" mà không có ngoặc kép hay gạch đầu dòng (ví dụ "Chim nói: Ăn một quả…"). SGK lớp 1–2 dùng ngoặc kép. Bé lớp 1–2 tự đọc khó tách lời kể với lời nhân vật. | Giữ cho giọng đọc. Khi hiện chữ, nên bọc lời thoại trong “ ”. Làm một lần bằng script, rồi bé nghe thử. | Quy ước chính tả SGK | NN thấp |
| 22 | `stories-fun.js` (STORY_GROUPS `fun`) | Nhóm "Truyện cười" | Trong Ngữ văn, "Truyện cười" là một thể loại dân gian (Treo biển, Lợn cưới áo mới; `viet.js:211`). Nhóm truyện app tự viết mang cùng tên dễ gây lẫn khi bé học thể loại. | Đổi tên nhóm thành "Truyện vui" ("Funny tales" giữ nguyên). | `viet.js:211` | NN thấp |
| 23 | `stories-quiz.js:175` | Củ cải khổng lồ | Câu "Ông lão trồng cây gì?" có đáp án 🥕, là **cà rốt**, không phải củ cải. Tranh trang 2 (`stories-world2.js:102`) cũng dùng 🥕. Emoji ≤ Unicode 12 không có hình củ cải. | Đổi câu hỏi sang chi tiết khác, ví dụ "Ai kéo đầu tiên?" 👴/👵/🐶. Ở trang 2, ghi chú tranh là "củ cải (vẽ gần giống)", hoặc vẽ củ cải bằng SVG. | Bé học sai tên | HỎI vừa |
| 24 | `stories-fun.js:111` | Lợn con đi tắm | Câu "Mẹ tắm cho lợn con bằng gì?" có đáp án 🛁. Lời truyện không nhắc bồn tắm, chỉ tranh có. | "Tắm xong, lợn con thế nào?" ✨ sạch thơm / 😢 / 🥶. Hoặc thêm "trong chậu" vào lời truyện. | | HỎI thấp |
| 25 | `stories-quiz.js:121` | Sư tử và chuột | Đáp án 🕸️ là mạng nhện, lời truyện là "lưới". 🥅 (lưới, Unicode 9) gần hơn. | Đổi đáp án thành 🥅. Sửa cả tranh `stories-world.js:27`. | | HỎI thấp |
| 26 | `stories-princess.js:59` + `stories-quiz.js:90` | Nàng công chúa và hạt đậu | 🥜 là lạc (đậu phộng), không phải đậu Hà Lan. Emoji đậu Hà Lan 🫛 là Unicode 15, bị cấm. | Chấp nhận, nhưng sửa lời: "một hạt đậu" giữ, lời gấu khi chọn đúng nói "hạt đậu". Hoặc vẽ hạt tròn xanh bằng CSS. | | HỎI thấp |

**Đã xét và giữ nguyên, không tính là lỗi:**
- **Tấm Cám:** chỉ kể nửa đầu, kết ở đám cưới, bỏ đoạn giết Tấm, hoá thân và kết cục của Cám. Hợp tuổi, nhiều bản cho trẻ cũng làm vậy.
- **Cây khế:** người anh bơi về và biết lỗi.
- **Thạch Sanh:** chằn tinh bỏ chạy; Lý Thông xin lỗi rồi bỏ đi, không bị sét đánh.
- **Cóc kiện trời:** không con vật nào chết.
- **Chú Cuội:** "nước bẩn" thay cho chi tiết thô.
- **Hoàng tử ếch:** không ném ếch vào tường.
- **Nàng tiên cá:** kết với các nàng tiên của bầu trời (giống Andersen), không có đau đớn hay bọt biển.
- **12 nàng công chúa:** bỏ chi tiết chém đầu người cầu hôn.
- **Lọ Lem:** tha thứ cho hai chị.
- **Bạch Tuyết:** không phạt hoàng hậu bằng giày sắt nung.
- **Đồng dao tiếng Anh:** Humpty Dumpty và Jack & Jill ngã. Đây là bài dân gian, đã hết bảo hộ, chấp nhận được. Nếu muốn, gắn `bed:false` cho Humpty.
- **Câu hỏi:** 🐸 thay cho cóc (không có emoji cóc), 🎋 thay cho tre, 🍋 thay cho lá chanh. Chấp nhận được.
- **Câu dài nhất:** 25 chữ (Thánh Gióng trang 4, có lời thoại liệt kê). Truyện dành để đọc to cho nghe nên vẫn ổn. Có 11 câu từ 18 chữ trở lên (danh sách trong `long.js`).

## 3. Cần chủ dự án duyệt

1. **Sự tích cây vú sữa:** thêm trang mẹ về, mẹ con ôm nhau (mục 6). Cách khác là giữ kết mở và gắn `bed:false`.
2. **Danh sách `bed:false`** (mục 5), không tự kể trong giờ đi ngủ:
   - **Đề xuất gắn:** thanh-giong, thach-sanh, son-tinh-thuy-tinh, ba-chu-heo-con, cau-be-chan-cuu, bach-tuyet-va-bay-chu-lun, su-tich-cay-vu-sua (nếu không sửa kết), coc-kien-troi, chuot-thanh-pho-chuot-dong-que (*có thể giữ*: kết rất êm), en-humpty.
   - **Hợp giờ ngủ, nên ưu tiên:** con-rong-chau-tien, banh-chung-banh-giay, cay-khe, tam-cam, cong-chua-ngu-trong-rung, co-be-ti-hon, nang-cong-chua-va-hat-dau, nguoi-tho-giay-va-chu-lun, gio-va-mat-troi, en-twinkle, en-row, cùng các truyện chủ đề tiếng Anh.
3. **Chú Cuội:** đổi "hay quên" thành "vội quá", thêm câu kết chúc ngủ ngon (mục 8).
4. **Thêm nửa câu "cô gái đồng ý"** ở Cây tre trăm đốt, Chú Cuội, 12 nàng công chúa (mục 9).
5. **Bạch Tuyết:** đổi lời giải thích tên (mục 7).
6. **Nu na nu nống:** dùng bản cổ hay giữ bản cải biên (mục 4).
7. **Gắn lớp hay tuổi cho truyện** (`age:` hoặc `lvl:`). Hiện truyện không có trường này. Bé lớp 6–9 đang thấy cùng giá truyện mầm non. Có thể ẩn nhóm "Truyện cười" và "Đồng dao" khi `Grown.on()`, hoặc chỉ xếp xuống cuối. Đây là quyết định về sản phẩm.

## 4. Đã có trong kế hoạch, không tính (đếm: 9)

**VI-FIX** (`2026-12-18-sua-tieng-viet-vi-fix.md`, `research_notes/Soát nội dung tiếng Việt/notes.md`):
- Dấu kiểu cũ trong truyện: `stories-vn.js:29, 82, 85, 86`; `stories-vn2.js:20-31, 78, 80, 105, 107, 112`; `stories-princess.js:13, 15, 78, 94, 104, 117`; `stories-quiz.js:142`; `stories-world.js:86`.
- "kỹ" ở `stories-vn2.js:66, 86`, `stories-world.js:46`.
- "Hồ Gươm" (`stories-vn2.js:58`) dùng làm căn cứ.

Tính là 3 mục. `storyask.js:26` cũng có "kỹ" ("Con nhìn kỹ quá!"). Dòng này **chưa** có trong VI-FIX nên thêm vào lint, nhưng mình không đếm là lỗi riêng.

**EN-FIX** (`2026-12-18-sua-tieng-anh-en-fix.md`, `bang-f4.md`):
- `stories-princess.js:94` (lời trực tiếp và gián tiếp)
- chính tả Mỹ và Anh lẫn lộn trong `stories*.js`
- `stories-en.js:57` (oven = 🔥)
- truyện g1-family và g1-toys

Tính là 4 mục.

**Kế hoạch lớp 1** (`2026-12-17-lop-1-cac-mon.md`):
- Bỏ ⭐☆ ở `stories.js:170`.
- Viết lại kết "Cậu bé chăn cừu". Mã đã có kết mới ở `stories-world2.js:65`.

Kế hoạch mầm non cũng nhắc bỏ âm báo sai và ⭐ cuối truyện. Tính là 2 mục.

## 5. Đề xuất kiểm tự động cho `tests/content-lint.mjs`

Nạp `STORIES` và `STORY_QUIZ` bằng `loadApp` sẵn có. Đây là kiểm cứng, không cần chuẩn, trừ khi có ghi khác.

1. **Ghi công CC BY:** truyện có `license` bắt đầu bằng `CC` phải có đủ `author`, `illustrator`, `license`, `src` (URL https). Nếu `illustrator` rỗng thì phải ghi rõ "app tự vẽ". Mục ghi công ở `parent.js` phải liệt kê `id` của truyện đó; kiểm bằng cách tìm chuỗi `src` trong mảng ghi công. Truyện không có `license` thì phải có `origin` thuộc `['folk','pd','own']`.
2. **Nhãn truyền thuyết:**
   - Truyện có `vi` khớp với một tên trong `FOLK` (`viet.js:208`) mang nhãn "Truyền thuyết", hoặc khớp danh sách cứng `['Thánh Gióng','Sơn Tinh','Con Rồng cháu Tiên','Bánh chưng','Sự tích Hồ Gươm','Lạc Long Quân','An Dương Vương','Mỵ Châu']`, thì phải có `kind:'legend'`.
   - Truyện có `kind:'legend'` mà nhắc tên người thật trong danh sách `REAL_PERSONS` (Lê Lợi, Trần Hưng Đạo, Hai Bà Trưng…) thì phải có trường `real:[…]`.
   - Không truyện nào được nhắc người còn sống. Dùng chung danh sách người còn sống của kế hoạch lớp 9/10 (ví dụ Phạm Tuân).
3. **Độ dài câu theo nhóm hoặc tuổi** (có chuẩn, chỉ cảnh báo):
   - Tách câu theo `.!?…`, đếm chữ.
   - Ngưỡng: `fun` ≤ 14 chữ/câu, `rhyme` ≤ 8 chữ/dòng; truyện cổ tích ≤ 20 (cảnh báo), ≤ 26 (lỗi).
   - Khi có trường `age`/`lvl`: MN ≤ 15, lớp 1 ≤ 12 cho câu bé tự đọc, lớp 2 ≤ 18, lớp 3+ ≤ 25.
   - Tổng chữ mỗi truyện: `fun` ≤ 80, cổ tích ≤ 300.
4. **Giờ đi ngủ:**
   - Truyện có `bed:false` không được nằm trong kết quả `bedNext` (chạy `bedNext` 200 lần với mỗi truyện đầu).
   - Trang cuối của truyện không có `bed:false` không chứa từ trong danh sách đáng sợ `['chết','giết','máu','ăn thịt','sói','phù thủy','độc','khóc','chưa về']`. Kiểm bằng regex, có allowlist.
5. **Câu hỏi sau truyện:**
   - Mọi `STORY_QUIZ[id]` phải có truyện tương ứng.
   - `ok` nằm trong khoảng `0..a.length-1`.
   - Các phương án không trùng nhau.
   - Emoji ≤ Unicode 12, dùng lại kiểm emoji của QUY-TAC 3.
   - Emoji đáp án đúng phải xuất hiện trong `pic` của ít nhất một trang, hoặc từ khoá của câu hỏi phải có trong lời truyện.
   - Cảnh báo khi đáp án dùng emoji trong bảng "emoji dễ hiểu nhầm" (`🥕` khi lời là "củ cải", `🕸️` khi lời là "lưới", `🥜` khi lời là "đậu", `🔥` khi lời là "oven").
6. **Chính tả:** chạy `syl.js` của VI-FIX trên toàn bộ `pages[].vi`, `STORY_QUIZ[].vi` và `STORY_ASK`. Allowlist: "Lý Thông".
7. **Dấu ngoặc lời thoại** (nếu chủ dự án đồng ý mục 21): cảnh báo khi có `: [A-ZÀ-Ỹ]` mà không có “ ” trong `pages[].vi`.

## 6. Chưa kiểm

- Tên người kể lại ghi trong SGK của "Sự tích cây vú sữa" (TV2) và "Sơn Tinh, Thủy Tinh" (Ngữ văn 6). Mình nhớ là Ngọc Châu và Huỳnh Lý, chưa xem bản in.
- Tác giả bản "Nu na nu nống – đánh trống phất cờ".
- "Sự tích dưa hấu" xếp vào truyền thuyết hay cổ tích trong SGK hiện hành.
- Độ phổ biến của dị bản "Mẹ ơi / Bà ơi" (Con gà cục tác) và "Chi chi chành chành – đứt cương / chết trương".
- Không đối chiếu từng câu với các tuyển tập có bảo hộ, như Nguyễn Đổng Chi "Kho tàng truyện cổ tích Việt Nam" hay bản dịch Andersen và Grimm có tên người dịch. Lý do: máy không có bản văn. Văn trong app ngắn (140–270 chữ), câu đơn giản và không có câu văn đặc trưng nào mình nhận ra, nên rủi ro thấp.
- 15 truyện Thế giới tiếng Anh: chỉ đếm, không soát lại, vì EN-FIX đã soát.
