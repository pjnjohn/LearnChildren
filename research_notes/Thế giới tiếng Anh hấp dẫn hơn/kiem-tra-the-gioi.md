# Kiểm tra Thế giới tiếng Anh 🌍 từ góc nhìn của bé (chỉ đọc mã, ngày 17/12/2026)

*Phạm vi: đọc mã trên nhánh `feat/them-noi-dung` (có thay đổi chưa commit của phiên khác, không đụng vào), xem ảnh chụp test trong `tests/out/`. Không chạy app trên iPad thật. "Nguồn" ở đây là file:dòng trong repo, không phải URL web. Mọi chỗ nói về cảm nhận của bé đều là suy luận từ mã: chưa có quan sát bé thật nào (memory: GoatCounter mới là lượt thử). Những gì ba báo cáo trước đã khuyên và đã làm xong (vòng gặp từ 5 bước, một truyện nhiều tối, sổ từ chỉ bố mẹ xem, 10 phút cùng con, gentle) thì không nhắc lại ở đây như đề xuất mới.*

## (a) Bé 4 tuổi, 6 tuổi và 9 tuổi thấy gì, làm gì trong một buổi

### Takeaway
Bé 4 tuổi chạm 4–5 lần (kể cả chạm quả địa cầu) mới tới thứ "vui". Ở hai trò chính "Bạn cáo nói nhầm" và bước sửa lỗi của "Gặp từ", **các nút chọn chỉ là chữ tiếng Anh**, bé chưa biết đọc nên chỉ đoán được. Nút "Trò Tiếng Anh" đưa bé ra khỏi thế giới, vào màn đố chung: có menu lớp, có gấu thay cho cáo, có hộp quà, có ⭐, lớp 1 còn có trò nối chữ. Thoát ra thì về thẳng bản đồ. Bé 9 tuổi (lớp 4) chỉ thấy dòng "🌱 Chủ đề lớp 4 đang được làm" cùng 15 chủ đề mầm non và lớp 1, nên gần như không có gì dành cho tuổi bé.

### Cited Findings
**Đường vào (mọi tuổi)**
- Trên bản đồ, quả địa cầu `enworld` là một nơi riêng. Chạm vào thì hình bé đi tới mất 450 ms rồi mới mở (`MapWorld.go`) — [js/map.js:100-105](js/map.js), [js/map-world.js:44-50](js/map-world.js).
- Lần đầu vào: màn chọn chủ đề. Cáo nói tiếng Việt: "Hello! Mình là cáo. Bé chọn một chủ đề…". Ô chủ đề có emoji to, tên tiếng Anh in đậm, tên tiếng Việt nhỏ — [js/english-world.js:408-421](js/english-world.js).
- **Lần sau:** nếu đã lưu chủ đề (`enwTopic`), app mở thẳng màn 3 cửa của chủ đề cũ, **bỏ qua màn chọn chủ đề** — [js/english-world.js:663](js/english-world.js).
- Thanh trên cùng của thế giới luôn hiện bộ đếm ⭐ — ảnh [tests/out/english-world-ipad.png](tests/out/english-world-ipad.png) và [tests/out/english-world-oops.png](tests/out/english-world-oops.png). Nghe hết truyện cũng gọi `addStar()` và hiện "🎉📖 Hết truyện! Bé giỏi quá!" — [js/stories.js:116](js/stories.js), [js/stories.js:169-177](js/stories.js).

**Bé 4 tuổi (mầm non): 3 chủ đề là Animals, Colors, Head to toes**
- Số lần chạm tới thứ vui đầu tiên (tính từ khi đã vào thế giới, lần đầu):
  - Truyện: chủ đề → 🎧 Nghe → 📖 truyện = 3 lần chạm, rồi truyện tự lật trang (`auto` mặc định bật) — [js/stories.js:33](js/stories.js).
  - Hoạt cảnh: chủ đề → 🎧 → 🎬 → màn xem trước 3 từ → nút chữ "▶️ Xem hoạt cảnh" = 4 lần chạm — [js/english-world.js:519-524](js/english-world.js), [js/english-scene.js:29-36](js/english-scene.js).
  - Chant: chủ đề → 🎧 → 🎵 → nút chữ "▶️ Hát cùng nhau" = 4 lần chạm. Một lượt chant dài khoảng 4 dòng × 4 phách × 650 ms × 2 vòng, cộng lời dẫn, tức khoảng 25 giây — [js/english-world.js:530-561](js/english-world.js).
  - Gặp từ: chủ đề → 🎮 Chơi → 🌟 = 3 lần chạm. Sau đó bé **chỉ xem, không phải chạm gì** suốt khoảng 3 từ × (nói "Nhìn này" + đọc từ + cử chỉ + chờ 1,2 s + "Cùng nói nào" + chờ 1,8 s + câu mẫu + chờ 0,9 s), khoảng 40 giây. Đến bước cáo nói nhầm mới có nút 🙅 — [js/english-world.js:579-620](js/english-world.js).
- **Chữ mà bé chưa biết đọc là vật cản:**
  - Ở bước sửa lỗi và bước "cáo quên tên" của Gặp từ, nút chọn chỉ có chữ (`ewopt` = `<b>cat</b>`) — [js/english-world.js:603](js/english-world.js), [js/english-world.js:612](js/english-world.js).
  - Ở "Bạn cáo nói nhầm", 3 nút chọn cũng chỉ có chữ — [js/english-world.js:645](js/english-world.js). Ảnh test xác nhận: tranh con vịt to, bên dưới là ba nút chữ "duck / cat / cow" — [tests/out/english-world-oops.png](tests/out/english-world-oops.png).
  - Chạm nhầm chữ thì app đọc từ đó. Nhưng chạm đúng thì được nhận luôn, nên bé không thể nghe thử từng nút trước khi chọn — [js/english-world.js:604-605](js/english-world.js), [js/english-world.js:646-650](js/english-world.js).
