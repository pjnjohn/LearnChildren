# Kế hoạch: Đo hiệu quả tiếng Anh trên bé thật (DO1 → DO2)

Ngày: 2026-12-18. Báo cáo: `reports/Đo xem app có giúp bé học tiếng Anh.md`.

Liên quan: `EnSeen` (`js/english-world.js:338`), kế hoạch Rạp phim (PHIM0), TA4 (VAD), CM4 (sổ "Con làm được"), Google Form phản hồi sẵn có.

Đọc `QUY-TAC.md` trước khi làm.

## Thứ tự

- DO1 làm ngay sau PHIM2, vì cần có phim mầm non để nhóm A có nội dung.
- DO2 làm sau TA4.

## Quy tắc chung

- **Chỉ bố mẹ mở, tuỳ chọn.**
  - Không nhắc. Bé không thấy đúng sai, điểm hay phần trăm.
- **Âm thanh.**
  - Không có âm báo sai. Không tệp âm thanh: Piper đọc từ.
- **Dữ liệu.**
  - Không gửi gì tự động.
  - "Chép kết quả" chỉ chép số liệu vào bộ nhớ tạm, không có tên hay ghi âm.
- **Quy trình.**
  - Mỗi bản một commit và có test riêng.
  - Push lên main sau khi test qua.
  - Báo cáo tiếng Việt.

## DO1. 🔬 Đo hai nhóm từ

### Chọn từ (`EnProbe.pick()`)

- **Nguồn từ.** Lấy từ chủ đề của cấp hiện tại và cấp kế tiếp. Mỗi từ phải có tranh (emoji ≤ 12 hoặc tranh vẽ bằng code).
- **Loại từ bé đã quen.**
  - Bỏ từ có `EnSeen.n(w) > 0`.
  - Ở tuần 0 còn bỏ thêm mọi từ bé chọn đúng cả hai lần.
- **Nhóm A (6 từ, mầm non 4).** Từ có trong phim, truyện hoặc chant của chủ đề bé sẽ học trong 3 tuần tới, theo thứ tự chủ đề và học kỳ.
- **Nhóm B (6 từ, mầm non 4).**
  - Từ cùng cấp, cùng độ dài âm tiết.
  - Không xuất hiện trong bất kỳ nội dung nào bé có thể gặp trong 3 tuần tới.
  - Kiểm bằng cách quét `EN_TOPICS` và `EN_SCENES` của các chủ đề sẽ mở.
- **Khi đang đo.**
  - Từ nhóm B bị loại khỏi Ôn vui, Gặp từ và các trò tiếng Anh khác cho tới lần đo tuần 3.
  - Thêm cờ `EnProbe.hold(w)`, mọi bộ chọn từ phải tôn trọng cờ này.

### Trò "Chỉ tranh"

- **Cách hỏi.**
  - App đọc từ: "cat". Màn có 4 tranh: từ đích và 3 tranh nhiễu cùng chủ đề hoặc cùng cấp.
  - Mỗi từ hỏi 2 lần, ở 2 vị trí khác nhau, xen kẽ ngẫu nhiên.
  - Tổng 24 lượt (mầm non 16), khoảng 3–4 phút.
- **Phản hồi.**
  - Chạm gì cũng chỉ có tiếng "pop" nhẹ và câu "Cảm ơn con!".
  - Không có màu đúng sai.
- **Thoát giữa chừng.** Bé muốn dừng thì dừng. Lần đo bỏ dở không tính, bố mẹ làm lại sau.
- **"Biết".** Chỉ tính khi bé đúng cả 2 lần.

### Lịch

- **Tuần 0.** Bố mẹ bấm "Bắt đầu đo" → chơi "Chỉ tranh" → app lưu `store.enProbe = {start, A, B, t0}`.
- **Từ ngày 21.** Khu bố mẹ hiện "Đến lúc đo lần 2" (chỉ ở khu bố mẹ) → chơi lại → lưu `t3`.
- **Sau khi đo xong.**
  - Gỡ cờ giữ của nhóm B.
  - Từ nhóm B được ưu tiên vào Ôn vui hoặc Gặp từ.

### Kết quả (khu bố mẹ)

- "Từ học trong app: tuần 0 biết 1/6 → tuần 3 biết 5/6 (thêm 4)."
- "Từ chưa học: tuần 0 biết 0/6 → tuần 3 biết 1/6 (thêm 1)."
- **Một câu đọc kết quả**, theo các mức đã định sẵn:
  - Nhóm A hơn nhóm B từ 2 từ trở lên: "App có vẻ giúp con học từ."
  - Chênh lệch 0–1 từ: "Chưa thấy rõ, bố mẹ có thể đo thêm một đợt."
  - Nhóm B tăng nhiều: "Con đang học được nhiều từ ở ngoài app nữa."
- **Không có phần trăm, không biểu đồ so sánh với trẻ khác.**
- **"📋 Chép kết quả".** Chép một dòng JSON: `{lvl, nA, nB, a0, a3, b0, b3, ngày}`. Có hướng dẫn dán vào Google Form phản hồi nếu bố mẹ muốn.
- **Thay mục "kiểm nhỏ" ở kế hoạch lớp 1 và lớp 2.** Bảng tra và mục bấm giờ đọc của lớp 3 vẫn giữ.

### Test `do1-probe`

1. Nhóm A và nhóm B không trùng nhau, và không có từ nào đã có trong `EnSeen`.
2. Từ nhóm B không xuất hiện ở Ôn vui, Gặp từ và trò tiếng Anh khi đang đo (giả lập 21 ngày).
3. Mỗi từ được hỏi đúng 2 lần, ở 2 vị trí khác nhau.
4. Màn của bé không có màu đúng sai và không gọi `sfx.bad`.
5. Câu đọc kết quả đúng với 3 trường hợp mẫu.
6. Dữ liệu chép ra không có tên bé và không có dữ liệu âm thanh.
7. Lần đo bỏ dở không được lưu thành `t0` hay `t3`.

## DO2. Hai chỉ số không cần kiểm tra

Chỉ ở khu bố mẹ, theo tuần, dạng chữ.

- **Bé tự nói.** Số nhịp `wait` có tiếng bé (chỉ khi đã bật VAD) trên tổng số nhịp `wait`.
  - Ví dụ: "Tuần này con nói cùng phim 12 lần trên 30 lần được mời."
  - Chưa bật VAD thì không hiện dòng này.
- **Bé tự quay lại.** Số ngày có mở Thế giới tiếng Anh. Phim được xem lại nhiều nhất, kèm số lần xem.
- **Không có mục tiêu, không có chữ "giảm".** Tuần ít hơn tuần trước thì vẫn chỉ ghi số của tuần này.
- **Test `do2-signals`:**
  - không hiện "tự nói" khi VAD tắt;
  - không có chữ "giảm";
  - đếm đúng số ngày.

## Đã chốt (phiên nghiên cứu, 2026-12-18)

1. So hai nhóm từ trên cùng một bé, đo ở tuần 0 và tuần 3, mỗi từ hỏi 2 lần.
2. Từ nhóm B bị giữ lại, không xuất hiện trong app cho tới khi đo xong, rồi được ưu tiên dạy ngay sau đó.
3. Chỉ bố mẹ thấy, dạng chữ, có câu đọc kết quả định sẵn.
4. Chép kết quả là việc bố mẹ tự làm. Không gửi tự động.
