# Bé Học Vui — tổng hợp tính năng (cập nhật 2026-12-10, bản 40)

Tài liệu để chủ dự án nắm từng tính năng: **hiện có gì**, **đang ở mức nào**, và **hướng làm sâu** để bé học nhiều hơn.
Số liệu được đếm từ chính dữ liệu trong app. Phần đánh dấu *(bước 2)* có trên nhánh `feat/kieu-cau`, chưa phát hành.

---

## A. Các hệ thống dùng chung (ảnh hưởng mọi trò)

| Hệ thống | Hiện có | Hướng làm sâu |
|---|---|---|
| **▶️ Học tiếp** (bản 58) | Nút to trên cùng màn chính: app tự chọn bài vừa sức, bé khỏi phải chọn. Thứ tự: học liền 2 bài thì xen 1 trò nghỉ; môn có câu tới hạn ôn; chủ đề bé hay sai 14 ngày qua (sai ≥ 3 và ≥ đúng); rồi môn lâu chưa học nhất, mở chủ đề đầu tiên chưa vững (vững = ≥ 6 câu, đúng ≥ 80% trong 30 ngày). Rương cuối lượt có "▶️ Bài tiếp theo". Trang bố mẹ có mục 🧭 Lộ trình học. | Bản đồ lộ trình vẽ thành đường đi; sách chữ sáng theo giọng đọc; bài cảm xúc. |
| **Màn hình chính 5 cửa** (bản 57) | Màn chính chỉ có 🎯 Nhiệm vụ hôm nay và 5 cửa lớn: 🔤 Chữ và số, 🌍 Khám phá, 🎨 Vẽ và truyện, 🧩 Trò chơi, 🎪 Đóng vai. Bấm cửa mở trang nhóm tối đa 6 ô to, trò vừa chơi xếp đầu; 🏠 trong trò về lại trang nhóm. Cửa hết trò thì ẩn, cửa 1 trò mở thẳng. Bố mẹ sắp xếp cửa và trò (kéo ☰ hoặc ⬆️⬇️, chuyển trò sang cửa khác), lưu riêng từng bé. | Cửa "Bé hay chơi" tự lập theo tuần. |
| **Lượt chơi** | Mỗi lượt ngắn: mầm non 5 câu, lớp 1–2 6 câu, lớp 3+ 8 câu. Có con đường 🐻 → 🎁 cho thấy còn mấy câu. | Lượt "thử thách" cuối tuần dài hơn, thưởng gấp đôi. |
| **Rương & sticker** | Hết lượt thì mở rương. 3 lượt = 1 sticker, tối đa 3 sticker/ngày (+1 từ rương vàng). *(bản 40)* Sticker chia **10 bộ sưu tập** (Bạn nhỏ trong nhà, Khu vườn, Đại dương, Rừng xanh, Bầu trời, Tiệm bánh, Trái cây, Xe cộ, Lễ hội, Lâu đài); sticker mới ưu tiên bộ đang dở; đủ bộ có huy hiệu và mở thêm nền trang dán; ô chưa có in bóng mờ. | Sticker hiếm, động. |
| **Câu bí ẩn ⭐** | Mỗi lượt có 1 câu bí ẩn, đúng ngay lần đầu được thêm 1 sao. | Câu bí ẩn mở "hộp bất ngờ" (con vật nhảy ra, hiệu ứng). |
| **Chống lặp & ôn lại** | Không lặp câu sát nhau, không lặp chủ đề liên tiếp. Câu sai được hỏi lại sau 2 câu. *(bản 40)* Môn theo lớp: câu sai được lưu vào sổ ôn, hỏi lại ở đầu lượt sau **1 → 3 → 7 ngày**, ôn đúng hết thì coi như thuộc. | Ôn cho Đếm số, Chữ cái. |
| **Độ khó tự điều chỉnh** | Đúng liên tiếp thì khó dần; sai 2 lần thì dễ lại. | Hiện cho bố mẹ thấy bé đang ở mức nào trong từng chủ đề. |
| **Gợi ý khi lưỡng lự** | Đọc xong câu mà 8 giây bé không chạm thì linh vật nhắc và khung đáp án nháy (tối đa 2 lần). | Gợi ý bậc 2: làm mờ 1 đáp án sai. |
| **Chạm để qua nhanh** | Trả lời đúng rồi, chạm màn hình là sang câu tiếp ngay. | — |
| **Kiểu câu mới** *(bước 2)* | Trộn trong lượt: kéo vào ô trống / vào giỏ, ghép cặp, xếp thứ tự, tìm trong cảnh động, phân nhóm. Mỗi lượt có ít nhất 2 kiểu, không có 3 câu liền cùng kiểu. *(bản 40)* Thêm **ghép vần** (âm đầu + vần + dấu, Tiếng Việt lớp 1), **que tính** (bó chục + que lẻ, lớp 2 cộng có nhớ tự bó), **thí nghiệm ảo** (nổi/chìm, pha màu, nam châm — đoán trước rồi xem). | Vẽ nối, nghe – chọn, đố hình bóng, mini-game tính giờ. |
| **Giọng đọc** | Giọng thu sẵn HoaiMy (nữ) / NamMinh (nam). Thiếu file thì đọc bằng giọng máy. Bố mẹ thu giọng và chụp ảnh thật cho từng mục. *(bản 40)* **Giọng ghép mảnh:** câu có số không có file thì ghép "khung câu + số" (152 mảnh phủ khoảng 5.600 câu) — mảnh đã gộp vào `tools/sentences.json`, chạy `make_voice.py tools/sentences.json` như thường là có giọng. | Ghép cả tên con vật / đồ vật. |
| **Một trò một giọng** (bản 53) | Giọng chốt khi mở trò: Đếm số, Chữ cái, Tập tô đọc trọn bằng HoaiMy/NamMinh (lõi đã thu đủ câu, cả cách gọi "con"); trò khác đọc giọng máy từ đầu đến cuối. File chậm thì chuyển hẳn sang giọng máy, không đổi qua đổi lại. | — |
| **Tự tải giọng** (bản 38) | Mở app thì tải ngầm file giọng còn thiếu; file chậm quá 1,2 giây thì đọc giọng máy ngay. | — |
| **Nhiều bé** | Mỗi bé có hồ sơ riêng: sao, sticker, rương, tiến độ, lớp, cách gọi ("con", tên bé). | Ảnh đại diện riêng; bảng thành tích so với chính mình tuần trước. |
| **Nhiệm vụ hôm nay** *(bản 40)* | 3 việc mỗi ngày (mỗi khu 1 trò), xong khi hết 1 lượt (trò không có lượt: chơi đủ 1 phút). Xong cả 3: chuỗi ngày 🔥 tăng (mỗi tuần được lỡ 1 ngày ❄️) và mở **rương vàng** (thêm 1 sticker, tối đa 4/ngày). Mỗi bé riêng. | Thưởng mốc chuỗi 7 / 30 ngày. |
| **Linh vật** | Gấu 🐻 nhắc, chỉ tay, phản ứng khi đúng/sai. | Linh vật lớn lên / đổi trang phục theo số ngày học. |
| **Ngôn ngữ, giao diện** | Song ngữ Việt/Anh; chạy offline (PWA) trên iPad Safari; chủ đề sáng/tối. | — |
| **Âm thanh trên iPhone/iPad** *(bản 40)* | Tiếng đúng/sai/thắng được "mồi" từ cú chạm đầu nên không bị chặn lúc tự chuyển câu; nhạc nền là đoạn nhạc lặp phát bằng thẻ `<audio>` (không bị giọng đọc ngắt), to hơn. Nhạc nền mặc định tắt (nút 🔇/🎵). | — |

