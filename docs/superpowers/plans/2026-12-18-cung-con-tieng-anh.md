# Kế hoạch: Cùng con học tiếng Anh (CM1 → CM5)

Ngày: 2026-12-18
- Báo cáo: `reports/Bố mẹ cùng con học tiếng Anh.md`.
- Ghi chép: `research_notes/Bố mẹ cùng con học tiếng Anh/notes.md`.

Liên quan:
- `js/talk.js`: câu gợi ý hỏi con.
- `EN_WEEK_TIPS` trong `js/english-world.js:374`.
- `js/parent.js:349-400`: mục "con đã quen".
- `js/kidrec.js`.
- Kế hoạch Rạp phim (PHIM0–PHIM5).

Đọc `QUY-TAC.md` trước khi làm.

## Thứ tự

**… PHIM3 → CM1 → CM4 → V0c … TG1 → CM2 → CM3 → CM5**

## Quy tắc chung

- **Chỉ bố mẹ thấy.** Mọi thứ trong kế hoạch này nằm ở khu bố mẹ (có khoá bố mẹ) hoặc trên thẻ chỉ hiện khi bố mẹ đã bật "👪 Bố mẹ ngồi cùng". Bé không thấy điểm, số hay chuỗi ngày.
- **Lời lẽ.** Không bao giờ có câu "con chậm hơn", "con đã bỏ lỡ", "hãy cố lên". Không so sánh với trẻ khác. Không khuyên bố mẹ chỉ nói tiếng Anh ở nhà.
- **Không thông báo đẩy, không máy chủ.** Lưu bằng `store` theo từng bé.
- **Giọng.** Câu tiếng Anh do Piper đọc trong máy, không tệp âm thanh.
- Mỗi bản một commit và có test riêng. Push lên main sau khi test qua. Chạy toàn bộ test một lần cuối đợt. Báo cáo bằng tiếng Việt.

## CM1. "Trò chuyện sau phim" (ở trang bố mẹ)

> **Sửa 2026-12-18 theo chủ dự án (Bản 196):** không đặt câu hỏi, thẻ hay hộp thoại cho người lớn trên màn của bé. Mọi thứ cho bố mẹ chỉ ở trang bố mẹ.

- **Công tắc.** Khu bố mẹ có công tắc mới `settings.coView`: "👪 Bố mẹ thường ngồi cùng con khi học tiếng Anh". Mặc định tắt.
- **Khi bật.** Màn hết phim, truyện, chant của bé **không thay đổi**. Ở trang bố mẹ có mục "Con vừa xem hôm nay": liệt kê phim, truyện, chant bé đã xem trong ngày (lấy từ `enScn` và sổ truyện). Mỗi mục mở ra 3 bước:
  1. **Hỏi** (tiếng Việt). Câu lấy từ `tips` của phim hoặc truyện. Nếu không có thì sinh theo từ khoá, ví dụ "Con chỉ cho bố mẹ con {vi} đâu? Tiếng Anh gọi là gì nhỉ?".
  2. **Chờ.** "Đếm thầm tới 5, để con nghĩ."
  3. **Khen hoặc nói thêm.**
     - Con trả lời được: khen cụ thể, ví dụ "Đúng rồi, cat! Con mèo nhà bà cũng là cat đó".
     - Con chưa nói: chạm 🔊 cho app đọc mẫu, rồi hỏi lại một lần.
- **Ghi nhận.** Nút "✅ Đã trò chuyện" ghi một lượt vào `store.enTalk` (ngày, phim, chủ đề). Không hiện gì cho bé.
- **Khu bố mẹ.** Hiện "Tuần này đã trò chuyện tiếng Anh: N lần". Không mục tiêu, không đỏ xanh. Mục tiêu thuộc CM3.
- **Tránh trùng.** Giữ `Talk.text()` như hiện nay, theo quyết định của Bản 196 về chỗ hiện câu gợi ý.
- **Test `cm1-coview`:**
  - tắt thì không có thẻ;
  - bật thì có đủ 3 bước;
  - nút ghi đúng vào `enTalk`;
  - thẻ không có chữ "điểm" hay "sai";
  - không hiện hai câu gợi ý cùng lúc.