- Trò Tiếng Anh mầm non (`ENG.mn`) có `colorQ` và `countEn` với đáp án là chữ ("red", "three"), và `helloQ` với đáp án là câu tiếng Anh viết ("🌇 Good afternoon!"). Câu hỏi của `helloQ` là câu tiếng Việt dài — [js/english.js:23-25](js/english.js), [js/english.js:215-218](js/english.js), [js/english.js:1515](js/english.js).
- Mầm non vào "Trò Tiếng Anh" từ một chủ đề thì **không lọc theo chủ đề**: `EN_FOCUS` chỉ dùng cho lớp 1 (`eg1Topics`) — [js/english.js:254-255](js/english.js), [js/english-world.js:569](js/english-world.js).

**Bé 6 tuổi (lớp 1)**
- Học kỳ 1 có 5 chủ đề, cộng 3 chủ đề mầm non để ôn. Học kỳ 2 có 12 chủ đề (gồm 2 chủ đề nghe thêm), cộng 3 chủ đề mầm non, tức 15 ô. Học kỳ tự tính theo tháng: tháng 9 tới tháng 1 là học kỳ 1 — [js/english.js:252](js/english.js), [js/english-world.js:398-421](js/english-world.js).
- Chạm "Trò Tiếng Anh" thì mở `gradeGame`. Màn này có menu chọn lớp (`<select>`), thanh tiến độ kết thúc bằng 🎁, gấu 🐻 ở góc, ⭐, và trò **nối hình với chữ** ("bag / crayon / ruler") ngay ở lớp 1 học kỳ 1, giai đoạn được dặn là "nghe – nói là chính, chữ nhỏ" — [tests/out/english-g1-world.png](tests/out/english-g1-world.png), [js/grade.js:37-40](js/grade.js), [js/english.js:1561-1562](js/english.js).
- Mỗi lượt có 6 câu (`roundLen`), xong thì tự chơi tiếp lượt mới — [js/core.js:767](js/core.js). Nút 🏠 trong trò về thẳng màn chính, không về lại Thế giới tiếng Anh: `openGame` nằm ở cấp app — [js/main.js:218-231](js/main.js).
- Học kỳ 2 có thêm 🔤 Chữ cái (13 chữ), "Một hay nhiều?" và Nghe và đưa. Ba trò này dùng tranh làm nút chọn, rất hợp với bé chưa đọc — [js/english-world.js:428-478](js/english-world.js), [js/english-world.js:572-576](js/english-world.js).

**Bé 9 tuổi (lớp 4)**
- `LV>=2` mà chưa có chủ đề của lớp mình thì màn chọn hiện dòng "🌱 Chủ đề lớp 4 đang được làm – mình ôn cùng cáo nhé", rồi tới **mọi chủ đề mầm non và lớp 1** (15 ô) để ôn — [js/english-world.js:414-417](js/english-world.js).
- Lớp 4 trở lên bật `Grown`, nên cáo chỉ hiện chữ trong bong bóng, không đọc to (`pal` có `!Grown.on()`) — [js/core.js:593-595](js/core.js), [js/english-world.js:404-405](js/english-world.js). Giọng tiếng Anh vẫn đọc chậm (`slow()` áp cho cả thế giới) — [js/aivoice.js:128](js/aivoice.js).
- "Trò Tiếng Anh" ở lớp 4 là các bộ hội thoại `dlg4` nhiều chữ, không theo chủ đề — [js/english.js:472](js/english.js).

**Kết thúc buổi**
- Hoạt cảnh kết thúc yên tĩnh với "🔁 Xem lại / ✅ Xong" — [js/english-scene.js:124-127](js/english-scene.js).
- Gặp từ xong thì tự về menu Chơi sau 1,2 giây — [js/english-world.js:616-617](js/english-world.js).
- Chant xong thì hiện nút "🔁 Hát lại" — [js/english-world.js:558-559](js/english-world.js).
- **"Bạn cáo nói nhầm" không bao giờ kết thúc**: `round()` gọi `next()` mãi, không có lượt, không có màn cuối — [js/english-world.js:621-655](js/english-world.js).
- Ôn vui và Nghe tìm âm đầu có 5 lượt, rồi tự quay lại — [js/english-world.js:449](js/english-world.js), [js/english-world.js:483](js/english-world.js).
- Cả thế giới không có lời chào tạm biệt. Bé thoát bằng 🏠.