---

## B. Nhóm "Học"

### 1. ➗ Toán theo lớp (lớp 1 → 12)
- **Nội dung:** bám chương trình GDPT 2018, mỗi lớp 4–6 dạng bài:
  - Lớp 1: cộng/trừ trong 10, cộng không nhớ trong 100, so sánh số.
  - Lớp 2: cộng/trừ có nhớ trong 100, bảng nhân 2, bảng chia 5, toán lời văn.
  - Lớp 3 *(bản 53, đủ mạch chương trình, câu nào cũng đọc to)*: số đến 100 000 (đọc, viết, cấu tạo, so sánh, làm tròn), số La Mã, cộng trừ trong 100 000, bảng nhân/chia 2–9, nhân/chia với số có 1 chữ số, chia có dư, gấp lên/giảm đi, gấp mấy lần, một phần mấy, biểu thức, tìm thừa số – số bị chia – số chia, bài toán hai bước, trung điểm – góc vuông, hình tròn, hình – khối, chu vi, diện tích cm², mm – g – ml, nhiệt độ, đồng hồ đến phút, tháng – năm, tiền Việt Nam, bảng số liệu, khả năng xảy ra.
  - Lớp 4: nhân 2 chữ số, chia 1 chữ số, phân số cùng mẫu, trung bình cộng.
  - Lớp 5: số thập phân, tỉ số phần trăm, diện tích tam giác/hình thang.
  - Lớp 6–12: số nguyên, luỹ thừa, phương trình, Pythagore, lượng giác, đạo hàm, tích phân, xác suất…
