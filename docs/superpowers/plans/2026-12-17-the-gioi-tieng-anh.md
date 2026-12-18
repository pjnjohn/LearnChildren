# Kế hoạch: 🌍 Thế giới tiếng Anh – khung chung và nội dung mầm non

Ngày: 2026-12-17 · Nguồn: `reports/Học tiếng Anh cho bé.md` (đọc trước khi làm) · Trạng thái: chủ dự án đã duyệt hướng.

## Quyết định của chủ dự án (2026-12-17)

1. **Nhịp làm:** làm phần khung dùng chung trước (gói giọng tiếng Anh, sửa IPA, tự đọc câu hỏi ở mọi lớp, khu Thế giới tiếng Anh), kèm nội dung **mầm non**. Từ lớp 1 trở lên, nội dung đi theo nhịp chung của mọi môn: làm lần lượt từng lớp, không nhảy cóc.
2. **Giọng chuẩn:** có cả Anh-Mỹ và Anh-Anh, bố mẹ chọn. Mặc định Anh-Mỹ, vì khớp với giọng máy và video bé hay xem. IPA phải đổi theo giọng đã chọn.
3. **Công cụ giọng (đổi ngày 2026-12-17):** ~~đọc sẵn bằng Kokoro~~ → **giọng AI Piper chạy ngay trong máy** (`en_US-kristin-medium`, dữ liệu LibriVox công cộng), cùng bộ máy với giọng AI tiếng Việt. Lý do chủ dự án nêu: nội dung mầm non → lớp 12 rất lớn, thu sẵn từng câu là đi sai đường. Chỉ làm **Anh-Mỹ** trước; Anh-Anh đọc giọng máy (IPA vẫn đổi theo). Không dùng edge-tts cho tiếng Anh.
4. **Truyện:** AI viết theo danh sách từ đúng cấp, có script kiểm và người duyệt. Thêm truyện CC BY (StoryWeaver, Book Dash) có ghi công, để ở bản sau.

## Quy tắc chung (mọi bản trong kế hoạch)

- Đọc `QUY-TAC.md` trước khi làm.
- Phần thưởng nhẹ nhàng: không ép chuỗi ngày, không bảng xếp hạng, không phạt, không mời mua.
- Không chặn giao diện: việc nặng đưa vào Worker, tải về thì tải ngầm, bộ nhớ có giới hạn.
- Mọi thứ chạy trong máy. Chưa nhận dạng giọng nói.
- Tên hiện hai thứ tiếng kèm IPA (biName/biSay), emoji Unicode ≤ 12.
- Nội dung tự làm. Không chép bài sách giáo khoa, không dùng danh sách từ Cambridge YLE hay Oxford 3000, không dùng bài hát có bản quyền.
- Làm trên nhánh `feat/them-noi-dung`. Số bản là số tiếp theo sau bản mới nhất trong `git log`.
- Có phiên khác sửa cùng cây thư mục: chỉ stage file của mình. Phần Studio đang có người sửa mà chưa commit thì chờ.
- Làm liền các bản trong kế hoạch, mỗi bản một commit ("Bản N: …"). Chạy toàn bộ test một lần ở cuối. Hỏi chủ dự án trước khi push lên main.
- Nhiều file dùng xuống dòng CRLF (main.js, parent.js, app.css, index.html…): giữ nguyên kiểu xuống dòng khi sửa.
- Báo cáo bằng tiếng Việt.

---

## Bản A: Giọng tiếng Anh, IPA theo giọng, tự đọc ở mọi lớp

> **Đã làm (bản 180), khác kế hoạch ở A1:** không có gói mp3. Tiếng Anh đọc bằng giọng AI Piper (`AIVoiceEn`, luồng riêng thứ hai), tải ngầm một lần ~65 MB, chỉ nạp vào bộ nhớ khi cần, chưa sẵn thì đọc giọng máy. Chữ sáng: báo từng chữ theo tỉ lệ độ dài trong từng câu đã tạo (đầu/cuối câu luôn khớp). Phần A1 dưới đây giữ lại làm lịch sử.

### A1. Gói giọng tiếng Anh đọc sẵn bằng Kokoro

- Viết công cụ `tools/make_voice_en.py`, làm giống `tools/make_voice.py`: đọc danh sách câu, tạo `voice/<giọng>/*.mp3` cùng `voice/<giọng>/index.json`, khoá chuẩn hoá giống `normKey()`, chạy lại thì chỉ tạo câu còn thiếu.
  - Dùng gói Python `kokoro` hoặc `kokoro-onnx`, chạy trên máy tính của dự án.
  - Hai giọng: Anh-Mỹ (gợi ý `af_heart`) và Anh-Anh (gợi ý `bf_emma`). Đọc thử vài câu rồi chọn giọng ấm, rõ, hợp trẻ em.
  - Tốc độ đọc khoảng 0,9. Nén mp3 nhỏ bằng ffmpeg, đo dung lượng.
