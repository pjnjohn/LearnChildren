# Thiết kế: Lượt chơi ngắn, hình động & phần thưởng cuối lượt (Mầm non → Lớp 5)

Ngày: 2026-12-10 · Trạng thái: chờ bố mẹ duyệt

## 1. Vì sao làm

Bé thấy chán khi học. Sau khi kiểm tra, có ba nguyên nhân:

1. **Câu lặp sát nhau.** Đã sửa riêng: `smartPick` trong `js/core.js` nhớ tới 10 câu và 2 chủ đề gần nhất. Bản sửa này nằm trên máy, chưa commit, và là nền cho thiết kế này.
2. **Mọi mục học chỉ có một kiểu**: đọc câu hỏi rồi bấm 1 trong 4 nút. Hình gần như đứng yên, không có gì khiến bé tò mò.
3. **Sticker đến quá nhanh và cắt ngang.** Cứ khoảng 4 câu đúng là có 1 sticker (`STICKER_COST = 4`). Mỗi lần như vậy một bảng to bật lên giữa câu hỏi (`checkSticker` trong `js/stickers.js`), bé phải bấm "Xem sổ" hoặc "Chơi tiếp". Cả sổ 100 sticker chỉ cần khoảng 1300 câu đúng, nên bé chăm thì vài ngày là đầy.

Bố mẹ muốn: bé **tò mò muốn bấm tiếp** nhờ nhiều hình động và bất ngờ nhỏ, phần thưởng **đến đúng lúc, không cắt ngang**, và **đủ hiếm để có giá trị**.

## 2. Mục tiêu / Không làm / Tuyệt đối tránh

**Mục tiêu**
- Mỗi mục học chia thành **lượt chơi ngắn**, có thanh tiến độ và kết thúc rõ ràng.
- Trong một lượt, **kiểu câu thay đổi** (không chỉ bấm 4 nút) và **hình trong câu hỏi chuyển động**.
- Phần thưởng **chỉ đến ở cuối lượt**, qua một **rương bất ngờ** bé chạm để mở.
- Giãn tốc độ nhận sticker, để đầy sổ mất khoảng **1–2 tháng** chơi đều.
- Làm dày nội dung các chủ đề đang quá mỏng (chỉ 2–5 câu cố định) ở mầm non → lớp 5.

**Không làm (lần này)**
- Bản đồ phiêu lưu, mở khoá chặng (hướng B, để sau).
- Lớp 6–12: giữ nguyên, chỉ được hưởng phần chống lặp và khung lượt chơi nếu không tốn thêm công.
- Thêm môn mới, máy chủ, tài khoản.

**Tuyệt đối tránh** (làm mấy điều này thì coi như hỏng, dù code chạy được)
- Bất kỳ bảng nào bật lên **giữa lượt** che câu hỏi.
- Hiệu ứng nặng làm iPad giật, hoặc rối đến mức bé không thấy câu hỏi ở đâu.
- Kiểu câu cần **đọc chữ** với bé mầm non / lớp 1. Ở các cấp này mọi câu phải nghe được và làm được bằng hình.
- Bé **mất** sticker, sao hoặc tranh đã có.
- Mất khả năng chơi offline.

## 3. Ràng buộc (từ dự án hiện có)

- HTML/CSS/JS thuần, không framework, không bước build. Mỗi file JS mới phải được thêm vào `index.html` **và** danh sách `FILES` trong `sw.js`. Test `files` sẽ kiểm tra việc này.
- Chạy trên iPad Safari, màn dọc và ngang. Test `games@ipad/ipadPortrait/phone/phoneLand` kiểm tra "không tràn ngang".
- Song ngữ Việt/Anh qua `tr()` / `T()`.
- **Giọng đọc**: app ưu tiên mp3 thu sẵn (HoaiMy, NamMinh), câu nào chưa có file thì dùng giọng máy. Câu nói mới phải được gom bằng `tools/collect_sentences.mjs`, sau đó tạo mp3 bằng `tools/make_voice.py` (mất vài giờ cho mỗi giọng). Chỉ làm bước tạo giọng khi nội dung đã ổn định, một lần ở cuối.
- Nhiều bé trên một máy: sao, sticker và cấp độ là riêng của từng bé.
- Mỗi lần phát hành phải tăng `APP_VERSION` (`js/core.js`) và `CACHE` (`sw.js`).
- Đẩy lên `main` là tự động lên GitHub Pages, tức là bé nhận bản mới ngay. Chỉ đẩy khi bố mẹ đồng ý.