- **Kiểu câu mới** *(bước 2)*, lớp 1–5:
  - kéo số vào ô trống (`3 + ☐ = 5`);
  - ghép phép tính với kết quả;
  - xếp số / phân số / số thập phân từ bé đến lớn;
  - chạm bóng có số lớn hơn N;
  - phân nhóm chẵn/lẻ, chia hết cho 3.
- **Hướng làm sâu:**
  - Toán trực quan cho lớp 1–2: que tính, khối chục – đơn vị kéo thả.
  - Toán lời văn có hình minh hoạ.
  - Đồng hồ đếm ngược "tính nhẩm nhanh" cho bé lớn.
  - Bảng cửu chương dạng bài hát.

### 2. 📖 Tiếng Việt (lớp 1 → 12)
- **Nội dung:**
  - Lớp 1: chính tả c/k, g/gh, ng/ngh, dấu thanh, đếm tiếng, tập đọc.
  - Lớp 2: đọc hiểu, chính tả âm đầu và vần, viết hoa, từ cùng nghĩa, chủ điểm, dấu câu, kiểu câu.
  - Lớp 3 *(bản 53)*: đọc hiểu theo chủ điểm, chính tả âm đầu – vần khó (ăc/ăt, oc/ooc, oen/en, ay/ây, iêu/ươu, uôi/ui) – hỏi/ngã, viết hoa tên riêng, từ có nghĩa giống nhau / trái ngược, so sánh (so sánh với gì, từ so sánh), câu kể – hỏi – cảm – khiến, dấu hai chấm – gạch ngang – ngoặc kép, chủ điểm, từ địa phương.
  - Lớp 4–5: từ loại, thành ngữ – tục ngữ, nhân hoá, chủ ngữ – vị ngữ, đồng nghĩa, quan hệ từ, câu ghép.
  - Lớp 6–12: tác giả – tác phẩm, tu từ, Hán Việt, thể thơ…
- **Kiểu câu mới** *(bước 2)*:
  - kéo c/k vào ô trống của từ có hình;
  - nối hình với từ;
  - phân nhóm theo thanh, từ loại, láy/ghép;
  - xếp tiếng thành câu;
  - nối từ trái nghĩa / đồng nghĩa, nối tục ngữ với ý nghĩa.
- **Hướng làm sâu:**
  - Ghép vần (b + a = ba) có giọng đọc từng âm cho lớp 1.
  - Bé đọc to, app ghi âm cho bố mẹ nghe lại.
  - Truyện ngắn theo lớp kèm câu hỏi đọc hiểu.

### 3. 🌍 Tiếng Anh (mầm non → lớp 12)
- **Nội dung:**
  - Mầm non – lớp 2: nghe và chọn hình, màu, số, con vật, trái cây, cơ thể, thời tiết, đồ dùng học tập.
  - Lớp 3–5: a/an, số nhiều, động từ "to be", thứ, tháng, giờ, giới từ, hiện tại đơn/tiếp diễn, quá khứ đơn, so sánh.
  - Lớp 6–12: hoàn thành, bị động, câu điều kiện, mệnh đề quan hệ, word form…
  - Đọc bằng giọng tiếng Anh.