**Thời gian chờ**
- Giọng AI tiếng Anh: mô hình 63,5 MB cộng thư viện khoảng 20 MB dùng chung, tổng khoảng 83 MB. App **tự tải** sau `load` + 50 ms, chỉ khi đang ở màn chính, kể cả khi bố mẹ chưa chọn gì (`enAI` mặc định bật) — [js/aivoice.js:105](js/aivoice.js), [js/aivoice.js:115-121](js/aivoice.js), [js/aivoice.js:175](js/aivoice.js), [js/aivoice-worker.js:39](js/aivoice-worker.js).
- Đo trên Chrome máy bàn: tải và nạp mất 13 s, nạp vào bộ nhớ mất 3,4 s. Chưa đo trên iPad — [TAI-LIEU-DU-AN.md:366](TAI-LIEU-DU-AN.md).
- Chưa nạp xong thì câu đó đọc bằng giọng máy, không bắt chờ, và không có chỉ báo đang nạp (`busy(){}`) — [js/aivoice.js:106](js/aivoice.js), [js/aivoice.js:135](js/aivoice.js).
- Kịch bản hoạt cảnh mầm non chỉ 2,9 KB và nạp khi mở cửa 🎬 (`<script>` động) — [js/english-scene.js:17-20](js/english-scene.js), `wc -c js/en-scenes/mn.js` = 2912 byte.

### Inferences
- Với bé 4 tuổi, "Bạn cáo nói nhầm" và bước 4–5 của Gặp từ, hai chỗ có giá trị nhất về "lỗi thuộc về nhân vật", lại thành trò đoán 1/2 hoặc 1/3. Bé đoán đúng vẫn được khen, nên bé không thật sự "dạy" cáo. Đây là lỗi lớn nhất nhìn từ phía bé, và sửa rất rẻ: thêm `enwPic(c)` vào nút.
- Lần quay lại vào thẳng chủ đề cũ thì nhanh, nhưng bé ít khi được tự chọn chủ đề mới và không thấy "thế giới lớn dần" (xem phần d).
- Từ Thế giới, bé dễ lạc vào "Trò Tiếng Anh" (ô màu xanh lá, cùng hàng với 2 trò của cáo), một màn có luật khác hẳn (sao, quà, gấu, chữ) và không có lối về thế giới. Bé dễ thấy đây là chỗ cụt.
- Bé 9 tuổi gần như không có lý do tự vào: nội dung là của em nhỏ, cáo im lặng, giọng đọc chậm.

### Gaps
- Chưa đo thật trên iPad: thời gian tải 83 MB qua Wi-Fi, thời gian nạp mô hình, độ trễ mỗi câu khi tạo giọng Piper chậm (`length 1.3`) bằng WASM 1 luồng.
- Chưa kiểm `Talk.card()` ở màn cuối truyện hiện gì với truyện `enworld` ([js/stories.js:175](js/stories.js)).
- Mọi số liệu thời gian ở trên tính từ hằng số trong mã, chưa bấm giờ thật.

## (b) Chấm theo 12 điều nên làm của "Thế giới học thu hút bé.md"

### Takeaway
Thế giới làm tốt 4 điều: lỗi thuộc về nhân vật, gặp trước khi hỏi, quyền chọn, 10 phút cùng con. Làm được một nửa ở 3 điều: thế giới lớn dần, kết thúc yên tĩnh, hoạt hình chỉ ở chỗ chuyển cảnh. **Thiếu hẳn** 5 điều: bạn đồng hành có đời sống riêng, bất ngờ theo lịch, phản hồi cụ thể, sổ sưu tầm cho bé, thứ bé tự làm ra trong thế giới.

### Cited Findings
| # | Điều nên làm | Hiện trạng | Nguồn |
|---|---|---|---|
| 1 | Thế giới đổi vì bé học | **Một phần**: bạn nhỏ đi lại khi chủ đề "quen" (≥ 60% số từ), nhưng nằm ở cuối màn chọn chủ đề, một màn bé ít khi thấy | [js/english-world.js:383](js/english-world.js), [:425](js/english-world.js), [:663](js/english-world.js) |
| 2 | Bất ngờ theo lịch hoặc theo nội dung | **Thiếu**: không có khách lạ, không có Noel/Tết, cảnh không đổi theo giờ hay mùa. Nền `night` có sẵn nhưng chỉ dùng trong kịch bản | [js/english-scene.js:13](js/english-scene.js), [:72](js/english-scene.js) |
| 3 | Bạn đồng hành có đời sống riêng | **Thiếu**: cáo nói câu cố định, không gọi tên bé (`settings.callName` có sẵn), không nhắc từ hôm qua, không buồn ngủ buổi tối, không có món thích | [js/english-world.js:404-405](js/english-world.js), [js/core.js:25](js/core.js) |
| 4 | 2–3 lựa chọn và chỗ chơi tự do | **Có**: chủ đề, 3 cửa, nhiều trò. Dải từ ở màn 3 cửa chạm nghe tự do | [js/english-world.js:493-501](js/english-world.js) |
| 5 | Gặp trước khi hỏi | **Có** ở Gặp từ và màn xem trước hoạt cảnh. **Bị phá** khi vào Trò Tiếng Anh (hỏi ngay, mầm non không theo chủ đề) | [js/english-world.js:579-600](js/english-world.js), [js/english.js:1515](js/english.js) |
| 6 | Lỗi nằm ở nhân vật, sai không có âm báo | **Có**: oops, meet, gentle cho mọi lớp. Nhưng nút chỉ có chữ nên bé mầm non không sửa được thật | [js/english-world.js:603](js/english-world.js), [:645](js/english-world.js), [js/english.js:2555](js/english.js) |
| 7 | Phản hồi cụ thể | **Thiếu**: "Bé nhớ nhiều từ ghê!", "Great listening!", "Bé giỏi quá!", "Đúng rồi, bé nhớ giỏi ghê!" đều là lời khen chung. Riêng "Một hay nhiều?" có nhắc lại "cat… cats!", gần với phản hồi cụ thể | [js/english-world.js:449](js/english-world.js), [:483](js/english-world.js), [:614](js/english-world.js), [js/stories.js:177](js/stories.js), [js/english-world.js:470](js/english-world.js) |
| 8 | Sổ sưu tầm thứ đã học | **Thiếu với bé**: `EnSeen` chỉ bố mẹ xem. Bé không có "sổ bạn của cáo" | [js/english-world.js:337-358](js/english-world.js) |
| 9 | Bé làm ra thứ của mình | **Rất yếu**: chỉ có clip Studio qua cửa 🎤, mà Studio mặc định tắt. `KidRec` (bé thu giọng đọc theo) chỉ bật cho `fun/rhyme/enrhyme`, **không bật cho truyện `enworld`** | [js/stories.js:206](js/stories.js), [js/core.js:32](js/core.js) |
| 10 | Kết thúc yên tĩnh, không tự phát tiếp | **Một phần**: hoạt cảnh làm tốt. Oops không có hồi kết. Trò Tiếng Anh tự sang lượt mới | [js/english-scene.js:124-127](js/english-scene.js), [js/english-world.js:636](js/english-world.js), [js/core.js:767](js/core.js) |
| 11 | 10 phút cùng con | **Có**, ở khu bố mẹ | [js/parent.js:383-385](js/parent.js) |
| 12 | Hoạt hình chỉ ở chỗ chuyển cảnh | **Phần lớn đạt**. Chỗ chưa đạt: canvas hoạt cảnh vẽ lại mọi khung hình kể cả khi đứng yên, bạn nhỏ đi lại liên tục, `burstAt` pháo nhỏ khi đúng. Chant cố ý có chuyển động để bé làm theo (TPR), như vậy là hợp lý | [js/english-scene.js:74-89](js/english-scene.js), [css/app.css:1570](css/app.css), [js/english-world.js:604](js/english-world.js) |

