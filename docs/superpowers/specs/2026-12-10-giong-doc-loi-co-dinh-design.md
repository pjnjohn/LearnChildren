# Giọng đọc: giọng máy là chính, giọng thu sẵn chỉ giữ phần lõi cố định

Ngày: 2026-12-10 · Bố mẹ đã chọn hướng A; mặc định vẫn là giọng máy.

## Vì sao
- Giọng thu sẵn đang ở mức khoảng 13.500 file và khoảng 190 MB cho mỗi giọng. Thư mục `.git` đã 236 MB.
- Mỗi lần thêm nội dung phải tạo giọng mất hàng giờ, rồi commit thêm hàng trăm MB. Cách này không mở rộng được.

## Đã cân nhắc
- **A (chọn):** giọng máy làm chính, giọng thu chỉ giữ phần lõi không đổi.
- **B:** thu hết nhưng gọn và tự động. Không chọn vì vẫn phải tạo giọng sau mỗi lần thêm bài.
- **C:** đọc online bằng giọng AI rồi lưu lại. Không chọn vì cần mạng và phải dùng cổng không chính thức.
- **Ghép từng tiếng** (khoảng 7.000 tiếng): bộ file nhỏ và cố định, nhưng đọc rời từng tiếng, mất ngữ điệu câu. Không hợp cho trẻ đang học đọc.

## Thiết kế
1. **Phần lõi** do `tools/core_voice.mjs` dựng theo quy tắc cố định, ghi ra `tools/core.json`:
   - số 0–1000;
   - khung câu có số dùng từ 3 lần trở lên;
   - lời của các file khung app (khen, động viên, hướng dẫn);
   - chữ cái, vần, chữ ghép.

   Hiện có 1.274 mục, khoảng 4–5 MB mỗi giọng. Không lấy câu nội dung bài học.
2. **Tạo giọng:** `make_voice.py tools/core.json <giọng>` xoá các file ngoài lõi và tạo các file lõi còn thiếu.
3. **Cách app đọc một câu** (giữ như cũ):
   - có nguyên câu trong lõi thì phát file;
   - ghép được trọn câu từ các mảnh lõi thì phát chuỗi mảnh;
   - còn lại thì đọc cả câu bằng giọng máy, không trộn hai giọng trong một câu.
4. **Giọng máy:** chấm điểm giọng theo cả `voiceURI`, vì trên iOS bản rút gọn và bản Nâng cao đều tên "Linh". Ưu tiên bản enhanced/premium. Gợi ý "Cài giọng hay hơn" dùng cùng cách kiểm tra.
5. **Trang bố mẹ:** ghi rõ giọng thu sẵn chỉ gồm số, chữ cái và lời khen; câu bài học dùng giọng máy; dung lượng ước tính theo cỡ thật.
6. **Test `voice-core`:**
   - lõi có tối đa 3.000 mục;
   - mọi file trong `index.json` của từng giọng đều thuộc lõi, tức là không phình lại;
   - mỗi giọng phủ ít nhất 95% lõi.

## Không làm
- Không viết lại lịch sử git để xoá 236 MB cũ, trừ khi bố mẹ đồng ý riêng.