- **Kiểu câu mới** *(bước 2)*:
  - nghe một từ rồi chạm con vật đang chạy;
  - phân nhóm con vật / trái cây;
  - nối hình với từ;
  - ghép chữ cái thành từ;
  - phân nhóm a/an, much/many, động từ có quy tắc / bất quy tắc;
  - xếp thứ, tháng, câu.
  - Chạm thẻ thì nghe đọc tiếng Anh.
- **Hướng làm sâu:**
  - Bài hát / phonics (A is for apple) có hoạt hình.
  - Hội thoại ngắn nhập vai (chào hỏi, mua hàng).
  - Bé nói từ tiếng Anh, app nhận giọng (nếu Safari hỗ trợ).

### 4. 🔬 Khoa học (mầm non → lớp 12)
- **Nội dung:**
  - Mầm non: con vật quanh em, giác quan, thời tiết, thói quen tốt.
  - Lớp 1–5: động vật, thực vật, cơ thể, an toàn giao thông, Trái Đất – bầu trời, dinh dưỡng, nước, không khí, điện, năng lượng, sinh sản.
  - Lớp 6–12: vật lý, hoá, sinh.
- **Kiểu câu mới** *(bước 2)*:
  - phân nhóm dưới nước / trên cạn, ăn cỏ / ăn thịt, đẻ trứng / đẻ con, nhóm chất, vật dẫn điện;
  - tìm con vật biết bay;
  - nối giác quan, nối cơ quan với chức năng;
  - xếp cây lớn lên, một ngày, chuyển thể của nước, vòng đời bướm.
- **Hướng làm sâu:**
  - Thí nghiệm ảo (pha màu, nổi – chìm, nam châm).
  - Vòng đời có hoạt hình.
  - "Hôm nay thời tiết thế nào?" liên kết với thời tiết thật.

### 5. 🧼 Kỹ năng sống
- **Nội dung:** 4 phần, mỗi lượt 6 câu:
  - Thứ tự (đánh răng, rửa tay…);
  - Cảm xúc;
  - Nên hay không nên;
  - An toàn.
- **Hướng làm sâu:**
  - Truyện tình huống có lựa chọn (bé chọn cách xử lý, xem kết quả).
  - Lịch thói quen hằng ngày, bố mẹ đánh dấu, bé được sao.

### 6. 🕐 Đồng hồ & tiền
- **Nội dung:** 4 phần:
  - Xem giờ;
  - Chỉnh kim đồng hồ;
  - Nhận biết tiền Việt Nam;
  - Đi chợ (trả đúng tiền).
- **Hướng làm sâu:**
  - Cửa hàng nhập vai có giỏ hàng, thối tiền.
  - Đồng hồ gắn với lịch sinh hoạt của bé ("7 giờ: đi học").

### 7. 🔢 Đếm số (mầm non)
- **Nội dung:** đếm đồ vật (chạm từng cái để đếm, có số hiện lên), tới 5 rồi tới 10.
- **Kiểu câu mới** *(bước 2)*: bỏ đủ N quả vào giỏ; tìm tất cả một loại đồ vật đang bơi/bay.
- **Hướng làm sâu:** đếm theo nhạc; so sánh nhiều – ít bằng cân thăng bằng; số 11–20.

### 8. 🔤 Chữ cái
- **Nội dung:** 29 chữ cái tiếng Việt (bảng chữ tiếng Anh khi chọn tiếng Anh). Có 2 phần:
  - Học chữ: thẻ chữ kèm hình và từ;
  - Tìm chữ: nghe rồi chọn.
- **Kiểu câu mới** *(bước 2)*: nối chữ hoa với chữ thường; chạm tất cả bóng có chữ X.
- **Hướng làm sâu:** bài hát bảng chữ cái; chữ cái "sống" (chữ B thành con bò…); ghép vần.