- Thêm một điểm trái với tinh thần "không điểm": bộ đếm ⭐ hiện trong thế giới, và truyện cộng sao. Báo cáo trước đã khuyên phương án B (ẩn sao toàn app). Commit `cd59d7c7` ghi "Kế hoạch… ẩn sao toàn app (B)" nhưng mã hiện tại chưa làm — [js/core.js:718](js/core.js).
- 🙊 là biểu tượng của trò "Bạn cáo nói nhầm" (khỉ che miệng), trong khi bạn đồng hành là cáo — [js/english-world.js:567](js/english-world.js).

### Inferences
- Phần "lõi học" đã đúng nghiên cứu. Phần "đời sống" mới quyết định bé có tự quay lại hay không: nhân vật, bất ngờ, sưu tầm, thứ bé làm ra. Đây gần như là khoảng trống hoàn toàn.

### Gaps
- Chưa thấy trẻ thật phản ứng với ⭐ hay với bạn nhỏ đi lại.

## (c) Lượng nội dung: hiện có, theo kế hoạch, và bao lâu thì bé dùng hết

### Takeaway
Mầm non chỉ có **3 chủ đề, 22 từ, 3 truyện 6 trang, 3 chant 4 dòng, 3 hoạt cảnh**, và **không có kế hoạch thêm**. Bé dùng mỗi ngày sẽ xem hết nội dung mới trong khoảng 1–3 ngày. Thế giới ngừng lớn sau khoảng 1–2 tuần. Lớp 1 học kỳ 1 có 5 chủ đề, hết nội dung mới trong chưa tới một tuần, rồi phải chờ tới tháng 2 mới tự mở học kỳ 2.

### Cited Findings
- Đếm bằng cách nạp `EN_TOPICS` qua node:

| Cấp | Chủ đề | Từ | Truyện | Chant | Hoạt cảnh | Khác |
|---|---|---|---|---|---|---|
| Mầm non | 3 (animals 8, colors 7, body 7) | 22 | 3 × 6 trang | 3 × 4 dòng | 3 (mn.js 2,9 KB) | — |
| Lớp 1 HK1 | 5 (8, 7, 8, 7, 10 từ) | 40 | 5 × 6 trang | 5 | 5 | 1 đồng dao gắn (Buckle) |
| Lớp 1 HK2 | 5 lõi (7, 8, 8, 8, 7) + 2 nghe thêm (6, 7) | 38 + 13 | 7 | 5 | 7 | 13 chữ cái, 3 đồng dao gắn, "Một hay nhiều?" |
| Lớp 2–12 | 0 chủ đề trong thế giới | — | — | — | — | dòng "🌱 đang được làm" |

  Tổng số từ khác nhau là 98. Nguồn: [js/english-world.js:13-312](js/english-world.js), [js/en-scenes/mn.js](js/en-scenes/mn.js), [js/en-scenes/g1.js](js/en-scenes/g1.js) (12 cảnh, 12,2 KB).
