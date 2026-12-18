# Kế hoạch: Giữ chân lành mạnh, ưu tiên nội dung MN–lớp 5, giọng đọc và nhạc (GC1–GC5)

Báo cáo nghiên cứu: `reports/Giữ chân bé nội dung giọng đọc.md` (25 khuyến nghị, nhãn [BC] = có bằng chứng, [SL] = suy luận).
Chủ dự án chọn nghiên cứu ba hướng: (2) vì sao bé thích video; (4) thứ tự nội dung, làm sâu tới lớp 5; (5) giọng đọc và nhạc, kèm yêu cầu đọc chậm và đọc lại.
**Đổi ưu tiên chung:** làm sâu mầm non → lớp 5 trước. Các kế hoạch lớp 6–12 tạm lùi sau.

## Thứ tự
Bản "đọc chậm khi học" (đã gửi, làm trước) → NB2 → **GC1** → **GC2** → GD2 → EW6 → **GC3** → **GC4** → **GC5** → NB3/NB4 → các kế hoạch nội dung cũ (MN1–4, L2–L5, F/G…N/O) theo thứ tự của GC4/GC5.

## GC1 – Rạp phim và bạn đồng hành không thao túng (khuyến nghị 1–10)
- Kiểm và bỏ mọi chỗ tự phát tập tiếp. Màn kết tĩnh có 3 nút cùng cỡ, không nhấp nháy: "🔁 Xem lại", "Tập sau" (dạng poster, bé phải tự chạm), "🏠 Về nhà".
- Nghi thức kết cố định:
  - nhân vật vẫy tay, nói câu mời mềm, ví dụ "mai mình xem tiếp nhé, hay bé muốn xem lại?";
  - dòng chữ cuối phim chạy nhanh;
  - không ra lệnh.
- **Danh sách lời cấm** `tools/companion_lint.mjs` và test `companion-lint`. Quét mọi chuỗi thoại (Corner, mascot, EN_SCENES, stories, songs) để bắt:
  - nhân vật buồn, nhớ hay cần bé khi bé rời đi;
  - "đừng đi", "bỏ cuộc", "cô đơn", "chỉ hôm nay", "mau lên", đếm ngược.
- Không nhắc "còn 2 phút". "Suất chiếu tối nay": bé tự xếp 2–3 tập, hết suất thì về màn kết.
- Hàng "🔁 Bé hay xem" ở đầu Rạp phim. Kệ phim mới xếp theo lộ trình học: tập kế tiếp nằm ô đầu, và vị trí cố định trong tuần (theo stable-game-order).
- Tương tác thật nhưng ÍT dừng (chủ dự án 2026-12-18: "hạn chế dừng liên tục"):
  - Mỗi tập tối đa 2 lần hỏi (tập ≤ 4 phút), 3 lần (tập dài hơn). Hai lần hỏi cách nhau ≥ 60 giây. Không hỏi trong 30 giây đầu và 20 giây cuối.
  - Chỉ hỏi ở chỗ ngắt cảnh tự nhiên, không cắt ngang câu thoại.
  - Lúc hỏi, phim không đứng hình: nhân vật quay ra hỏi, cảnh vẫn chuyển động nhẹ. Bé chạm đúng vật thì phim chạy tiếp ngay.
  - Chờ tối đa 5 giây. Bé chưa chạm thì nhân vật tự chỉ vào vật đúng, đọc tên, rồi phim chạy tiếp. Không báo sai. Mỗi lần hỏi làm phim chậm lại tối đa khoảng 7 giây, cả tập ≤ 20 giây.
  - Bé bỏ qua 2 lần hỏi liền nhau thì các lần hỏi còn lại của tập đó tự tắt (bé đang muốn xem).
  - Xem lại tập đã xem: chỉ hỏi 1 lần, chờ 3 giây.
  - Trang bố mẹ có "Phim dừng hỏi bé": Thường (mặc định) / Ít (1 lần mỗi tập) / Không dừng. Ở mức "Không dừng", nhân vật vẫn hỏi rồi tự trả lời sau 1,5 giây, bé vẫn nghe từ. Lưu theo bé.
  - Giờ đi ngủ và Rạp phim chế độ tối: luôn "Không dừng".
  - Luật trong `tools/en_film_check.mjs`: số lần hỏi ≤ 2/3, cách nhau ≥ 60 giây, tránh 30 giây đầu và 20 giây cuối.
  - Test film-ask: đếm số lần dừng; bỏ qua 2 lần thì tắt; mức "Không dừng" không chờ.
- Từ mới mỗi tập:
  - 3–5 từ (3–6 tuổi), 5–8 từ (7–10 tuổi);
  - mỗi từ được nói 5–6 lần, kèm tranh;
  - từ đó quay lại trong 2–3 tập sau;
  - bài mở đầu cố định cho mỗi series.
  - Luật mới trong en_film_check.
- Độ dài tập: 2–4 phút (3–5 tuổi), 4–7 phút (6–8 tuổi). Mỗi cảnh giữ 4–8 giây. Hạn chế cảnh biến hình phi lý.
- Khu bố mẹ: mỗi tập một câu gợi ý trò chuyện (gộp với CM1). Kệ poster các tập đã xem: không đếm, không chuỗi ngày.