### 9. 🦁 Nhận biết
- **Nội dung:** 6 nhóm:
  - con vật (32);
  - trái cây (15);
  - rau củ (15);
  - đồ ăn (24);
  - đồ vật (27);
  - xe cộ (16).
  - Có tiếng kêu con vật, ảnh và giọng bố mẹ thu.
- **Hướng làm sâu:**
  - Thêm nhóm nghề nghiệp, đồ trong nhà, nhạc cụ.
  - "Con gì kêu thế?" nghe tiếng rồi đoán.
  - Ảnh thật thay cho emoji.

### 10. ✍️ Tập tô
- **Nội dung:** tô số và tô chữ theo nét, 3 chữ = 1 lượt.
- **Hướng làm sâu:** chấm điểm độ khéo (sao 1–3); tô từ ngắn; tô theo thứ tự nét có mũi tên động.

---

## C. Nhóm "Sáng tạo"

| Trò | Hiện có | Hướng làm sâu |
|---|---|---|
| 🎨 **Phòng vẽ** | 308 tranh tô màu, 18 chủ đề (công chúa, khủng long, dưới biển, xe cộ, Tết, Trung thu, Giáng sinh…), trang trắng vẽ tự do, lưu tranh. | Bút lấp lánh, sticker dán vào tranh, "triển lãm" tranh của bé. |
| 🖍️ **Tô theo số** | Tô từng vùng theo số, có giọng hướng dẫn. | Tranh nhiều cấp; tô xong thì tranh chuyển động. |
| 🔗 **Nối điểm** | 12 hình, nối theo số từ 1. | Nối theo chữ cái, theo số đếm 2-4-6; thêm hình. |
| 🎹 **Âm nhạc** | 4 phần: nghe nhạc (11 nhóm: dân ca, thiếu nhi, ru ngủ, cổ điển, lễ hội…), đàn piano, trống, phím tiếng kêu con vật. | Đàn theo bài (phím sáng dẫn đường), thu âm bé hát, hẹn giờ tắt nhạc. |
| 🧚 **Truyện cổ tích** | 36 truyện (Việt Nam, thế giới, công chúa), đọc từng trang; hết truyện có câu hỏi và rương. | Bé chọn hướng đi của truyện; truyện có hoạt hình; "truyện của bé" có tên bé. |
| 🌙 **Giờ đi ngủ** | Truyện chế độ êm, không nhạc nền. | Nhạc ru, đèn ngủ, hẹn giờ tắt màn hình. |

---

## D. Nhóm "Trò chơi"

