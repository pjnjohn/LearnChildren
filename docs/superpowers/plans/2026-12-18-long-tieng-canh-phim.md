# Kế hoạch: Lồng tiếng và đọc diễn theo vai (LT1 → LT3)

Ngày: 2026-12-18
- Báo cáo: `reports/Lồng tiếng và đóng lại cảnh phim.md`.
- Liên quan: kế hoạch Rạp phim (PHIM0), kế hoạch Phát âm (PA3, cùng phần ghi âm), L6 (giới hạn ghi âm), Studio (bản 188, luồng micro iOS).

Đọc `QUY-TAC.md` trước khi làm.

## Thứ tự

- LT1 làm sau PA3 và sau PHIM0, vì cần bộ máy phim v2 và phần ghi âm của PA3.
- LT2 làm cùng lớp 3.
- LT3 làm sau LT1.

## Quy tắc chung

- **Ghi âm**
  - Chỉ thu giọng, không camera.
  - Chỉ chạy khi bố mẹ đã bật ghi âm (`settings.enRec`).
  - Chỉ xin quyền micro khi bé bấm lần đầu.
  - Lưu trên máy, trong IndexedDB `behocvui-studio`.
- **Không chấm điểm**
  - Không chấm, không nhận dạng giọng nói, không âm báo sai.
  - Không đếm ngược, không lượt thích.
- **Tài nguyên**
  - Không tạo tệp âm thanh mẫu: giọng mẫu do Piper đọc trong máy.
  - Tổng ghi âm tiếng Anh (L6, PA3, LT) tối đa 20 bản hoặc 15 MB. Hết chỗ thì tự xoá bản cũ nhất, trừ bản bố mẹ đã ghim.
- **Quy trình**
  - Mỗi bản một commit và có test riêng.
  - Push lên main sau khi test qua.
  - Báo cáo bằng tiếng Việt.

## LT1. 🎙️ Lồng tiếng cảnh phim (lớp 1 trở lên)

### Chọn đoạn

> **Sửa 2026-12-18 theo chủ dự án (Bản 196):** không đặt câu hỏi, thẻ hay hộp thoại cho người lớn trên màn của bé. Mọi thứ cho bố mẹ chỉ ở trang bố mẹ.

- Màn hết phim có thêm một nút thường "🎙️ Lồng tiếng", đứng cạnh 🔁 và ✅, không có câu hỏi hay thẻ mời. Nút chỉ hiện khi `enRec` đang bật và bé từ lớp 1 trở lên.
- App tự chọn đoạn từ dữ liệu phim.
  - Lấy 2–4 câu `say` liên tiếp của **một** nhân vật, cùng các câu xen giữa của nhân vật khác.
  - Đoạn dài 20–60 giây, ước tính theo công thức thời lượng của PHIM1.
  - Bé chọn vai trong 1–2 nhân vật có đủ câu.
- Kịch bản có thể ghi sẵn `dub:[from, to, who]` để chỉ định đoạn. Có ghi thì dùng, không ghi thì tự chọn như trên.

### Bốn bước (không bắt buộc đi đủ)

1. **Xem.** Đoạn phim chạy như thường.
2. **Nghe theo.**
   - Đoạn chạy lại, vai của bé đọc nhỏ (giảm âm lượng).
   - Phụ đề của vai đó sáng từng chữ, chip 🎤 hiện "Nói cùng nhé".
3. **Tập.**
   - Từng câu của vai: 🔊 nghe mẫu, rồi đến lượt bé.
   - Không ghi âm ở bước này.
   - Có nút "Nghe chậm" (`length_scale` chậm).
4. **Thu.**
   - Đoạn chạy, đến câu của vai thì cảnh dừng, phụ đề sáng.
   - Bé bấm 🔴 để nói, bấm lần nữa để dừng. Nếu đã có VAD (TA4) thì tự dừng khi bé im 1,5 giây.
   - Mỗi câu thu tối đa 8 giây.
   - Không có đồng hồ đếm ngược. Câu chỉ chạy tiếp khi bé bấm xong.

### Xem lại

- Cảnh chạy lại từ đầu, giọng bé thay cho giọng của vai.
- Các vai khác vẫn do Piper đọc.
- Nhân vật của bé vẫn cử động miệng như khi đang nói.

### Lặp lại

- Sau lần 1, cáo nói "Lồng tiếng lần nữa nhé? Lần này đổi áo cho nhân vật!".
  - Lần thu lại đổi nền hoặc trang phục, chọn từ `BGS` và màu của PHIM4 nếu có. Lời thoại giữ nguyên.
- Sau lần 3, nút chính đổi thành "✅ Xong", nút phụ là "Thu thêm" (tối đa lần 5).
- Từ lần 2, có nút "🎧 Lần đầu và lần này": phát câu đầu tiên của lần 1 rồi của lần mới nhất, kèm câu "Nghe xem lần này khác gì?". Không có câu trả lời đúng.