## CM4. Sổ "Con làm được" (khu bố mẹ, cạnh mục "con đã quen")

- **Dữ liệu** `EN_CANDO` trong `js/english-world.js`, chỉ là văn bản, gồm 3 giai đoạn, mỗi giai đoạn 6–8 mục. Lời tự viết.
  - **Mầm non:**
    - Con chỉ đúng tranh khi nghe tên 5 con vật.
    - Con tự nói "hello" hoặc "bye".
    - Con làm cử chỉ khi nghe từ.
    - Con hát theo một đoạn chant.
    - Con nói được tên 3 màu.
    - Con nói "thank you" khi được đưa đồ.
  - **Lớp 1–3:**
    - Con chào và nói tên mình bằng tiếng Anh.
    - Con đếm tới 10.
    - Con trả lời "What's this?" bằng "It's a …".
    - Con nói mình thích gì ("I like …").
    - Con đọc được 10 từ quen.
    - Con kể lại phim bằng 2–3 câu (được dùng tiếng Việt xen).
    - Con hỏi lại khi không hiểu ("Again, please").
  - **Lớp 4–5:**
    - Con giới thiệu bản thân trong 4–5 câu.
    - Con hỏi đường hoặc hỏi giá theo mẫu.
    - Con đọc hiểu truyện ngắn một trang.
    - Con viết 3 câu về gia đình.
    - Con nghe hiểu ý chính của một tập phim.
    - Con xem phim có phụ đề tiếng Anh không cần câu tiếng Việt.
- **Cách đánh dấu.**
  - Bố mẹ chạm một mục để đánh dấu "đã thấy con làm", app lưu ngày. Chạm lại thì bỏ đánh dấu.
  - Không có ô trống màu đỏ, không phần trăm.
- **App gợi ý mục có thể đã đạt** (chữ nhạt "có thể con đã làm được, bố mẹ để ý nhé"):
  - lấy từ `EnSeen.known` (đủ từ của chủ đề);
  - lấy từ sổ `enScn`: nhịp `wait` có tiếng bé khi đã bật VAD;
  - lấy từ ghi âm `KidRec`.
  - App không tự đánh dấu.
- **Ghi âm.** Mỗi mục có thể gắn một ghi âm của bé nếu `KidRec` đã có. Bố mẹ chọn từ danh sách ghi âm.
- **Lớp 6 trở lên.** Em tự đánh dấu trong khu "Của em", vẫn không có điểm.
- **Test `cm4-cando`:**
  - đủ 3 giai đoạn;
  - đánh dấu rồi bỏ đánh dấu được;
  - gợi ý không tự đánh dấu;
  - không có "%" trong khu này;
  - màn của bé không có `EN_CANDO`.

## CM2. Câu tiếng Anh trong nhà (khu bố mẹ → "🏠 Tiếng Anh trong nhà")

- **4 sinh hoạt:** 🍚 ăn, 🛁 tắm, 🌙 ngủ, 🚶 ra ngoài. Mỗi sinh hoạt tối đa 3 câu cho mỗi giai đoạn (mầm non, lớp 1–3, lớp 4–5). Lớp 6 trở lên không có.
- **Ví dụ mầm non**, ăn: "Yum, yum!", "More rice, please.", "Thank you!"; ngủ: "Good night!", "Sleep tight.", "I love you."
- **Mỗi câu có** tiếng Anh, tiếng Việt, nút 🔊 (Piper đọc chậm hai lần) và một dòng "Cách dùng", ví dụ "Nói khi đưa thêm cơm, con nhắc lại thì gật đầu cười".
- **Câu theo chủ đề.** Nếu con đang học chủ đề có liên quan (Food với ăn, Body với tắm), thêm 1 câu từ chủ đề đó, nhưng tổng vẫn không quá 3 câu.
- **Dòng in nhỏ cố định:** "Bố mẹ cứ nói tiếng Việt với con như thường ngày; chỉ thêm vài câu này. Giọng chuẩn để app lo."
- **Kiểm.** Câu tiếng Anh qua `tools/en_check.mjs` theo cấp.
- **Test `cm2-home`:**
  - ≤ 3 câu mỗi sinh hoạt mỗi giai đoạn;
  - mọi câu có tiếng Việt;
  - có dòng "nói tiếng Việt như thường ngày";
  - không có tệp âm thanh.