- Danh sách câu tiếng Anh cần đọc:
  - toàn bộ từ trong `EN_RAW` và các bộ từ (EN_PICS, EN_COLORS, EN_BODY…);
  - câu hỏi và đáp án tiếng Anh có trong bài;
  - đồng dao tiếng Anh trong `js/stories*.js`;
  - câu mẫu của thẻ Bé nói tiếng Anh (`js/studio-cards.js`);
  - nội dung mới của Bản B.
  - Mở rộng `tools/collect_sentences.mjs` (hoặc viết bản riêng cho tiếng Anh) để gom tự động.
- `js/core.js`:
  - Thêm cách chọn gói giọng tiếng Anh theo `settings.enAccent` (`'us'` | `'uk'`, mặc định `'us'`).
  - Câu tiếng Anh có trong gói thì phát file. Không có thì dùng giọng của máy như hiện nay.
  - ~~Giữ nguyên gói tiếng Việt (hoaimy, namminh).~~ Bản 197 đã bỏ hẳn gói mp3: giọng chỉ còn AI, chưa có thì giọng máy.
- Tải gói theo cách gói tiếng Việt đang làm: tải ngầm, có bộ đệm riêng trong `sw.js`, có giới hạn dung lượng.
  - Chỉ tải gói của giọng đang chọn.
  - Đổi giọng thì tải gói mới và xoá gói cũ.
- Trang bố mẹ:
  - Mục "Giọng tiếng Anh: 🇺🇸 Anh-Mỹ / 🇬🇧 Anh-Anh".
  - Hiện dung lượng gói đã tải.

### A2. IPA theo giọng

- Hiện `EN_RAW` ghi IPA Anh-Anh (khoảng 66 chỗ có /ɒ/), còn thẻ Studio ghi kiểu Anh-Mỹ.
- Tách thành hai trường: IPA Anh-Anh giữ như cũ, IPA Anh-Mỹ lấy từ **CMUdict** (giấy phép BSD).
  - Viết `tools/ipa_us.mjs` chuyển ký hiệu ARPAbet sang IPA, sinh ra một file dữ liệu.
  - Từ nào CMUdict không có thì ghi danh sách để sửa tay.
- `enIPA(en)` (js/english.js, khoảng dòng 2400) trả IPA theo `settings.enAccent`. biName/biSay và mọi chỗ đang hiện IPA, kể cả thẻ Studio, đều dùng hàm này.

### A3. Tự đọc câu hỏi ở mọi lớp

- `startEnglish` hiện chỉ tự đọc câu hỏi tới lớp 3 và đáp án tới lớp 5. Đổi thành đọc ở mọi lớp, bằng gói giọng đọc sẵn.
- Lớp 6+ thì đọc khi bé chạm 🔊 cạnh câu hỏi hoặc đáp án.
- Trang bố mẹ có công tắc "Tự đọc tiếng Anh" (mặc định bật cho mầm non tới lớp 5).

### A4. Ghi công và giấy phép

- Khu bố mẹ có mục "Ghi công & giấy phép": Kokoro (Apache 2.0), CMUdict (BSD), Twemoji (CC BY 4.0, đã dùng), CEFR-J (ghi nguồn).
- Dữ liệu có giấy phép riêng để trong một thư mục, kèm file LICENSE.

### Test của Bản A (ví dụ `english-voice`)

- Câu có trong gói thì phát file đúng giọng `'us'` hoặc `'uk'`. Câu không có thì dùng giọng máy.
- Đổi `enAccent` thì IPA đổi theo (car: /kɑːr/ ↔ /kɑː/; hot: /hɑːt/ ↔ /hɒt/).
- Lớp 6+ có nút 🔊 đọc được.
- Mục ghi công có đủ các mục.
- Test cũ về giọng (a2hs-voice…) vẫn chạy.

---

## Bản B: Khu "🌍 Thế giới tiếng Anh" và nội dung mầm non

### B1. Khu trên bản đồ

