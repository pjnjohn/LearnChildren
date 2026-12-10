# Học mỗi ngày — kế hoạch

> Thực hiện bằng superpowers:executing-plans (làm trực tiếp trong phiên), mỗi bước theo TDD.

**Mục tiêu:** bé có lý do quay lại học mỗi ngày (nhiệm vụ, chuỗi ngày, bộ sưu tập), ôn lại câu hay sai, có tương tác sâu cho mầm non – lớp 2, và giọng đọc ghép mảnh.
**Spec:** `docs/superpowers/specs/2026-12-11-hoc-moi-ngay-design.md`
**Nhánh:** `feat/hoc-moi-ngay`. Chạy test: `node tests/integration.mjs <lọc>`.

## Ràng buộc chung
- Tối đa 4 sticker/ngày khi có rương vàng (3 sticker từ rương thường + 1 từ rương vàng). Chuỗi ngày được lỡ 1 ngày mỗi tuần (tuần từ thứ Hai).
- Dữ liệu mới lưu theo từng bé (thêm khoá vào `KID_KEYS`). Bé cũ giữ nguyên sticker và sao.
- iPad Safari, chạy offline; nút ≥ 56px; không tràn màn hình ở `ipad`, `ipadPortrait`, `phone`.
- Mỗi lần phát hành: tăng `APP_VERSION` và `CACHE` trong `sw.js`; file js mới phải có trong `index.html` và trong `FILES` của `sw.js`.

## Điểm rà soát (test phải bao phủ)
1. Qua nửa đêm khi app đang mở: nhiệm vụ / chuỗi / rương tính theo ngày mới.
2. Mỗi bé có nhiệm vụ, chuỗi, sổ ôn riêng.
3. Trò không có lượt (Phòng vẽ, Âm nhạc, Giờ đi ngủ) vẫn hoàn thành nhiệm vụ được.
4. Rương vàng chỉ 1 lần/ngày, không bao giờ quá 4 sticker/ngày, kể cả khi chạm liên tục.
5. Câu ôn sinh lại được (dữ liệu cũ hoặc hỏng không làm lỗi trò).

---

### Task 1: Nhiệm vụ hôm nay + chuỗi ngày + rương vàng
- `js/quest.js` (mới), có đối tượng `Quest`:
  - `today()` → `{day, ids[3], done[], gold}`. Chọn bằng `todayPicks` có sẵn, chốt một lần mỗi ngày cho từng bé (khoá `quest`).
  - `mark(id)`. Khi xong cả 3 thì cập nhật chuỗi.
  - `streak()` → `{n, frozenThisWeek}`. Khoá `streak` lưu `{n, last, freezeWeek}`.
- "Xong một việc":
  - Mở rương cuối lượt (`Reward.grant` gọi `Quest.mark(currentGame)`).
  - Các chỗ đã gọi `markToday` (tô theo số, nối điểm, đọc hết truyện).
  - Trò không có lượt (`color`, `music`, `bedtime`): chơi đủ 60 giây.
  - Bỏ việc tự tính xong sau 20 giây cho các trò có lượt.
- **Rương vàng:**
  - Khi việc thứ 3 vừa xong: sau màn rương thường hiện nút "🏆 Rương vàng". Ở màn hình chính, thẻ nhiệm vụ cũng có nút mở rương vàng nếu chưa mở.
  - `Reward.grantGold()`: 1 sticker, bỏ qua giới hạn 3/ngày, mỗi ngày 1 lần.
- **Màn hình chính:** mục "Nhiệm vụ hôm nay" có 3 thẻ ✅, đếm "2/3", hiện 🔥 N ngày, và ❄️ nếu tuần này đã dùng ngày nghỉ.
- **Test** `quest: …`:
  - xong 1 lượt mới đánh dấu;
  - đủ 3 việc thì có rương vàng, sticker thứ 4 trong ngày, không có thứ 5;
  - chuỗi tăng theo ngày; lỡ 1 ngày giữ chuỗi; lỡ 2 ngày trong tuần thì về 1 (giả lập ngày bằng ghi đè `Date`);
  - Phòng vẽ 60 giây thì xong;
  - mỗi bé riêng.

### Task 2: Sticker theo bộ sưu tập
- `js/stickers.js`:
  - `STK_SETS = [{id, vi, en, ic, items:[...]}]` phủ đúng toàn bộ `REWARD_STK`, mỗi sticker thuộc đúng 1 bộ.
  - Khoá `stkOwned` = danh sách sticker đã có. Lần đầu chuyển từ `stickerSeen` sang: `REWARD_STK.slice(0, seen)`.