- Ngoài thế giới: 10 đồng dao tiếng Anh trong Truyện (Twinkle, Humpty, Baa Baa, Hickory, Buckle, Rain, Diddle, Row, Pat-a-Cake, Jack and Jill). **Chưa bài nào gắn vào chủ đề mầm non** (trường `rhymes` chỉ có ở lớp 1) — [js/stories-en.js:12-45](js/stories-en.js).
- Kế hoạch:
  - Mầm non dừng ở 3 chủ đề (Bản B), không có bản nào thêm — [docs/superpowers/plans/2026-12-17-the-gioi-tieng-anh.md:97-101](docs/superpowers/plans/2026-12-17-the-gioi-tieng-anh.md).
  - Lớp 1: 12 chủ đề, đã đủ — [docs/superpowers/plans/2026-12-17-tieng-anh-lop-1.md:17](docs/superpowers/plans/2026-12-17-tieng-anh-lop-1.md).
  - Lớp 2: 10 cảnh lõi + 2 cảnh nghe thêm, 50–60 từ mới, truyện 4 vai, 8 bước đọc. `js/en-phonics.js` đang làm dở, chưa commit, chưa có trong `index.html` — [docs/superpowers/plans/2026-12-17-tieng-anh-lop-2.md:30](docs/superpowers/plans/2026-12-17-tieng-anh-lop-2.md), [js/en-phonics.js:1-10](js/en-phonics.js).
  - Lớp 3: 11 chủ đề, 40–60 truyện. Lớp 4: 15 chủ đề. Lớp 5: 15 chủ đề — [docs/superpowers/plans/2026-12-17-tieng-anh-lop-3.md:11](docs/superpowers/plans/2026-12-17-tieng-anh-lop-3.md), [:43](docs/superpowers/plans/2026-12-17-tieng-anh-lop-3.md), [docs/superpowers/plans/2026-12-17-tieng-anh-lop-4.md:66](docs/superpowers/plans/2026-12-17-tieng-anh-lop-4.md), [docs/superpowers/plans/2026-12-17-tieng-anh-lop-5.md:56](docs/superpowers/plans/2026-12-17-tieng-anh-lop-5.md).
- Ngưỡng "quen": n ≥ 10 lần gặp và d ≥ 3 ngày (mầm non) hoặc 4 ngày (lớp 1+). Chủ đề "quen" khi ≥ 60% số từ đã quen — [js/english-world.js:338](js/english-world.js), [:353](js/english-world.js), [:383](js/english-world.js).
- Giờ đi ngủ: mỗi truyện kể 4 tối (`NIGHTS:4`), xoay vòng trong các chủ đề được phép — [js/english-world.js:361-371](js/english-world.js).
- Ôn vui chỉ hiện khi đã gặp ≥ 6 từ và lần trước cách ≥ 3 ngày — [js/english-world.js:385-390](js/english-world.js).
- Một lỗi nhỏ: `EnBed.pick` lọc bằng `levelNum()>=+t.lvl` mà **không xét học kỳ**, nên bé lớp 1 học kỳ 1 có thể được kể truyện của chủ đề học kỳ 2 trước giờ ngủ, khác với màn chọn chủ đề — [js/english-world.js:364](js/english-world.js) so với [:399](js/english-world.js).

### Inferences
- Ước lượng cho bé mầm non chơi khoảng 10 phút mỗi ngày:
  - Một chủ đề có 3 thứ mới (truyện khoảng 1–1,5 phút, chant khoảng 25 giây, hoạt cảnh khoảng 1–1,5 phút) cộng Gặp từ khoảng 1 phút. Vậy **thứ mới của cả 3 chủ đề hết sau 1–3 buổi**.
  - Để 22 từ đều "quen" cần mỗi từ ≥ 3 ngày khác nhau. Nếu bé đổi chủ đề, mất khoảng 3–4 ngày (chạm cả 3 chủ đề mỗi ngày) tới khoảng 9–12 ngày (mỗi ngày một chủ đề). Sau đó cả 3 bạn nhỏ đã đi lại, **thế giới ngừng lớn hẳn**.
  - Vòng giờ đi ngủ 3 truyện × 4 tối = 12 tối rồi lặp lại.
  - Lặp lại là chủ ý của nghiên cứu (ít từ, nhiều ngày). Nhưng chỉ có 3 truyện và 3 cảnh thì rất dễ chán, nhất là khi bé ở nhà đang chọn video và clip.
- Lớp 1 học kỳ 1, chơi giữa tháng 12: 5 chủ đề, nội dung mới hết trong khoảng 3–5 buổi. Học kỳ 2 chỉ tự mở từ tháng 2 (bố mẹ đổi được bằng `settings.enTerm`). Tức là khoảng 6 tuần chỉ có nội dung cũ.
- Cách rẻ nhất để có thêm nội dung mầm non là dùng lại kho từ có sẵn của `ENG_MN_X` (EN_FAMILY, EN_TOYS, EN_MN_FOOD, EN_FEEL, EN_SHAPES đều có emoji) và gắn 10 đồng dao sẵn có vào chủ đề — [js/english.js:217-218](js/english.js). Truyện, chant và cảnh mới vẫn phải qua `en_check` và chủ dự án duyệt (QUY-TAC §5b).

### Gaps
- Không có dữ liệu sử dụng thật để kiểm các con số ngày ước lượng.
- Chưa đếm chính xác thời lượng từng truyện và cảnh khi đọc bằng Piper chậm.

## (d) Thế giới "lớn dần" thế nào, và bé có nhận ra không

### Takeaway
Thứ duy nhất lớn dần là một dải cao 64 px **ở cuối màn chọn chủ đề**. Trong dải, emoji của chủ đề đã quen (🐶 🎨 🙂…) đi qua đi lại. Khi bé quay lại, app vào thẳng chủ đề cũ nên bé hiếm khi thấy dải này. Bản đồ màn chính cũng không có gì của tiếng Anh. **Rất có thể bé không nhận ra.**

