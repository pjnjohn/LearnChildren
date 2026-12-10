# Tự tải giọng đọc khi mở app — thiết kế ngắn

**Vì sao:** giọng thu sẵn chỉ được tải khi app cần đọc câu đó, và việc tải không có giới hạn thời gian chờ. Trên mạng chậm, app vừa chậm vừa có lúc im lặng hẳn (bố mẹ báo bản 37 "không nghe tiếng"). Bố mẹ muốn app tải về ngay khi mở.

**Đã duyệt (bố mẹ):** mỗi lần mở app, kiểm xem còn thiếu file giọng nào. Thiếu thì tải về, đủ thì không tải.

**Cách làm:**
- `VoiceSync` (js/core.js): sau `Pack.load()`, so `Pack.files()` với cache `be-hoc-vui-voice`. Chỉ tải các file còn thiếu của **giọng đang chọn**, tải ngầm 4 file song song, không chặn việc chơi.
  - Đủ rồi thì không gửi yêu cầu nào lên mạng.
  - Mất mạng hoặc lỗi liên tiếp thì dừng; có mạng lại hoặc lần mở sau thì tải tiếp.
  - Thứ tự: câu ngắn trước (lời khen, số, tên đồ vật: những câu hay gặp nhất), câu dài sau.
- **Không im lặng:** phát một câu mà file chưa có, sau 1,2 giây vẫn tải chưa xong, thì đọc bằng giọng máy. File vẫn tiếp tục tải cho lần sau.
- **Trang bố mẹ:** nút "Tải về để chơi offline" dùng chung `VoiceSync` và hiện tiến độ "đã có X / Y câu".

**Các quyết định của Claude:**
- Chỉ tải giọng đang chọn (khoảng 113 MB). Đổi giọng thì giọng mới tự tải phần thiếu.
- Đặt thứ tự "câu ngắn trước" vì không có số liệu câu nào hay dùng.
- Chưa giới hạn chỉ tải khi có wifi, vì Safari trên iPad không cho biết loại mạng.

**Không làm:** tải cả hai giọng; nén lại file giọng; ghép mảnh câu (để bước 4).