- Thêm một nơi trên bản đồ màn chính (`js/map.js`, `js/map-world.js`; ảnh trong `img/map/`). Bé chạm thì vào khu có ba cửa to:
  - **🎧 Nghe:** truyện tiếng Anh có chữ sáng theo giọng đọc, và chant.
  - **🎮 Chơi:** các trò tiếng Anh đã có (Tiếng Anh, Nghe và đưa, Ô chữ hôm nay…), lọc theo chủ đề đang học.
  - **🎤 Nói:** mở thẻ Bé nói tiếng Anh của Studio với từ của chủ đề.
- Bạn đồng hành dẫn bé vào. Bé tự chọn chủ đề.
- Ba cửa dùng chung một **kho chủ đề** `EN_TOPICS` (file mới, ví dụ `js/english-world.js`). Mỗi chủ đề có: danh sách từ (lấy từ EN_RAW), 1 truyện, 1 chant, và cấp (mn, 1, 2…).
- Thêm vào `NEW_GAMES`.

### B2. Ba chủ đề mầm non

- Ba chủ đề gợi ý: **Animals** (con vật), **Colors** (màu sắc), **My body** (cơ thể).
- Mỗi chủ đề khoảng 6–8 từ cụ thể, có hình: Twemoji, hoặc hình vẽ code như các trò khác.
- **Truyện:** 4–6 trang, mỗi trang một câu ngắn (Pre-A1) lặp mẫu câu, ví dụ "I see a cat. The cat is orange."
  - AI viết theo khung. Có script kiểm (B4). Đưa chủ dự án duyệt nội dung trước khi commit.
  - Chữ sáng theo giọng đọc: dùng lại cách tô sáng từng chữ trong `js/stories.js`.
  - Có nút đọc lại và nút xem nghĩa tiếng Việt.
  - Cuối truyện có 1 câu hỏi gợi chuyện bằng tiếng Việt cho bố mẹ.
- **Chant kèm động tác:** 4 dòng theo nhịp, dùng nhạc của Studio (`js/music-worker.js`, điệu chậm).
  - Bạn nhảy làm động tác minh hoạ: dùng lại phần 💃 Nhảy cùng bạn của bản 177 (thẻ động tác, đếm phách).
  - Ví dụ "Clap, clap, clap your hands / Touch your nose…".
  - Không chấm điểm.
- **Bạn đồng hành nói nhầm** (trò nhỏ trong cửa Chơi): bạn đồng hành gọi sai tên một hình ("This is a dog!" trong khi hình là con mèo), bé chạm "Không phải!" rồi chọn đúng. Bạn đồng hành cảm ơn bé, không phạt.
  - Theo hiệu ứng protégé trong báo cáo: bé dạy lại cho nhân vật thì học tốt hơn.

### B3. Sổ từ đã gặp (sửa theo `reports/Giúp trẻ nắm tiếng Anh nhanh.md`)

- Mỗi lần bé nghe hoặc thấy một từ (truyện, chant, trò, thẻ nói) thì cộng một lần gặp, lưu theo từng bé: `{n: số lần, d: số ngày khác nhau, last: 'YYYY-MM-DD', f: [đúng ngay lần đầu, số lần hỏi]}`. Chỉ số nguyên, có giới hạn số từ.
- **"Quen rồi" = khoảng 10 lần gặp và ít nhất 3 ngày khác nhau** (mầm non; lớp 1 là 4 ngày).
- Không hiện cho bé dưới dạng điểm hay chuỗi.
- Cửa Chơi và vòng gặp từ ưu tiên từ có **ít ngày gặp**, rồi tới từ có tỉ lệ đúng lần đầu thấp.

### B5. Vòng gặp từ năm bước (dùng chung cho mọi chủ đề)

- Mỗi từ trong `EN_TOPICS` có thêm trường `gesture` (khoá thẻ động tác 💃 hoặc mô tả), dùng cho bước 2.
- Vòng (khoảng 2–3 phút, 2–3 từ mới + 2–4 từ ôn cho mầm non): (1) tranh to + tiếng; (2) bạn đồng hành làm cử chỉ cố định, mời "Làm cùng mình nhé!"; (3) nói cùng (mọi từ mới, không giới hạn một lần); (4) bạn đồng hành **làm mẫu đúng trước** rồi mới nói nhầm, bé chạm "Không phải!" và chọn đúng; (5) phút cuối nhắc lại: "Cáo quên tên con này rồi", chờ 2–3 giây rồi cáo nói đáp án. Không có âm báo sai.
- Thang nói: chạm → nói cùng → nói sau → tự nói. Mầm non dừng ở "nói cùng" nếu bé chưa muốn. Thẻ Bé nói tiếng Anh của Studio bỏ giới hạn một lần của cờ `studioEnTogether`.