| Trò | Hiện có | Hướng làm sâu |
|---|---|---|
| ✅ **Rà chấm đáp án** (bản 64) | Kiểm tra tự động quét mọi câu Toán, Tiếng Việt, Tiếng Anh, Khoa học: không lựa chọn sai nào được trùng chữ (sau khi chuẩn hoá dấu) hay bằng giá trị với đáp án (vd. 8/8 và 1). |  |
| ⭐ **Rương có thông tin + vùng chạm** (bản 65) | Màn rương nói rõ "Bé đúng ngay 4 trên 5 câu!". Mọi nút trong trò cao tối thiểu 56px trên iPad, 44px trên điện thoại (có kiểm tra tự động). |  |
| 👪 **Trang bố mẹ: hỏi con + tỉ lệ đúng lần đầu** (bản 73) | Mỗi ngày một câu gợi ý để bố mẹ hỏi con, lấy từ bài bé vừa học. Mỗi môn có bảng "Xem từng chủ đề": tỉ lệ đúng ngay lần đầu, số câu, và mức (chưa làm, đang học, cần luyện lại, đã vững). |  |
| 🧭 **Học tiếp tự điều chỉnh** (bản 72) | Nút Học tiếp chọn bài theo tỉ lệ đúng ngay lần đầu của từng chủ đề (30 ngày): 4 câu đầu đúng cả hoặc đúng từ 90% thì đi tiếp; đúng 75–90% luyện đủ 12 câu; dưới 75% hôm sau luyện lại và gấu nói rõ. Các ngưỡng là tham số chỉnh được trong js/path.js. |  |
| 🚂 **Tàu vần** (bản 71) | Trò luyện vần lớp 1–2 ở cửa Chữ và số: đầu tàu mang một vần, bé chạm thẻ hình có tiếng đúng vần để xếp lên toa. Nhầm thì gấu đọc tiếng đó và vần của nó, không trừ; nhầm 2 lần có bàn tay chỉ. Mỗi lượt 4 chuyến tàu, dùng chung bảng 55 vần của bài Tiếng Việt lớp 1. |  |
| 👸 **Trang điểm công chúa** (bản 70) | Trò ở cửa Đóng vai, dùng nét vẽ chân dung của Phòng vẽ và tô sẵn màu theo lựa chọn của bé: 4 kiểu tóc và màu tóc, vương miện, hoa cài, màu váy, nơ hay đá, son, má hồng, màu mắt, màu da, vòng cổ, hoa tai, phông nền. Có nút 🎲 đổi ngẫu nhiên. Chơi tự do, không sao, không rương; tự lưu, mở lại là làm tiếp. |  |
| ⛸️ **Trượt về đích** (bản 69) | Trò suy luận ở cửa Trò chơi cho lớp 2 trở lên: bạn chim cánh cụt trượt thẳng tới khi chạm tường, bé đưa bạn dừng đúng ô có cá. Vuốt hoặc bấm mũi tên. Mỗi lượt 4 màn khó dần, sân 5×5 (lớp 2–3), 6×6 (lớp 4–5), 7×7 (lớp 6+). Mỗi màn 1–3 sao nhỏ theo số bước, không đồng hồ; 💡 gợi ý chỉ hướng, không mất gì. Màn được sinh và giải ở luồng riêng (Worker) nên không đứng hình, không bao giờ có chỗ kẹt; không có Worker thì dùng 12 màn dựng sẵn. |  |
| 🧩 **Ghép hình có từ ẩn** (bản 68) | Ghép xong, bé chạm vào từng hình trong tranh (vật chính + 2 vật phụ) để nghe tên tiếng Việt và tiếng Anh; bàn tay chỉ hình đầu tiên. Nghe đủ hoặc bấm "Tiếp" mới ra rương, rương ghi số từ bé đã nghe. Từ đã nghe được ghi vào thống kê cho bố mẹ. |  |
| 👸 **Tranh chân dung công chúa** (bản 67) | 5 tranh tô màu nét mảnh, nhiều chi tiết: mắt có tròng và mi, môi, tóc từng lọn (buông, búi, tết, xoăn), vương miện đính đá, vòng cổ, váy bèo tay phồng. Đứng đầu mục Công chúa của Phòng vẽ. Có kiểm tra tự động mọi vùng khép kín để đổ màu không loang. |  |
| 👆 **Thang gợi ý + bàn tay chỉ** (bản 63) | Mọi câu chọn đáp án: sai lần 1 ô vừa chọn mờ đi, lần 2 gấu đọc lại câu hỏi, hết lựa chọn sai thì ô đúng sáng lên có bàn tay chỉ và chờ bé tự chạm. Nghe và đưa cũng 3 nấc (đọc tên món, làm mờ bớt món sai, bàn tay làm mẫu đường kéo). Bàn tay làm mẫu khi mở Nghe và đưa, Chạm nhanh, Đầu bếp nhí và khi bé lưỡng lự. |  |
| 🎈 **Chạm nhanh** (bản 61) | Bóng bay mang hình bay lên; nghe "Chạm vào con mèo!" rồi chạm đúng bóng. Lớp 1+ ván 45 giây; mầm non (bản 62) không đồng hồ, bay chậm, đủ 8 lần đúng là xong. Nhầm không bị trừ (gấu đọc tên hình vừa chạm), 4 giây chưa trúng thì hiện hình gợi ý. Hết ván 1–3 sao, nhớ kỷ lục từng bé, rồi mở rương. |  |
| 👨‍🍳 **Đầu bếp nhí** (bản 61) | Trái cây, rau củ, món ăn được tung lên; nghe "Cắt quả táo!" rồi vuốt ngang qua đúng món, món tách đôi. Cùng luật giờ và sao như Chạm nhanh. |  |
| 🃏 **Lật thẻ** | *(bước 2)* Bé chọn 2, 3, 4, 6 hoặc 8 cặp, giữ đúng số đã chọn; lưới tự vừa màn hình. Mỗi bàn = 1 lượt. | Thẻ chữ – hình, thẻ tiếng Anh – hình; chế độ 2 người chơi. |
| 🧺 **Phân loại** | Kéo đồ vật vào đúng giỏ. Mỗi bàn = 1 lượt. | Phân loại theo màu, theo kích cỡ, theo chất liệu. |
| 🧩 **Ghép hình** | Ghép tranh từ mảnh. Tự tăng: 4 mảnh (2×2), sau 3 bàn lên 6 mảnh, sau 7 bàn lên 9 mảnh. Mỗi lần mở trò lại bắt đầu từ 4 mảnh. | Bé chọn số mảnh (giống Lật thẻ); ghép ảnh thật của gia đình. |
| 🔷 **Màu & hình** | Học màu, học hình khối, đố bé. | Ghép hình khối thành con vật / ngôi nhà. |
| ⚖️ **To nhỏ, nhiều ít** | So sánh kích cỡ và số lượng. | Cân thăng bằng, xếp theo chiều cao. |