## CM3. Mục tiêu tuần và thẻ tuần

- **Mục tiêu tuần** `settings.enGoal`: không đặt, 2, 3 hoặc 5 tối cùng con mỗi tuần.
  - Khu bố mẹ hiện "Tuần này: 2 tối cùng con 🌱". Một tối được tính khi có ít nhất một "Đã trò chuyện" (CM1) hoặc bố mẹ mở Giờ đi ngủ có truyện tiếng Anh.
  - Đạt mục tiêu thì hiện một câu khen bố mẹ.
  - Chưa đạt thì không nói gì. Không chuỗi, tuần mới bắt đầu lại từ đầu.
- **Thẻ tuần** thay `EN_WEEK_TIPS` (giữ 6 câu cũ, thêm câu mới):
  - Mỗi tuần tối đa 3 thẻ, xoay vòng sự thật → mẹo → khen.
  - Thẻ sự thật, ví dụ: "Trẻ học nói nhờ lượt hỏi qua lại, không nhờ nghe nhiều."
  - Thẻ khen dựa trên dữ liệu thật, ví dụ "Tuần này con đã quen thêm 4 từ: cat, dog…".
  - Chỉ hiện ở khu bố mẹ.
- **Test `cm3-goal`:**
  - không có chữ "lỡ", "chuỗi", "streak";
  - chưa đạt mục tiêu thì không có câu nào;
  - mỗi tuần ≤ 3 thẻ;
  - thẻ khen chỉ dùng từ có trong `EnSeen`.

## CM5. Chế độ kỳ nghỉ

- **Khi nào bật.** `settings.enHoliday`: `'auto'|'on'|'off'`. Ở `auto`, bật trong tháng 6–8 và 7 ngày trước, 7 ngày sau mùng 1 Tết (bảng ngày Tết 2027–2035 ghi sẵn trong mã).
- **Khi bật:**
  - **Ôn cách quãng.** Từ đã gặp được lên lịch ôn sau 1 ngày, 1 tuần, 1 tháng, dùng `EnSeen` và lịch ôn của kế hoạch lớp 6–7 nếu đã có.
  - **Ưu tiên ôn.** Ôn vui (`EnFun`) và "Phim của tuần" ưu tiên từ đến hạn. Nhịp 3 ngày của `EnFun` rút xuống 2 ngày.
  - **Gợi ý cho bố mẹ:** "Kỳ nghỉ: mỗi ngày 10–15 phút và truyện tiếng Anh trước giờ ngủ giúp con giữ từ."
  - **Giờ đi ngủ.** "Truyện tiếng Anh hôm nay" bật sẵn, trừ khi bố mẹ đã tắt hẳn.
  - Không có nhiệm vụ mới, không đếm ngày, bé không thấy chữ "kỳ nghỉ".
- **Test `cm5-holiday`:**
  - ngày giả lập tháng 7 thì bật, tháng 10 thì tắt;
  - Tết 2027 bật đúng cửa sổ;
  - `off` thắng `auto`;
  - `EnFun` 2 ngày;
  - màn bé không có chữ mới.

## Đã chốt (phiên nghiên cứu, 2026-12-18)

1. Không có tin nhắn hay thông báo đẩy, mọi thứ nằm trong khu bố mẹ.
2. Mục tiêu tuần chỉ bố mẹ thấy, không chuỗi, không nhắc khi chưa đạt.
3. Mỗi sinh hoạt tối đa 3 câu cho mỗi giai đoạn, luôn có giọng mẫu Piper.
4. Sổ "Con làm được" là lời tự viết, bố mẹ đánh dấu, app chỉ gợi ý.
5. Kỳ nghỉ tự bật vào tháng 6–8 và quanh Tết, bố mẹ tắt được.