### Cited Findings
- `.ewworld` cao 64 px, nằm sau lưới chủ đề và lối phụ. Mỗi chủ đề quen thêm một `ewwalker` là emoji biểu tượng của chủ đề, chạy hoạt hình `ewwalk` 7 giây. Không có tiếng, không có lời cáo — [js/english-world.js:425-426](js/english-world.js), [css/app.css:1569-1572](css/app.css).
- Ô chủ đề cao `clamp(120px,24vh,220px)`, xếp 3 cột. Lớp 1 học kỳ 2 có 15 ô, tức 5 hàng, cộng dòng "🔁 Ôn lại" và lối phụ. Như vậy dải bạn nhỏ **nằm dưới mép màn hình**, phải cuộn mới thấy — [css/app.css:1491-1493](css/app.css), [js/english-world.js:416-424](js/english-world.js).
- Quay lại thì vào thẳng `doors()` nếu đã lưu `enwTopic` — [js/english-world.js:663](js/english-world.js).
- Ô chủ đề không đổi hình khi đã quen (không huy hiệu, không vật mới). Cửa 🎬 chỉ thêm 🔁 nhỏ khi đã xem — [js/english-world.js:508](js/english-world.js).
- Dải thế giới trên màn chính chỉ có làng, bể cá và tranh. Không có ô tiếng Anh, trái với QUY-TAC §4 ("Thành quả của bé hiện luôn trên bản đồ màn chính… trò mới có thành quả lâu dài thì thêm vào đó") — [js/map-world.js:59-79](js/map-world.js), [QUY-TAC.md](QUY-TAC.md) §4.
- "Bạn nhỏ" thật ra là biểu tượng của chủ đề (🎨, 🙂), không phải nhân vật. Bộ máy hoạt cảnh lại có sẵn 16 nhân vật (`CAST`: nam, mai, bear, bunny, cat, fox, mom…) — [js/english-scene.js:14](js/english-scene.js).

### Inferences
- Bé dễ nhận ra hơn nhiều nếu: (1) bạn nhỏ hiện ở màn 3 cửa hoặc ngay đầu thế giới, (2) dùng nhân vật trong `CAST` hay con vật đã học, không dùng biểu tượng chủ đề, (3) có một ô trên dải màn chính kiểu `mw-vil`, (4) cáo **nhắc một câu** khi có bạn mới, theo kiểu bất ngờ không báo trước ("Ơ, bạn vịt tới chơi nè – Quack!"), không phải popup.

### Gaps
- Chưa có ảnh test nào chụp `.ewworld` có bạn nhỏ.

## (e) Vướng mắc kỹ thuật trên iPad

### Takeaway
Màn hình không bị khoá: tải và tạo giọng đều chạy trong Worker. Các rủi ro thật nằm ở chỗ khác:
- App tự tải khoảng 83 MB lần đầu mà không hỏi.
- Giọng cáo có thể đổi giữa chừng, từ giọng máy sang giọng Piper.
- Bộ nhớ có thể vượt mức khi giọng AI tiếng Việt, giọng AI tiếng Anh và camera AI của Studio cùng chạy.
- **Cửa 🎤 Nói mở Studio và bật camera kể cả khi bố mẹ chưa bật Studio.**

### Cited Findings
- **Tải:**
  - `AIVoiceEn.prepare()` chạy sau `load` + 50 ms. Chưa có trong máy mà đang ở màn chính thì tải luôn mô hình 63,5 MB và thư viện khoảng 20 MB. `enAI` mặc định bật — [js/aivoice.js:105](js/aivoice.js), [:115-121](js/aivoice.js), [:175](js/aivoice.js).
  - `cachedFetch` giữ toàn bộ các mảnh của tệp trong bộ nhớ Worker rồi mới ghép `Blob` để lưu, nên đỉnh RAM khi tải khoảng 63 MB, cộng bản Blob — [js/aivoice-worker.js:14-21](js/aivoice-worker.js).
  - Đang tải dở mà mất mạng thì tải lại cả tệp từ đầu.
  - Kiểm chỗ trống (`roomFor`, cần 90 MB) chỉ chặn khi thiếu, không hỏi bố mẹ — [js/aivoice.js:111-113](js/aivoice.js).
- **Sau khi tải:** chạy offline nhờ Cache API `be-hoc-vui-ai` — [js/aivoice-worker.js:11](js/aivoice-worker.js).
- **Nạp vào bộ nhớ:**
  - Mở `enworld`, `english`, `wordday`, `fetch` hay `studio` thì gọi `warmUp()`. Worker đọc mô hình vào `Uint8Array` rồi tạo phiên ONNX, đo trên máy bàn mất 3,4 s — [js/aivoice.js:172](js/aivoice.js), [js/aivoice-worker.js:42-50](js/aivoice-worker.js), [TAI-LIEU-DU-AN.md:366](TAI-LIEU-DU-AN.md).
  - Trong lúc nạp, câu đọc bằng giọng máy. Nạp xong thì câu sau đổi sang Piper, tức **giọng cáo đổi giữa buổi** — [js/aivoice.js:135](js/aivoice.js).
  - Mỗi câu chưa có trong bộ đệm phải tạo mới (bộ đệm giữ 40 câu, `MAXC:40`), chỉ câu kế tiếp trong cùng lời được tạo trước — [js/aivoice.js:129-146](js/aivoice.js).
- **Bộ nhớ:**
  - Giọng AI tiếng Việt chạy ở Worker riêng, mô hình 63,2 MB, nếu bố mẹ chọn — [js/aivoice.js:14-16](js/aivoice.js).
  - Cửa 🎤 Nói mở Studio, gọi `camOn()` và `faceStart()` (camera AI) trong khi phiên Piper tiếng Anh vẫn nằm trong bộ nhớ — [js/studio.js:682](js/studio.js).
  - Chưa đo tổng RAM trên iPad. Worker có ghi chú rằng Safari iPhone báo "Out of memory" với bản ONNX đa luồng — [js/aivoice-worker.js:3](js/aivoice-worker.js).