---

## D2. Cửa "🎪 Đóng vai" (bản 54, trước gọi là Mini game)

Chơi tự do: **không tính lượt, không rương, không sao, không vào Nhiệm vụ hôm nay**. Mở trò là màn chọn cảnh (có 🎲 "Chọn giúp bé"); cảnh đang làm dở được lưu, vào lại có **▶️ Làm tiếp** hoặc **🔄 Làm mới**. Mỗi bé lưu riêng.

| Trò | Hiện có | Hướng làm sâu |
|---|---|---|
| 👗 Mặc đồ theo dịp (bản 66) | Bạn mẫu nói cả câu ("Trời mưa rồi, lấy giúp tớ cái ô!"), bé kéo đúng món lên người bạn, món nằm đúng chỗ. 7 dịp: đi học, đi biển, sinh nhật, trời mưa, mùa đông, thể thao, lễ bế giảng. Sai thì dẫn 3 nấc; lưu dở. Cùng bản: cảnh 🏥 Phòng khám trong Nghe và đưa (câu nhờ có tình huống), cảnh 🚗 Lắp ô tô trong Gắn đúng chỗ. | Người mẫu vẽ đẹp hơn; thêm dịp Tết, Trung thu. |
| 🛍️ Nghe và đưa (bản 60) | Bạn thú nói "Cho tớ quả táo nào!", bé kéo đúng món trên kệ vào giỏ. 8 cảnh theo chủ đề dùng chung: đi chợ, bữa trưa, soạn cặp, vườn thú, bãi đỗ xe, tủ quần áo, dọn đồ chơi, đồ trong nhà. Nút chọn 🇻🇳 / 🇬🇧 / cả hai, nhớ riêng từng bé. Kéo sai thì nghe tên món vừa kéo, sai 2 lần món đúng sáng lên. Lớp 1+ có 6 món và câu hỏi theo tiếng kêu. Mỗi cảnh 6 lần đưa, lưu dở để làm tiếp. | Gắn chế độ nghe-và-đưa vào Bếp của bé, Bé thiết kế; thêm chủ đề nghề nghiệp. |
| 🧸 **Gắn đúng chỗ** | 17 cảnh: khuôn mặt, người tuyết, mặc đồ trời nắng / mưa / lạnh, dọn mâm cơm, dọn phòng, con vật về nhà, xe đi đâu, cây thông, bánh sinh nhật, bể cá, khu vườn, trên trời – dưới đất, soạn cặp, đi biển, bầu trời đêm. Mầm non có bóng mờ gợi ý; lớp 1+ thêm đồ gây nhiễu, cảnh cần suy luận không hiện bóng mờ. | Cảnh theo mùa / lễ hội. |
| 🍳 **Bếp của bé** | 15 món (bánh kem, sa-lát, nước cam, pizza, mì, cơm rang, sinh tố, bánh mì kẹp, bánh quy, canh bí, ly kem, trứng ốp la, chè, ngô luộc, sữa chua). Bước: cho nguyên liệu (đếm), đổ, vuốt để cắt, xoay tay để khuấy, nướng / nấu / xay, mời bạn thú ăn. Đồ nghịch (chiếc tất…) cho vào thì bạn cười. | Món theo vùng miền; bé tự chọn nguyên liệu. |
| 🪥 **Bé sạch sẽ** | 9 cảnh: đánh răng, rửa tay, tắm cún, rửa xe, rửa bát, lau kính, bé tắm, chải giày, lau bàn. Chà bẩn → nổi bọt → xả nước → lau khô. | Hẹn giờ đánh răng 2 phút có nhạc. |
| 💃 **Sàn nhảy** | 3 kiểu: bắt chước chuỗi động tác (dài dần), theo nhạc (bấm đúng nhịp, bỏ lỡ không bị trừ), nhảy tự do. Nhạc lấy từ thư viện bài hát của app; 16 bạn nhảy (chạm để đổi). | Bé tự ghép bài nhảy rồi xem lại. |
| 🎨 **Bé thiết kế** | 7 chủ đề: phòng ngủ, phòng khách, nhà bếp, ngôi nhà, khu vườn, đáy biển, thời trang. Kéo / chạm đồ để đặt, kéo ra ngoài để bỏ, to – nhỏ, lật, đưa lên trên, hoàn tác; đổi màu tường, sàn, trời, nhà (bảng màu dịu). Thời trang: người mẫu, 8 nhóm đồ, đổi màu từng món, phông nền. Tự lưu mỗi thao tác; "Tác phẩm của bé" để mở lại hoặc xoá (tối đa 30). | Chụp ảnh tác phẩm để bố mẹ lưu; thêm chủ đề lớp học, lâu đài. |

