# Học mỗi ngày: 5 hướng làm sâu — thiết kế

**Vì sao:** bố mẹ muốn bé thích quay lại học **mỗi ngày** và học sâu hơn ở mầm non – lớp 2. Hiện app có rương/sticker theo lượt, nhưng chưa có mục tiêu theo ngày hay mục tiêu dài hạn, chưa ôn lại câu bé hay sai, và giọng đọc phải thu từng câu.

**Đã duyệt (bố mẹ, 2026-12-10):** làm cả 5 hướng; rương vàng làm mức tối đa thành **4 sticker/ngày**; chuỗi ngày **được lỡ 1 ngày mỗi tuần**.

**Thứ tự làm:** 1 → 5 trên một nhánh, sau khi bước 2 đã phát hành. Mỗi phần có test riêng. Rà soát một lần ở cuối, hỏi bố mẹ trước khi đẩy lên.

---

## 1. Nhiệm vụ hôm nay + chuỗi ngày 🔥
- **Thẻ "Nhiệm vụ hôm nay"** ở màn hình chính: 3 việc, chọn một lần mỗi ngày cho từng bé (cố định trong ngày).
  - Lấy trong các trò đang hiện cho bé (`settings.enabled`), hợp với lớp (`minLevel`/`maxLevel`).
  - Ưu tiên 1 trò nhóm Học, 1 trò Sáng tạo hoặc truyện, 1 trò Trò chơi.
- **Xong một việc** = xong 1 lượt (có rương) của trò đó. Riêng truyện: đọc hết 1 truyện.
  - Thẻ đánh dấu ✅ và có hiệu ứng nhỏ.
- **Xong cả 3** → **rương vàng**: luôn cho 1 sticker, kể cả khi đã đủ 3 sticker/ngày. Tối đa **4 sticker/ngày**. Mỗi ngày 1 rương vàng.
- **Chuỗi ngày 🔥**: số ngày liên tiếp hoàn thành nhiệm vụ.
  - Mỗi tuần (thứ Hai → Chủ nhật) được lỡ 1 ngày mà chuỗi giữ nguyên ("ngày nghỉ" ❄️).
  - Lỡ ngày thứ 2 trong cùng tuần thì chuỗi về 0.
  - Hiện trên màn hình chính và trang bố mẹ.
- Lưu theo từng bé: khoá `quest` (thêm vào `KID_KEYS`).

## 2. Sticker theo bộ sưu tập
- Chia `REWARD_STK` thành các **bộ**, mỗi bộ có tên, biểu tượng và 8–14 sticker, ví dụ: Thú cưng, Dưới biển, Rừng xanh, Hoa & trời, Bánh kẹo, Trái cây, Xe cộ, Đồ chơi & âm nhạc, Phép thuật, Thiên nhiên.
- **Rương phát sticker theo bộ:** ưu tiên sticker chưa có của bộ đang dở (bộ có nhiều sticker nhất mà chưa đủ). Bộ đang dở đã đủ thì sang bộ kế tiếp.
- **Sổ sticker:** mỗi bộ hiện thành một hàng/trang với tiến độ "7/12". Ô trống in mờ hình bóng để bé tò mò.
- **Đủ một bộ:** màn chúc mừng có huy hiệu động, mở **trang nền mới** cho sổ (thêm vào `STICKER_BG`).
- Sticker bé đã có giữ nguyên. Thứ tự phát cũ (`stickerSeen` = số sticker theo thứ tự danh sách) phải được giữ khi chuyển sang bộ: ánh xạ sticker cũ sang tập "đã có".

## 3. Ôn lại chủ đề hay sai
- Khi bé sai một câu (`track(false, key, label)`), ghi vào **sổ ôn** của bé: khoá `review`, `{key → {lần sai, hạn ôn, chặng, nhãn, trò}}`.
  - Chặng ôn: **1 ngày → 3 ngày → 7 ngày**.
  - Ôn đúng thì lên chặng; sai thì về chặng 1; qua chặng 7 ngày mà đúng thì xoá khỏi sổ.