- `Reward.grant`/`grantGold` gọi `Stk.next()`:
  - Lấy sticker chưa có của bộ đang dở (bộ có nhiều sticker đã có nhất mà chưa đủ; hoà nhau thì theo thứ tự bộ).
  - Đủ bộ thì trả `{completedSet}`, rồi hiện màn chúc mừng có huy hiệu.
- Sổ sticker: mỗi bộ hiện tiến độ "n/m"; ô chưa có in mờ hình bóng. Đủ bộ thì mở thêm nền trang.
- **Test** `stickers-sets: …`:
  - các bộ phủ đủ và không trùng;
  - bé cũ giữ đủ sticker;
  - sticker mới ưu tiên bộ đang dở;
  - đủ bộ thì có huy hiệu và nền mới;
  - `stickerCount` vẫn đúng.

### Task 3: Ôn lại câu hay sai
- `js/review.js`, có đối tượng `Review` (khoá `review`):
  - `miss(game, key, label, item)` và `hit(game, key)`.
  - Chặng ôn 1 → 3 → 7 ngày. Qua chặng 7 ngày mà đúng thì xoá. Lưu tối đa 60 mục.
  - `due(game)` → danh sách `item` tới hạn ôn.
  - `weak(days=14)` → 5 chủ đề sai nhiều nhất, kèm số lần sai / đúng.
- `quiz()`:
  - Câu sai (lần sai đầu của câu đó) thì `Review.miss`. Đúng thì `Review.hit`.
  - Đầu mỗi lượt, đưa tối đa 2 câu `Review.due(currentGame)` vào hàng `retry` với `wait:0`.
  - Chỉ lưu câu có `item` dạng JSON nhỏ (≤ 2 KB).
- Trang bố mẹ, mục "Điểm yếu": danh sách 5 chủ đề. Nút "Luyện chủ đề này" chỉ có với môn theo lớp; lượt chơi khi đó dùng `o.only = topic` để lọc ngân hàng câu theo chủ đề.
- **Test** `review: …`:
  - sai hôm nay thì mai được hỏi lại ở đầu lượt;
  - chặng ôn tăng khi đúng, về chặng đầu khi sai;
  - dữ liệu hỏng không làm lỗi;
  - Điểm yếu hiện đúng thứ tự;
  - nút "Luyện chủ đề này" mở lượt chỉ có chủ đề đó.

### Task 4: Ghép vần, que tính, thí nghiệm ảo
- `js/formats.js` thêm 3 kiểu, mỗi kiểu có `valid` và `__auto`:
  - `spell` (âm đầu + vần + thanh);
  - `sticks` (chục + đơn vị, có nút ✅);
  - `lab` (đoán, rồi xem hoạt hình: `kind:'float'|'mix'|'magnet'`).
- Bài:
  - `VIET_TASKS[1]` thêm ghép vần;
  - `MATH_TASKS[1]`, `MATH_TASKS[2]` thêm que tính;
  - `SCI_TASKS.mn/1/2` thêm thí nghiệm.
- **Test:**
  - `formats: ghép vần / que tính / thí nghiệm` theo khuôn của các kiểu cũ (sai, đúng, chạm lặp, `__auto`, `validTask`, vừa màn hình ở ipad và phone);
  - các test `formats-<môn>` vẫn đạt.

### Task 5: Giọng ghép mảnh
- `js/core.js`: `Pack.split(sentence)` → danh sách file mảnh phủ hết câu (cụm dài nhất trước), hoặc `null`. `speakText` dùng khi không có file nguyên câu.
- Lời đọc của bài sinh tự động: dùng `T`-template đánh dấu biến, dạng `{lang:'vi', text, frags:[...]}`, để công cụ gom câu lấy mảnh.
- `tools/collect_sentences.mjs` xuất `tools/fragments.json` (khung câu + từ vựng).
- Tài liệu hướng dẫn chạy `make_voice.py` cho mảnh.
- **Test** `voice-frag: …`:
  - câu ghép được từ mảnh thì phát lần lượt đúng các file;
  - thiếu một mảnh thì đọc cả câu bằng giọng máy;
  - không có file nguyên câu cũng không có mảnh thì dùng giọng máy;
  - đếm được số câu phủ bằng mảnh.

### Task 6: Phát hành
- Tăng phiên bản; chạy `node tools/collect_sentences.mjs`; cập nhật `TAI-LIEU-DU-AN.md` và `docs/TINH-NANG.md`.
- Chạy toàn bộ test, rồi rà soát cuối (người rà soát độc lập).
- Hỏi bố mẹ trước khi gộp vào `main` và đẩy lên.