- **Mở khoá âm thanh:** màn #start gọi `unlockAudio()` (tạo AudioContext, mồi speechSynthesis), chant gọi lại `unlockAudio()` — [js/core.js:125-130](js/core.js), [js/main.js:302](js/main.js), [js/english-world.js:544](js/english-world.js). Chưa thấy vướng.
- **Luồng chính:**
  - `EnSeen` không cache: mỗi `get/known/n` đều `JSON.parse` toàn bộ `localStorage['enSeen']`. `topics()` gọi `enwKnown` cho mọi chủ đề và `EnFun.due()` cho mọi từ, khoảng 200–250 lần parse — [js/english-world.js:340](js/english-world.js), [:351-353](js/english-world.js), [:383-387](js/english-world.js), [js/core.js:20](js/core.js).
  - `EnSeen.save` có `JSON.stringify` trong vòng lặp — [js/english-world.js:341-343](js/english-world.js).
  - Chuẩn hoá PCM chạy trên luồng chính, O(n), rất nhẹ — [js/aivoice.js:79-80](js/aivoice.js).
- **Canvas hoạt cảnh:**
  - `requestAnimationFrame` vẽ lại toàn cảnh mỗi khung hình (bỏ qua khi `document.hidden`), kể cả khi đang chờ bé chạm.
  - `stop()` huỷ rAF nhưng **không đặt `cv.width=0`** để nhả bộ nhớ canvas như QUY-TAC §5 dặn — [js/english-scene.js:74](js/english-scene.js), [:121](js/english-scene.js), [QUY-TAC.md](QUY-TAC.md) §5.
- **Cổng bố mẹ:**
  - Studio mặc định tắt (`settings.enabled.studio=false`) — [js/core.js:32](js/core.js).
  - Cửa 🎤 Nói vẫn luôn hiện, và `talk()` gọi thẳng `openGame('studio')` — [js/english-world.js:656-661](js/english-world.js). `openGame` không kiểm `settings.enabled` — [js/main.js:218-231](js/main.js).
  - `startStudio` gọi `camOn()` ngay — [js/studio.js:682](js/studio.js).
  - QUY-TAC §5b yêu cầu khi bố mẹ bật Studio hay camera thì phải có dòng giải thích và ghi ngày bật (`camConsentAt`) — [js/parent.js:50-54](js/parent.js).

### Inferences
- Theo mã, một bé chưa được bố mẹ bật Studio vẫn tới được camera qua 🌍 → chủ đề → 🎤 Nói. iPad sẽ hiện hộp hỏi quyền camera bằng chữ, mà bé 4 tuổi không đọc được. Đây là lỗi cần sửa trước mọi việc làm cho hấp dẫn hơn, vì nó trái quy tắc quyền riêng tư đã chốt.
- Hiện giờ dữ liệu `enSeen` còn nhỏ (dưới 100 từ, vài KB) nên việc parse nhiều lần không gây giật. Khi sổ từ đầy tới trần 150 KB (lớp 12), mỗi lần mở màn chọn chủ đề có thể tốn vài trăm ms trên iPad cũ. Đây là suy luận, chưa đo.
- Tự tải 83 MB ở lần mở đầu là quyết định đã chốt (memory "English deep dive"). Nhưng nếu cáo đọc bằng giọng máy ở buổi đầu rồi đổi sang giọng khác, bé có thể thấy "cáo đổi giọng". Nên chốt giọng theo buổi.

### Gaps
- Chưa đo RAM, thời gian nạp và độ trễ mỗi câu trên iPad thật.
- Chưa kiểm hành vi thực tế khi mở Studio lúc `enabled.studio=false` (có thể có chặn ở chỗ khác mà tôi chưa thấy; chỉ thấy test chụp Studio, chưa có test cho trường hợp tắt).

## (f) Cải tiến rẻ nhất, tác động lớn nhất, dùng mã có sẵn

### Takeaway
Xếp theo lợi ích trên công sức. Phần lớn chỉ sửa vài dòng hoặc thêm dữ liệu, không cần tranh hay âm thanh mới.

### Cited Findings (chỗ dùng lại)
1. **Thêm tranh vào nút chọn của oops và meet:** đổi `<b>${c[1]}</b>` thành `enwPic(c)+<b>…</b>`, hàm `enwPic` có sẵn — [js/english-world.js:332](js/english-world.js), [:603](js/english-world.js), [:612](js/english-world.js), [:645](js/english-world.js). Màu đã có `ewsw`. Bé mầm non lúc đó mới thật sự "dạy" được cáo.
2. **Cổng Studio:** ẩn 🎤 Nói hoặc thay bằng một thẻ thu tiếng không cần camera khi `settings.enabled.studio===false` — [js/english-world.js:494](js/english-world.js).
3. **Oops có hồi kết:** 5 lượt, chấm tiến độ `ewdots` như `fun()`/`lfind()`, rồi kết thúc yên tĩnh với 2–3 lựa chọn — [js/english-world.js:480-491](js/english-world.js).
4. **Giữ bé trong thế giới:** với mầm non và lớp 1, thay "Trò Tiếng Anh" bằng các vòng chọn tranh có sẵn trong thế giới (`fun()`, `pairs()`, `lfind()`, `ask` của hoạt cảnh), hoặc mở `gradeGame` với cờ "từ thế giới" để ẩn `<select>` lớp, ⭐, 🎁, thay gấu bằng cáo, rồi thoát về `enworld`. Mầm non cần lọc theo chủ đề, như `eg1Topics` đã làm cho lớp 1 — [js/english.js:254-255](js/english.js), [js/grade.js:37-40](js/grade.js).
5. **Cho bé thấy thế giới lớn:**
   - Đặt `.ewworld` ở màn 3 cửa, hoặc đầu màn chọn chủ đề.
   - Dùng con vật hay nhân vật `CAST` thay cho biểu tượng chủ đề.
   - Thêm một ô trên dải màn chính theo mẫu `mw-vil` (đọc `enwKnown`).
   - Cáo nhắc một câu bất ngờ khi có bạn mới.

   Nguồn: [js/map-world.js:59-66](js/map-world.js), [js/english-scene.js:14](js/english-scene.js).