- **Trong lượt chơi:** câu nào tới hạn ôn của trò đó thì được hỏi ở 1–2 câu đầu lượt (`quiz()` dùng hàng `retry` sẵn có).
  - Cần sinh lại được câu từ `key`: với câu chọn đáp án, lưu cả câu (`target`) dạng JSON nếu nhỏ.
  - Câu kiểu mới lưu cả bài (dữ liệu thuần).
- **Trang bố mẹ — Điểm yếu:** 5 chủ đề (`label`/topic) có tỉ lệ sai cao nhất trong 14 ngày, mỗi chủ đề có số lần sai/đúng.
  - Nút **"Luyện chủ đề này"** mở trò đó, lượt toàn câu của chủ đề đó.
  - Với `gradeGame`: lọc ngân hàng theo `topic`.

## 4. Tương tác sâu cho mầm non – lớp 2
Dùng khung `FORMATS` của bước 2 (mỗi kiểu mới có `valid` và `__auto`, test theo khuôn `formats-*`).
- **Ghép vần** (`fmt:'spell'`, Tiếng Việt lớp 1):
  - Kéo **âm đầu + vần + dấu thanh** vào 3 ô để thành tiếng có hình (ví dụ b + a + ` = bà).
  - Chạm từng thẻ thì nghe âm đó; ghép xong thì đọc cả tiếng.
- **Que tính** (`fmt:'sticks'`, Toán lớp 1–2):
  - Tạo số N bằng cách kéo **bó chục** và **que lẻ** vào khay; có bộ đếm chục / đơn vị và nút ✅.
  - Lớp 2 thêm cộng có nhớ: đủ 10 que lẻ thì tự bó thành 1 chục, có hoạt hình.
- **Thí nghiệm ảo** (`fmt:'lab'`, Khoa học mầm non – lớp 2):
  - **Nổi hay chìm:** bé đoán trước (chạm "nổi" hoặc "chìm"), rồi đồ vật rơi vào bể nước có hoạt hình.
  - **Pha màu:** kéo 2 lọ màu vào cốc, đoán màu ra.
  - **Nam châm:** kéo nam châm qua các vật, vật bằng sắt bị hút.
  - Đoán sai vẫn cho xem kết quả, rồi tính là 1 lần sai.

## 5. Giọng ghép mảnh
- **Khi phát:** một câu không có file nguyên câu thì tách câu (đã chuẩn hoá) thành chuỗi **mảnh đã thu sẵn**, tìm theo cụm dài nhất, rồi phát nối tiếp.
  - Chỉ dùng cách nối khi phủ hết câu. Không phủ hết thì đọc cả câu bằng giọng máy, không trộn giọng máy với giọng thu.
- **Mảnh** gồm:
  - khung câu của bài sinh tự động, tách ở chỗ có biến;
  - từ vựng: số, tên đồ vật / con vật, chữ cái, tên chủ đề.
- **Bài sinh tự động** đánh dấu chỗ biến trong lời đọc, để công cụ gom câu biết gom **mảnh** thay vì từng câu.
- `tools/collect_sentences.mjs` xuất thêm `tools/fragments.json`.
- `make_voice.py` tạo giọng cho mảnh như với câu. Việc này chạy trên máy bố mẹ và mất vài giờ.
- **Đo:** số câu được phủ bằng mảnh, và số file cần thu nếu không có mảnh so với có mảnh.

---

**Các quyết định của Claude (bố mẹ có thể sửa):**
- Nhiệm vụ cố định trong ngày.
- Lượt "xong việc" tính bằng rương cuối lượt.
- Tuần tính từ thứ Hai.
- Chặng ôn 1/3/7 ngày; báo Điểm yếu trong 14 ngày.
- Tên và số bộ sticker.
- Không trộn giọng máy với giọng thu trong một câu.

**Không làm:** bảng xếp hạng giữa các bé; thông báo đẩy; tài khoản trực tuyến.