## 4. Các hướng đã cân nhắc

| Hướng | Nội dung | Đánh đổi |
|---|---|---|
| **A. Lượt chơi ngắn + nhiều kiểu câu + rương cuối lượt** | Giữ menu hiện tại. Mỗi mục chơi theo lượt 6–8 câu, kiểu câu thay đổi, hình động, hết lượt mở rương | Thay đổi cảm giác chơi nhiều nhất. Khối lượng vừa đến lớn |
| B. A + bản đồ phiêu lưu | Thêm bản đồ chặng, qua chặng mở chặng sau | Động lực mạnh nhất nhưng lớn nhất, nên làm sau A |
| C. Chỉ sửa sticker + thêm hiệu ứng | Nhanh | Cốt lõi vẫn là bấm 4 nút, khó hết chán |

**Bố mẹ chọn A.**

## 5. Thiết kế

### 5.1 Khung "lượt chơi"
- Bọc quanh `quiz()` hiện có thành **lượt**: mầm non 5 câu, lớp 1–2 6 câu, lớp 3–5 8 câu *(mình tự chọn số câu)*.
- Đầu màn hình có **thanh tiến độ**: linh vật đi dọc một con đường, mỗi câu đúng tiến một bước, cuối đường là cái rương.
- Câu sai vẫn như bây giờ: thử lại, sai 2 lần thì giảm độ khó, câu sai được hỏi lại sau 2 lượt câu. Câu hỏi lại vẫn tính vào lượt.
- Hết lượt → **màn kết thúc**: rương rung rung, bé chạm để mở (xem 5.4), rồi có 2 nút to: "🔁 Chơi lượt nữa" và "🏠 Về".
- Cơ chế chống lặp (`QHIST`) và độ khó (`lvl`) **được giữ khi sang lượt mới** trong cùng mục, để lượt sau không lặp lượt trước.
- Trong một lượt có **ít nhất 2 kiểu câu khác nhau** khi mục đó có từ 2 kiểu trở lên, và không bao giờ có 3 câu liền nhau cùng một kiểu.

### 5.2 Các kiểu câu mới (dùng chung, mỗi kiểu một hàm trong file mới `js/formats.js`)
Mỗi kiểu nhận cùng dạng "câu hỏi" mà khung lượt chơi dùng, và báo đúng/sai qua cùng một chỗ, để giữ nguyên cách tính sao, `track()` và chống lặp.

| Kiểu | Bé làm gì | Ví dụ |
|---|---|---|
| **Chọn** (đã có, làm cho động) | Chạm 1 trong 3–4 đáp án. Hình trong câu chuyển động | "Con nào biết bay?" chim vỗ cánh, cá bơi |
| **Kéo vào** | Kéo vật / số / chữ vào ô trống hoặc vào giỏ | Kéo đủ 3 quả táo vào giỏ; kéo số vào `5 + ☐ = 8` |
| **Ghép cặp** | Chạm 1 cái bên trái rồi 1 cái bên phải để nối (3–4 cặp) | Chữ hoa ↔ chữ thường; từ tiếng Anh ↔ hình |
| **Tìm trong cảnh** | Chạm đúng thứ đang trốn hoặc đang chạy trong một cảnh động | Chạm 2 con cá đang bơi sang trái; chạm bóng bay có chữ B để làm nổ |
| **Xếp thứ tự** | Kéo các thẻ thành hàng đúng thứ tự | 3 → 5 → 7; ghép chữ thành từ; các bước rửa tay; vòng đời cây đậu |
| **Phân nhóm** | Kéo từng vật vào đúng nhóm (dùng lại `draggable` có sẵn) | Con vật ăn thịt / ăn cỏ; đẻ trứng / đẻ con |

Mầm non và lớp 1: không có kiểu nào cần đọc chữ. Câu hỏi luôn được đọc to, có nút 🔊.

