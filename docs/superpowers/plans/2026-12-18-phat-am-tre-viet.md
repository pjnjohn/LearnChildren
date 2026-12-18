# Kế hoạch: Phát âm cho trẻ Việt (PA1 → PA4)

Ngày: 2026-12-18
- Báo cáo: `reports/Phát âm tiếng Anh cho trẻ Việt.md`.
- Ghi chép: `research_notes/Phát âm cho trẻ Việt/notes.md`.

Liên quan:
- Kế hoạch Bản E, mục E3 "Một hay nhiều?", đã có trong `js/english-world.js:467`.
- Kế hoạch lớp 2, mục G3 "Nghe kỹ nào".
- Kế hoạch lớp 6–7, mục L6 Góc phát âm.
- `t.minimal` trong `english-world.js:572`.

Đọc `QUY-TAC.md` trước khi làm.

## Thứ tự

- PA1 và PA2 làm cùng hoặc ngay trước G3 (lớp 2). Nếu G3 đã xong thì làm sau CM4.
- PA3 làm sau CM4.
- PA4 làm cùng lớp 3 (H/I).
- Thứ tự mới của L6 áp dụng khi làm L6.

## Quy tắc chung

- **Không chấm phát âm.** Không nhận dạng giọng nói, không điểm, không "%", không âm báo sai, không "Try again".
- **Không tệp âm thanh.** Piper đọc trong máy. Đọc chậm bằng `length_scale`.
- **Ghi âm.** Chỉ ghi khi bố mẹ đã bật. Lưu trên máy, có giới hạn dung lượng như L6 (20 bản hoặc 15 MB).
- Mỗi bản một commit và có test riêng. Push lên main sau khi test qua. Báo cáo tiếng Việt.

## PA1. Bảng đích âm chung `EN_PAIRS` và cài đặt giọng vùng

- **Bảng `EN_PAIRS`** đặt trong `js/en-phonics.js` (hoặc tệp riêng nạp khi mở), gồm 10 đích theo bảng trong báo cáo.
  - Mỗi đích có: `id`, `lvl` bắt đầu, `pairs:[[a, b, picA, picB]]`, `hint` (một câu tiếng Việt chỉ chỗ cần nghe, ví dụ "Nghe kỹ âm cuối nhé!"), `dialect` (tuỳ chọn: `'bac'`, `'nam'`, `'ln'`).
  - Chỉ dùng cặp vẽ được bằng tranh hoặc emoji ≤ 12.
  - Từ vô nghĩa (zam, zed) chỉ dùng trong cặp, có tranh là quái vật dễ thương vẽ bằng code, và phải ghi rõ là từ vô nghĩa ở khu bố mẹ.
- **"Nghe kỹ nào"** (G3) và `t.minimal` lấy cặp từ `EN_PAIRS` theo lớp và cài đặt.
  - Lớp 1 học kỳ 2: đích 1–2.
  - Lớp 2: thêm 3, 5, 6, 8.
  - Lớp 3: thêm 4, 7, 9.
- **Khu bố mẹ, "Giọng nhà mình":** Bắc / Trung / Nam / Không chọn (`settings.viDialect`, mặc định `khong`), cộng ô "Hay lẫn l/n" (`settings.viLN`).
  - Có dòng giải thích: "App thêm vài cặp âm hay nhầm theo giọng vùng. Không có giọng nào sai."
  - Đích 5 chỉ có khi `viLN` bật. Đích 8 chỉ có khi đã chọn Bắc hoặc Nam.
- **Liều luyện.**
  - Mỗi đích khoảng 10 buổi, mỗi buổi 20–40 lượt (khoảng 5 phút), lưu trong `store.enPairN[id]`.
  - Đủ 10 buổi thì đích đó chỉ còn xuất hiện xen kẽ khi ôn. Không khoá, không báo "xong".
  - Giữ tỉ lệ đúng 80–90% như E3.
- **Test `pa1-pairs`:**
  - đúng đích theo lớp;
  - đích 8 không có khi `viDialect='khong'`;
  - đích 5 chỉ có khi `viLN` bật;
  - mọi cặp có tranh;
  - không có `sfx.bad`.

## PA2. Một giọng dưới 8 tuổi, đọc riêng từ đích

- **Mầm non – lớp 2:**
  - E3, G3 và PA1 chỉ dùng giọng đang chọn.
  - Bỏ lời mời nghe giọng kia trong kế hoạch lớp 2 ("Chỉ mời nghe giọng kia khi giọng đó đã có trên máy"). Lời mời chuyển lên lớp 3.