---

## E. Trang bố mẹ

- 📊 Báo cáo tuần của từng bé; 🧠 bé đã học được gì (theo chủ đề).
- ⏱️ Giới hạn giờ chơi mỗi ngày.
- 🎮 Chọn trò hiện cho bé, sắp xếp 5 cửa của màn hình chính (bản 57).
- 🗣️ Giọng đọc: chọn giọng, tốc độ, cao độ, tải offline, tiến độ tải.
- 📷 Thu giọng và chụp ảnh thật của bố mẹ cho từng mục.
- 💾 Sao lưu và chuyển máy.
- 💬 Góp ý / báo lỗi (Google Form, GitHub).
- 🧹 Làm lại từ đầu.
- **Thống kê ẩn danh** (GoatCounter): mở app, mở trò, phiên bản, loại máy, lỗi. Đã sửa ở bản 38.
- 🎯 **Điểm yếu (14 ngày qua)** *(bản 40)*: 5 chủ đề bé sai nhiều nhất, số lần sai/đúng, nút **"Luyện chủ đề này"** mở đúng môn, đúng lớp, chỉ hỏi chủ đề đó.
- **Hướng làm sâu:**
  - Bố mẹ đặt mục tiêu tuần.

---

## F. Gợi ý thứ tự làm sâu (để bé học nhiều hơn)

*5 hướng dưới đây đã làm ở bản 40.*

1. **Nhiệm vụ hôm nay + chuỗi ngày học:** ngày nào cũng có lý do quay lại (3 việc nhỏ, giữ "lửa" chuỗi ngày).
2. **Bộ sưu tập sticker theo bộ, có trang thưởng:** mục tiêu dài hạn rõ ràng, thay cho việc chỉ có thêm sticker lẻ.
3. **Ôn cách quãng theo chủ đề bé hay sai:** học hiệu quả hơn, và bố mẹ thấy được tiến bộ.
4. **Nội dung có hoạt hình / tương tác sâu cho mầm non – lớp 2:** ghép vần, que tính, thí nghiệm ảo.
5. **Giọng ghép mảnh** (bước 4): thêm nội dung mà không cần thu thêm hàng nghìn câu.