**Cách tính một câu ở kiểu nhiều bước** *(mình tự chọn)*: một bài ghép 4 cặp, một bài xếp thứ tự hay một bài phân nhóm đều tính là **1 câu**, được **1 ⭐**, và chiếm 1 bước trên thanh tiến độ. Mỗi lần nối sai hoặc thả sai tính là 1 lần "sai" của câu đó, nên sai 2 lần thì giảm độ khó và hẹn hỏi lại, giống câu thường. `key()` của câu = kiểu câu + nội dung đã sắp xếp (ví dụ `match:A,B,C,D`), dùng cho cả chống lặp lẫn `track()`.

**Nguồn nội dung** *(mình tự chọn)*: dùng lại các bộ sinh câu hiện có khi chúng nuôi được kiểu mới, ví dụ `pairs()` → Ghép cặp, `classify()` → Phân nhóm, các danh sách `CATS` → Tìm trong cảnh. Chỗ nào bộ hiện có chỉ cho "1 đáp án + 3 đáp án sai" thì viết dữ liệu mới, và phần này thuộc bước 3 (làm dày nội dung), không chặn bước 1–2.

**Quy tắc "không cần đọc" áp dụng cả cho nội dung cũ** ở mầm non và lớp 1: câu nào chưa có lời đọc (`say`) thì bổ sung lời đọc. Ngoại lệ: **Tiếng Việt lớp 1** được phép có bài đọc chữ, vì đọc chính là bài học. Dù vậy vẫn phải có 🔊 đọc hướng dẫn ("Bé tìm tiếng có vần an").

### 5.3 Lớp "tò mò" (dùng chung cho mọi mục)
- **Hình động có lý do**: con vật dùng các hiệu ứng đã có (`a-fly`, `a-swim`, `a-hop`, `a-walk`...), vật đếm thì nhảy vào chỗ. Chỉ dùng `transform` / `opacity` để không giật. Tôn trọng thiết lập "giảm chuyển động" của máy (`prefers-reduced-motion`).
- **Gợi ý khi bé lưỡng lự**: 8 giây không chạm gì thì linh vật chỉ tay hoặc nháy vào khu vực cần làm. Không chỉ thẳng vào đáp án.
- **Câu bí ẩn**: mỗi lượt có 1 câu đặc biệt (ngôi sao vàng): hình bị che dần mở ra, hoặc hộp quà hé ra một chút. Đúng thì được thêm 1 ⭐.
- **Giải thích bằng hình khi đúng**: Toán thì các vật gộp lại hoặc tách ra trên màn hình; Khoa học thì một hình động ngắn (cây hút nước lên rễ...). Dùng chỗ `onRight` có sẵn.

### 5.4 Rương & sticker (thay cho bảng bật lên hiện nay)
- **Bỏ hẳn bảng "Sticker mới!" bật lên giữa chừng.** `addStar()` không gọi `checkSticker()` nữa.
- Sao vẫn cộng 1 cho mỗi câu đúng, hiện lặng lẽ ở góc màn hình như bây giờ.
- **Sticker chỉ đến từ rương cuối lượt.** Rương có thanh "đầy dần": mỗi lượt hoàn thành rót vào một phần, **đầy sau 3 lượt thì ra 1 sticker** *(mình tự chọn)*. Lượt chưa đủ đầy thì rương ra một bất ngờ nhỏ: linh vật nhảy múa, pháo hoa, kèm câu "còn 1 lượt nữa là có sticker!".
- **Tối đa 3 sticker mỗi ngày** cho mỗi bé *(mình tự chọn)*. Đạt mức này thì rương vẫn mở ra bất ngờ, kèm câu "Mai bé quay lại nhận sticker tiếp nhé!". Với 100 sticker, đầy sổ mất ít nhất khoảng 34 ngày.
- **Trò nào có rương** *(mình tự chọn)*: mọi trò có điểm kết thúc rõ ràng.
  - Mọi mục dùng `quiz()`: một lượt = 1 rương.
  - Lật thẻ, Phân loại, Ghép hình (puzzle): mỗi bàn xong = 1 lượt.
  - Đồng hồ & tiền (các trò riêng), Kỹ năng sống (xếp các bước): mỗi lượt 6 câu hoặc 6 bài.
  - Tập tô: tô xong 3 chữ = 1 lượt.
  - Câu hỏi cuối truyện: trả lời xong = 1 lượt.
  - Vẽ tự do, tô màu, tô theo số, nối điểm, âm nhạc **không có rương**. Các trò này vẫn cộng sao như hiện nay nhưng không ra sticker.