### Lưu

- Mỗi đoạn giữ **lần đầu** và **lần mới nhất**.
- Sổ `store.enDub[filmId]` ghi: ngày, số lần, vai.

### Mời lại

- Không có thẻ mời. Khoảng 7 ngày sau lần thu cuối, bìa phim trên kệ Rạp phim có thêm dấu nhỏ 🎙️. Bé tự bấm nếu muốn.
- Dấu này tự mất sau 7 ngày nữa.

### Test `lt1-dub`

1. `enRec` tắt: không có nút 🎙️, không gọi `getUserMedia`.
2. Đoạn tự chọn có 2–4 câu của một vai, dài 20–60 giây.
3. Bước 4: câu không tự chạy khi bé chưa bấm. Đồng hồ giả lập chạy 30 giây thì cảnh vẫn dừng.
4. Xem lại: vai của bé dùng bản ghi, vai khác gọi Piper.
5. Lưu đúng hai bản (lần đầu, lần mới nhất). Lần 6 không thu được.
6. Không có `sfx.bad`, không có điểm hay số trên màn.
7. Dấu 🎙️ hiện trên bìa sau 7 ngày giả lập, không có thẻ hay hộp thoại.
8. Dung lượng vượt 15 MB thì xoá bản cũ nhất chưa ghim.

## LT2. 📜 Đọc diễn theo vai (lớp 3 trở lên)

- **Nguồn lời thoại.** Phim, truyện 4 vai (lớp 2, F5) và truyện lớp 3 trở lên có từ 2 nhân vật nói.
- **Chọn vai.**
  - Mỗi người trong nhà chạm một vai, chọn biểu tượng 👦 👧 👩 👨.
  - Vai không ai chọn thì Piper đọc.
- **Khi chạy.**
  - Phụ đề hiện lời của vai đang tới, tô màu theo người đọc.
  - Đến lượt người thật thì app chờ người đó chạm "Xong câu", không đếm giờ.
  - Có 🔊 nghe mẫu từng câu.
- **Lặp lại.** Gợi ý đọc lại 3 lần trong tuần, có thể đổi vai. Lần sau tự gợi ý đổi vai.
- **Ghi âm cả nhóm.** Chỉ ghi khi `enRec` bật và có người bấm 🔴. Lưu như LT1.
- **Bố mẹ.** Khu bố mẹ có dòng "Đọc diễn theo vai hợp nhất khi cả nhà cùng đọc, kể cả bố mẹ chưa giỏi tiếng Anh: app đọc mẫu từng câu."
- **Test `lt2-theatre`:**
  - vai không ai chọn do Piper đọc;
  - lượt người thật chờ mãi, không đếm giờ;
  - đổi vai giữa các lần.

## LT3. Bố mẹ xuất clip lồng tiếng

- **Tìm clip.** Khu bố mẹ, mục "Ghi âm tiếng Anh của con", liệt kê các bản lồng tiếng: lần đầu, lần mới nhất.
- **Lưu thành video.**
  - Nút "💾 Lưu thành video" phát lại cảnh trên canvas ẩn.
  - Ghi hình bằng `MediaRecorder` (`canvas.captureStream()` cộng luồng âm thanh trộn giọng bé và Piper qua `MediaStreamDestination`).
  - Ra tệp `.mp4` hoặc `.webm` tuỳ trình duyệt, rồi mở bảng chia sẻ của máy (`navigator.share` nếu có, không thì tải về).
- **Chỉ bố mẹ bấm được.** Màn của bé không có nút chia sẻ.
- **Không làm giao diện.** Chạy trong lúc hiện "Đang tạo video…", có nút huỷ. Dùng lại cách ghi clip của Studio.
- **Ghim.** Bố mẹ ghim được bản thu, bản đã ghim không bị tự xoá.
- **Test `lt3-export`:**
  - màn của bé không có nút chia sẻ;
  - tạo video giả lập xong thì gọi `navigator.share` hoặc tải về;
  - bản đã ghim không bị xoá khi đầy.

## Đã chốt (phiên nghiên cứu, 2026-12-18)

1. Lồng tiếng từ lớp 1, chỉ thu giọng, chỉ khi bố mẹ bật ghi âm.
2. Gợi ý 3 lần, tối đa 5 lần. Lưu lần đầu và lần mới nhất. Mời lồng tiếng lại sau 7 ngày, bỏ qua 2 lần thì thôi.
3. Mỗi lần thu lại đổi nền hoặc trang phục, giữ nguyên lời.
4. Đọc diễn theo vai từ lớp 3. Vai không ai đọc thì app đọc.
5. Chỉ bố mẹ xuất được video. Không tải lên, không lượt thích.