- **Từ lớp 3:**
  - Nếu máy đã có cả hai giọng, mỗi buổi chọn một giọng, xen kẽ giữa các buổi. Mỗi lần nạp một giọng vào RAM.
  - Mỗi lượt đổi cao độ ngẫu nhiên ±5% nếu Piper hoặc AudioContext cho phép (`playbackRate` trên buffer, không làm méo tốc độ quá 5%).
- **Đọc riêng từ đích.**
  - Sau khi bé chọn trong trò cặp âm, app đọc lại cặp từ, rồi đọc riêng từ đích một lần chậm (`length_scale` × 1,4).
  - Bỏ qua bước này nếu cả buổi đang đọc chậm sẵn.
- **Test `pa2-voice`:**
  - lớp 2 với cả hai giọng đã tải: chỉ một giọng được dùng;
  - lớp 3: đổi giọng giữa hai buổi, không đổi trong một buổi;
  - `length_scale` trả lại mức cũ.

## PA3. Vòng "Nghe – Nói – Nghe lại" (lớp 1 trở lên)

- Chỉ chạy khi bố mẹ đã bật ghi âm (dùng chung `settings.enRec` của L6, hoặc công tắc `KidRec` nếu L6 chưa có).
- **Ở đâu:** trong "Nghe kỹ nào", sau 3 lượt nghe đúng liên tiếp của một cặp, hiện một nút thường "🎤" cạnh cặp tranh, không có câu hỏi hay thẻ mời (Bản 196). Không bắt.
- **Cách chạy:**
  1. Giọng mẫu.
  2. Bé nói, app ghi tối đa 3 giây.
  3. Phát giọng mẫu, giọng bé, rồi giọng mẫu lần nữa, kèm hai hình sóng (`AnalyserNode`), không số.
- **Giới hạn:** mỗi từ tối đa 3 lần nghe giọng mình liền nhau, sau đó chỉ còn nút "Xong".
- **Lời duy nhất** là `hint` của đích, ví dụ "Nghe kỹ âm cuối nhé!". Không nhận xét đúng sai.
- **Quyền micro:** chỉ xin khi bé bấm lần đầu. Bị chặn thì nút 🎤 mờ đi, và hướng dẫn bật lại nằm ở trang bố mẹ (Bản 196), không hiện trên màn của bé. Dùng lại luồng micro iOS của Bản 188.
- **Test `pa3-echo`:**
  - `enRec` tắt thì không có nút 🎤 và không gọi `getUserMedia`;
  - tối đa 3 lần nghe lại;
  - không gọi API nhận dạng;
  - không có số trên màn.

## PA4. Nhịp và trọng âm

- **Chant.** Dữ liệu dòng chant nhận dạng `ba-NA-na`, tức âm tiết viết hoa là âm nhấn.
  - Phụ đề hiện chữ thường, còn âm tiết nhấn thì to hơn.
  - Âm vỗ tay: tiếng vỗ to ở âm nhấn, tiếng nhỏ ở các âm khác (sfx có sẵn, chỉnh âm lượng).
  - Cập nhật chant mầm non và lớp 1 cho các từ từ 2 âm tiết trở lên.
- **Trò "👏 Vỗ tay theo từ"** (lớp 3 trở lên, trong cửa Chơi):
  - App đọc một từ 2–3 âm tiết. Bé chạm hàng chấm tròn, mỗi âm tiết một chấm, và chạm to chấm nhấn (hoặc chọn hình nhịp đúng trong 2 hình).
  - Từ lấy trong chủ đề đã học: teacher, banana, hotel, elephant, computer…
  - Chọn khác thì app vỗ lại mẫu chậm, không âm báo sai.
- **L6 (lớp 6–7) đổi thứ tự:** -s/-z/-ɪz → -ed → cụm đầu → cụm cuối → l/n, s/sh, ee/i → trọng âm hai âm tiết → /θ/–/ð/ cuối cùng. /θ ð/ nói gần t hoặc f vẫn tính là "nghe giống rồi".
- **Test `pa4-stress`:**
  - chant có `ba-NA-na` thì nhịp to rơi đúng âm tiết;
  - trò vỗ tay chỉ dùng từ đã gặp;
  - không âm báo sai.

## Đã chốt (phiên nghiên cứu, 2026-12-18)

1. Thứ tự 10 đích âm theo báo cáo. /θ ð/ để cuối và không bao giờ bị coi là lỗi.
2. Có cài đặt giọng vùng do bố mẹ chọn, mặc định không chọn.
3. Dưới lớp 3 chỉ dùng một giọng. Từ lớp 3, mỗi buổi một giọng, đổi cao độ ±5%.
4. Vòng "Nghe – Nói – Nghe lại" tuỳ chọn, tối đa 3 lần, không nhận xét.
5. Chant đánh dấu âm nhấn bằng chữ hoa, vỗ tay to ở âm đó.