6. **Bật KidRec cho truyện `enworld`:** thêm `'enworld'` vào điều kiện `own` (một dòng). Bé thu giọng đọc theo và nghe lại giọng mình, có thứ "của mình" để khoe — [js/stories.js:206](js/stories.js), [js/kidrec.js:1-15](js/kidrec.js).
7. **Thêm chủ đề mầm non từ kho có sẵn:** Family, Toys, Food, Feelings, Shapes từ `ENG_MN_X`. Gắn 10 đồng dao có sẵn vào chủ đề mầm non qua `rhymes`, ví dụ Baa Baa → Animals, Pat-a-Cake → Food, Twinkle → buổi tối — [js/english.js:217-218](js/english.js), [js/stories-en.js](js/stories-en.js). Truyện, chant, cảnh mới vẫn qua `en_check` và chủ dự án duyệt.
8. **Cho cáo đời sống, chỉ bằng dữ liệu:**
   - Lời chào theo giờ (tối thì cáo ngáp, dùng nền `night` và động tác `sleep` có sẵn).
   - Gọi bé bằng `settings.callName`.
   - Nhắc một từ của hôm qua lấy từ `EnSeen` (`last`).
   - Bất ngờ theo lịch: Noel hay Tết thì có một khách lạ trong cảnh, dùng `CAST` và `BGS`.

   Không popup, không đếm ngày — [js/english-scene.js:12-14](js/english-scene.js), [js/english-world.js:337-358](js/english-world.js).
9. **Sổ bạn của cáo cho bé:** một cảnh vườn hay phòng của cáo, lưu bằng `Mini.set` như làng và bể cá. Mỗi từ quen thì thêm một vật hay con vật vào cảnh: mèo đi lại, màu thành hoa, cơ thể thành đồ cho cáo mặc. Không phần trăm, không ô trống — [js/map-world.js:51-55](js/map-world.js), QUY-TAC §6.1.
10. **Phản hồi cụ thể:** thay lời khen chung bằng câu nhắc lại đúng việc bé làm, như "Con sửa 'dog' thành 'cat' rồi!", dùng `w`/`said` có sẵn trong oops và meet — [js/english-world.js:647-648](js/english-world.js).
11. **Hoạt cảnh trong Giờ đi ngủ** (Bản E còn ghi "chưa làm") và sửa `EnBed.pick` xét học kỳ — [TAI-LIEU-DU-AN.md:425](TAI-LIEU-DU-AN.md), [js/english-world.js:364](js/english-world.js).
12. **Kỹ thuật:**
    - Chốt giọng theo buổi: nếu Piper chưa sẵn khi vào thì cả buổi dùng giọng máy.
    - Canvas `width=0` khi `stop()`, và vẽ thưa đi khi không có ai đang nói hay làm động tác.
    - Cache `EnSeen.all()` trong một lần dựng màn.

    Nguồn: [js/english-scene.js:121](js/english-scene.js), [js/english-world.js:340](js/english-world.js).
13. **Ẩn ⭐ trong thế giới**, theo phương án B đã duyệt ở commit `cd59d7c7` — [js/core.js:718](js/core.js).
14. **Bé lớp 4–5** (đến khi có chủ đề lớp 3–5): ẩn chủ đề mầm non, không đọc chậm khi `Grown`, và đưa phần "🌱 đang được làm" xuống cuối — [js/english-world.js:414](js/english-world.js), [js/aivoice.js:128](js/aivoice.js).

### Inferences
- Bốn việc 1–4 sửa ít dòng nhất mà đổi trải nghiệm của bé 4–6 tuổi nhiều nhất. Việc 2 là việc bắt buộc vì quyền riêng tư.
- Việc 5, 8 và 9 nhắm vào điều nghiên cứu nói là làm bé quay lại (nhân vật, bất ngờ, thế giới đổi), và dùng lại bộ máy hoạt cảnh với cách lưu của làng và bể cá.
- Việc 7 là cách duy nhất có thêm nội dung mầm non mà không phải viết từ đầu.

### Gaps
- Chưa thử với bé thật để biết bé có nhận ra bạn nhỏ hay ô trên dải không, và có thích sổ bạn của cáo không.
- Chưa kiểm xem nút có cả tranh lẫn chữ có làm bé lớp 1 học kỳ 2 phụ thuộc vào tranh, bớt nhìn chữ hay không. Có thể chỉ hiện tranh với mầm non và lớp 1 học kỳ 1.