## GC2 – Giọng đọc: phần còn lại sau bản đọc chậm (khuyến nghị 11–16)
- Tiếng Việt, chế độ "đọc mẫu chỉ chữ":
  - mỗi tiếng đọc ở tốc độ tự nhiên, chậm nhờ khoảng nghỉ 1,2–1,5 giây giữa các tiếng (30–40 tiếng/phút) cho mầm non và đầu lớp 1;
  - lượt sau đọc theo chuẩn của lớp: lớp 1 ≈ 50, lớp 2 ≈ 65, lớp 3 ≈ 75, lớp 4 ≈ 85, lớp 5 ≈ 95 tiếng/phút;
  - tô sáng từng tiếng; chạm tiếng nào thì đọc riêng tiếng đó, chậm.
- Tiếng Anh đọc theo chữ: lớp 1 khoảng 60–80 từ/phút, lớp 2 90–100, lớp 3 khoảng 110.
- Lần nhắc chậm của tiếng Anh: sau từ khoá đọc thêm nghĩa tiếng Việt.
- Mỗi ngôn ngữ giữ một giọng cố định cho bạn đồng hành. Thử noise_scale 0,667–0,8 (A/B, để đo sau).
- Âm cuối tiếng Anh:
  - nhấn nhẹ âm cuối (cat/cats, book/books);
  - trò nghe cặp tối thiểu (ship/sheep, three/tree);
  - phần nói chỉ "thu rồi nghe lại", không chấm sai.

## GC3 – Âm nhạc Web Audio (khuyến nghị 17–19)
- Bus nhạc ≤ −18 dBFS, đỉnh giọng ≤ −3 dBFS. Khi giọng nói, nhạc giảm 12–15 dB (ducking, attack 80 ms, release 400 ms).
- Tắt nhạc nền mặc định trong bài đọc và phonics. Bố mẹ có nút chỉnh âm lượng nhạc.
- Âm sắc:
  - sóng sine hoặc triangle, lọc thông thấp 2–4 kHz, attack ≥ 20–50 ms;
  - thang ngũ cung, kết cấu thưa;
  - không dùng sóng square hay saw gắt; không có tiếng "chát" bất ngờ.
- Tempo:
  - chant có lời 90–110 BPM;
  - bài vận động 110–130 BPM;
  - bản "học từ mới" 70–80 BPM;
  - từ đích đặt vào phách mạnh;
  - bài hát luôn đi kèm phần dạy tranh – từ.
- Test: đo RMS bus nhạc lúc giọng nói và lúc không nói (chênh ≥ 12 dB); trò đọc không có nhạc nền.

## GC4 – Toán MN–lớp 5 làm sâu (khuyến nghị 20, 23)
- Mầm non:
  - **cờ số thẳng 1–10**: bé đọc to số ô (nghe giọng đọc, có thể ghi âm bé, không chấm), khoảng 15 phút một lượt (kiểm js/numline.js, js/path.js để dùng lại);
  - nhận nhanh số lượng 1–5;
  - ghép chữ số với lượng;
  - gộp/tách ≤ 10.
  - Không tính giờ. Trộn 2–3 dạng bài mỗi lượt. Ôn lại sau 1, 3, 7 ngày.
- Lớp 2–5:
  - bảng nhân chia, ôn giãn cách, không tính giờ;
  - **phân số trên trục số**: nhiều trục chồng lên nhau, mẫu số khác nhau;
  - rồi số thập phân, phần trăm.
- Đối chiếu với kế hoạch Toán đã có (MN, L2–L5) và chèn vào trước các phần khác.

## GC5 – Tiếng Việt và tiếng Anh MN–lớp 5 (khuyến nghị 21, 22, 24, 25)
- Tiếng Việt:
  - Lớp 1 bám thứ tự âm vần của **Kết nối tri thức với cuộc sống** (bộ sách chung từ năm học 2026–2027; cần lấy danh sách âm vần theo bài từ sách giáo viên).
  - Bài đọc chỉ dùng âm vần bé đã học, có ôn tích luỹ.
  - Bộ "nghe – chọn": hỏi/ngã, c/k, g/gh, ng/ngh, tr/ch, s/x, l/n, n/ng, vần có âm đệm.
  - Từ lớp 2: đọc lặp lại một đoạn ngắn tới mức chuẩn của lớp, rồi đọc hiểu. Bé chậm thì luyện giải mã thêm, không bị đẩy lên bài sau.
- Mầm non tiếng Việt chỉ có trò âm, thanh và 29 chữ cái. Ghép vần chỉ là tuỳ chọn cho bé tò mò, không bắt buộc (quy định không dạy trước lớp 1).
- Tiếng Anh:
  - mầm non chỉ nghe – nói;
  - lớp 1–2 bám 70 tiết/năm theo TT 101/2026;
  - lớp 3–5 dùng từ vựng Starters → Movers → Flyers, mục tiêu A1 cuối lớp 5.
- Khoa học: lớp 1–3 lồng vào bài đọc và Toán. Lớp 4–5 làm mô phỏng: ba thể của nước, chìm/nổi, trồng cây theo thời gian, mạch điện.

## Chưa ai đo, cần đo trên bé thật (DO2)
- Tốc độ giọng tối ưu cho trẻ Việt (A/B 1,2 / 1,3).
- noise_scale biểu cảm.
- Tỉ lệ dừng tự nhiên sau màn kết.
- Số lần chạm đúng vật trong phim.