- **Rương dùng chung cho mọi trò của mỗi bé** *(mình tự chọn)*: chơi bất kỳ trò nào có rương cũng làm đầy cùng một thanh.
- **Khi đã đủ 3 sticker trong ngày** *(mình tự chọn)*: thanh vẫn đầy tiếp nhưng dừng ở mức "đầy", không tích quá 1 sticker. Hôm sau, lượt đầu tiên mở ra sticker ngay. Như vậy mỗi ngày nhiều nhất là 3 sticker, cộng 1 sticker "để dành" từ hôm trước, nên đầy sổ 100 sticker mất ít nhất khoảng 25–34 ngày.
- **Giữ sticker cũ**: số sticker bé đã có (`stickerSeen`) là điểm xuất phát. Cách tính theo số sao (`stickerCount` theo sao) không còn dùng để phát sticker mới.
- Sổ sticker: dòng gợi ý đổi từ "Thêm N ⭐" thành "Còn N lượt nữa là có sticker mới".

### 5.5 Làm dày nội dung (Mầm non → Lớp 5)
- Mỗi chủ đề có **ít nhất 8 câu khác nhau** (dạng sinh tự động hoặc soạn sẵn). Hiện nhiều chủ đề chỉ có 2–5 câu, ví dụ Khoa học lớp 1 "An toàn giao thông", lớp 2 "Thực vật" và "Thời gian".
- Mỗi môn ở mỗi lớp có ít nhất **2 kiểu câu mới** từ bảng 5.2, chọn kiểu hợp với chủ đề.
- Nội dung bám chương trình phổ thông 2018 của Việt Nam (như hiện tại).

### 5.6 Thứ tự làm (chưa biết bé học lớp mấy, nên đây là đề xuất của mình)
1. **Nền tảng**: khung lượt chơi, rương & sticker, lớp tò mò, kiểu "Chọn" làm động. Áp dụng ngay cho mọi mục đang dùng `quiz()`. Chỉ riêng phần này đã bỏ được bảng bật lên và đổi cảm giác chơi.
2. **Các kiểu câu mới** trong `js/formats.js`, gắn vào từng mục theo thứ tự: Toán 1–5 → Tiếng Việt 1–5 → Đếm số, Chữ cái (mầm non) → Tiếng Anh mn–5 → Khoa học mn–5 → Kỹ năng sống, Đồng hồ & tiền.
3. **Làm dày nội dung** cho các chủ đề còn mỏng, đi theo đúng thứ tự trên.
4. **Tạo giọng đọc** cho các câu mới (một lần, ở cuối).

Xong mỗi bước là có thể đẩy lên cho bé dùng thử, nếu bố mẹ đồng ý.

### 5.7 Kiểm thử (thêm vào `tests/integration.mjs`)
- Một lượt kết thúc sau đúng N câu, và rương chỉ xuất hiện ở màn kết thúc.
- Trong lúc chơi không có `.pop` / `.newstk` nào bật lên.
- Rương ra sticker sau 3 lượt. Đã đạt 3 sticker trong ngày thì không ra thêm.
- Sticker cũ còn nguyên sau khi cập nhật.
- Mỗi kiểu câu mới: làm đúng thì cộng sao, làm sai thì nghe tiếng "sai", và không tràn ngang ở cả 4 khổ màn hình.
- Chống lặp: các test mô phỏng như đã chạy (0% lặp trong 3 câu gần nhau).

## 6. Để người làm tự quyết
- Hình vẽ cụ thể của rương, con đường và cảnh động (dùng emoji / hình SVG có sẵn trong `js/pics*.js`).
- Chọn kiểu câu cụ thể cho từng chủ đề, miễn đáp ứng 5.2 và 5.5.
- Cách lưu tiến độ rương và đếm số sticker trong ngày (theo từng bé, giống `stats`).
- Có thêm sự kiện đếm "lượt hoàn thành" vào GoatCounter hay không (ẩn danh, giống các sự kiện hiện có).