### B6. Truyện tiếng Anh hôm nay trước giờ ngủ

- Giờ đi ngủ: sau chuỗi truyện tiếng Việt, mở **"🌙 Truyện tiếng Anh hôm nay"** – truyện của chủ đề đang học, **cùng một truyện trong 3–5 tối** (lưu `{id, days}`) rồi mới đổi chủ đề, đặt ngay trước nhạc ru. Bố mẹ bật/tắt cạnh số truyện Giờ đi ngủ. Chuỗi truyện tiếng Việt giữ nguyên.

### B7. Câu gợi cho bố mẹ và tiến bộ chỉ bố mẹ thấy

- Mỗi truyện tiếng Anh có **1–2 câu gợi tiếng Việt** cho bố mẹ (thẻ nhỏ cạnh truyện, có một câu "cố tình nói sai để con sửa").
- Khu bố mẹ: "Con đã quen" theo chủ đề, khoảnh khắc bé làm được (ví dụ nghe và chọn đúng một từ ở 3 ngày khác nhau), một gợi ý mỗi tuần. Tiếng Anh cho bé nhỏ không dùng cách gọi "Điểm yếu".
- Bé chọn sai trong khu tiếng Anh (mầm non, lớp 1): không âm báo sai, không mặt buồn (`Mascot.oops`) – cáo tự nhận nhầm, cho nghe lại và thử lại.

### B4. Công cụ kiểm truyện (cho người làm nội dung)

- Thêm `tools/en_check.mjs`: đọc truyện của `EN_TOPICS`, tách từ, đối chiếu danh sách từ theo cấp, rồi báo các từ vượt cấp và độ dài câu.
  - Danh sách từ dùng **CEFR-J** (cho phép dùng nếu ghi nguồn; lưu kèm LICENSE và ghi nguồn).
  - Mầm non chỉ dùng từ của chủ đề cộng các từ chức năng cơ bản (I, see, a, the, is, my…).
- Test tự động chạy script này trên nội dung mầm non: không có từ vượt cấp.

### Test của Bản B (ví dụ `english-world`)

- Bản đồ có nơi Thế giới tiếng Anh. Vào được ba cửa.
- Ba chủ đề mầm non có truyện (chữ sáng theo giọng) và chant (bạn nhảy làm động tác theo phách).
- Trò bạn đồng hành nói nhầm: bé chọn đúng thì được cảm ơn, chọn sai thì không phạt.
- Sổ từ cộng đúng lần gặp và số ngày; "quen rồi" cần ≥ 10 lần và ≥ 3 ngày. Trang bố mẹ hiện "Con đã quen" theo chủ đề, khoảnh khắc, gợi ý tuần.
- Vòng gặp từ đi đủ năm bước; bước nhầm có mẫu đúng trước; sai không có âm báo sai.
- Giờ đi ngủ: sau truyện tiếng Việt có truyện tiếng Anh hôm nay, cùng truyện qua các tối, rồi mới tới nhạc ru.
- `tools/en_check.mjs` không báo từ vượt cấp.
- Vừa khung trên iPad, iPhone, iPhone ngang (test fill).
- Kiểm emoji theo test emoji-old-ipad.

---

## Điểm phải đo trên máy thật (ghi vào báo cáo khi xong)

- Giọng AI tiếng Anh: thời gian tải/nạp, RAM khi cả giọng Việt và Anh cùng nạp, phát được khi tắt mạng; trên iPad cũ cả Safari lẫn màn hình chính.
- Chữ sáng có lệch với giọng AI trên iPad cũ không.
- Số ngày gặp mỗi từ, tỉ lệ chọn đúng ngay lần đầu ở từ chưa gặp hôm đó; từ trong truyện giờ ngủ so với từ không có trong truyện.
- Các bé ở nhà có tự chọn vào Thế giới tiếng Anh không: ghi lại để chủ dự án quyết bước tiếp.

## Sau kế hoạch này (chưa làm)

- Nội dung tiếng Anh lớp 1, 2, … đi theo nhịp chung của mọi môn. Chủ đề lấy theo tên Unit trong chương trình, không chép bài.
- Truyện CC BY từ StoryWeaver, Book Dash: tự xếp cấp, có dòng ghi công ở cuối mỗi truyện.
- Dò "bé có nói một trong 3 từ này không" (mô hình khoảng 30–80 MB, bố mẹ tự bật, máy phải đạt ở `kiem-may/`).
- Bài đọc hiểu và sắp xếp câu cho lớp 10–12 theo dạng đề tốt nghiệp.
