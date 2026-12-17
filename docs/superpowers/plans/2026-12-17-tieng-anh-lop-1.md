# Kế hoạch: Tiếng Anh lớp 1 – Bản C (học kỳ 1) và Bản D (học kỳ 2)

Ngày: 2026-12-17 · Nguồn: `reports/Tiếng Anh lớp 1 theo Unit.md` (đọc trước, nhất là bảng 12 chủ đề và phần kỹ thuật), `reports/Học tiếng Anh cho bé.md` · Làm sau kế hoạch `2026-12-17-the-gioi-tieng-anh.md` (Bản A và B phải xong trước, vì C/D dùng gói giọng, `EN_TOPICS`, sổ từ, bạn đồng hành nói nhầm và `en_check`).

## Mục tiêu

Bé lớp 1 nắm nhanh và chắc **ít từ** chứ không gặp nhiều từ:
- khoảng **78 từ lõi** chia thành 12 chủ đề;
- mỗi từ được gặp **khoảng 10 lần trở lên**, qua nghe, động tác, chant, truyện lặp mẫu câu, trò chơi và nói.

Nghe và hiểu đi trước, nói theo mẫu đi sau, chữ cái để sang học kỳ 2. Ý chính của báo cáo: **app làm ít hơn sách**. Hiện lớp 1 có khoảng 250 từ, nên việc đầu tiên là thu hẹp và chia chủ đề phần đã có, rồi mới thêm truyện.

## Quyết định (theo đề xuất trong báo cáo, chủ dự án đã đồng ý 2026-12-17)

| Điểm | Quyết định |
|---|---|
| Số chủ đề | 10 chủ đề lõi (1–10) + 2 chủ đề nghe thêm (11–12). Tổng từ lõi dưới 80. |
| Tên chủ đề | Tên riêng của app (bảng ở dưới). Màn của bé **không bao giờ** hiện tên hay số Unit của sách. |
| Khu bố mẹ tra sách | Chỉ ghi tên bộ sách và số Unit (ví dụ "Global Success 1 – Unit 14"), không ghi tên Unit tiếng Anh. |
| Học kỳ | `settings.enTerm` = `'auto'` \| `1` \| `2`. Ở chế độ tự động, tháng 9 đến tháng 1 là học kỳ 1, tháng 2 đến tháng 8 là học kỳ 2. Bố mẹ chỉnh được. |
| Chữ tiếng Anh ở học kỳ 1 | Hiện nhỏ dưới tranh (lớp `en-quiet`). Bố mẹ có công tắc "Hiện chữ tiếng Anh". Không có trò chữ cái. |
| 13 chữ cái (học kỳ 2) | Thứ tự b m h t p n s l c g, rồi f w a. Khung màu riêng có nhãn 🌍, không cùng màn với chữ tiếng Việt. Khi tìm được danh sách chính thức của Bộ thì đối chiếu lại. |
| Bài ghép chữ 3 chữ cái | Chuyển hẳn sang lớp 2. |
| Chính tả theo giọng | Đổi theo `settings.enAccent`: mum/mom, colour/color (danh sách đầy đủ do phiên làm rà trong từ lõi) Lưu một dạng gốc kèm bảng đổi. |
| Chủ đề mầm non "My body" | Đổi tên thành "Head to toes" cho khỏi trùng tên Unit của Smart Start (đã đặt ngay ở Bản B). |
| Giọng (đổi 2026-12-17) | Không còn gói mp3 Kokoro: tiếng Anh đọc bằng giọng AI Piper chạy trong máy (bản 180). Thêm từ, truyện, chant **không phải tạo file giọng**. |
| Áp báo cáo "Giúp trẻ nắm tiếng Anh nhanh" (2026-12-17) | Sổ từ đếm số ngày; "quen rồi" lớp 1 = ~10 lần **và** ≥ 4 ngày. Vòng gặp từ năm bước dùng chung. Truyện tiếng Anh hôm nay trước giờ ngủ. Câu gợi tiếng Việt cạnh mỗi truyện. Tiến bộ chỉ bố mẹ thấy, bỏ cách gọi "Điểm yếu" cho tiếng Anh lớp 1. Sai không có âm báo sai / mặt buồn. |

## Quy tắc chung

Giống kế hoạch Thế giới tiếng Anh:
- Đọc `QUY-TAC.md` trước khi làm.
- Phần thưởng nhẹ nhàng: không chuỗi ngày, không điểm, không phạt.
- Bé tự chọn, có bạn đồng hành dẫn, học xong thì mở thêm thế giới.
- Không chặn giao diện. Mọi thứ chạy trong máy.
- Tên hiện hai thứ tiếng kèm IPA theo giọng đã chọn. Emoji Unicode ≤ 12.
- Nội dung tự làm:
  - không chép bài, audio, tranh, hội thoại, chant hay tên nhân vật của sách giáo khoa;
  - không dùng danh sách từ Cambridge hay Oxford;
  - truyện chỉ dùng nhân vật của app (Gấu, Thỏ, Mèo, Nam, Mai).
- Truyện và chant do AI viết phải chạy `tools/en_check.mjs`, rồi **đưa chủ dự án duyệt nội dung trước khi commit**.
- Không gọi là "bài tập": Bộ yêu cầu không giao bài về nhà cho lớp 1.
- Làm trên nhánh `feat/them-noi-dung`, chỉ stage file của mình. Phần đang có phiên khác sửa mà chưa commit thì chờ.
- Giữ nguyên kiểu xuống dòng CRLF của các file đang dùng CRLF.
- Làm liền Bản C và Bản D, mỗi bản một commit ("Bản N: …"). Chạy toàn bộ test một lần ở cuối. Hỏi trước khi push lên main.
- Báo cáo bằng tiếng Việt.

## 12 chủ đề lớp 1

Từ lõi lấy từ CEFR-J A1. Chant trong báo cáo chỉ là ví dụ, bản thật phải viết lại theo quy trình.

| # | Chủ đề (vi · en) | HK | Từ lõi | Mẫu câu | Chữ (HK2) |
|---|---|---|---|---|---|
| 1 | 👋 Chào nhau nào · Hello, friends! | 1 | hello, hi, goodbye, thank you, yes, no, boy, girl | Hi, I'm Nam. · Goodbye, Mai. | — |
| 2 | 🎒 Cặp sách của mình · My school bag | 1 | book, pen, pencil, bag, ruler, desk, chair | What's this? – It's a pen. · Open your book. | p |
| 3 | 🌈 Cầu vồng · Rainbow colours | 1 | red, blue, yellow, green, pink, orange, black, white | What colour is it? – It's red. · I like blue. | — |
| 4 | 👪 Người thân trong nhà · People I love | 1 | mother, father, brother, sister, baby, grandma, grandpa | This is my mother. · Nice to meet you. | m, f |
| 5 | 🔢 Đếm cùng bé · Count with me | 1 | one … ten | How many? – Three. · I'm six. | t, n, s |
| 6 | 🧸 Hộp đồ chơi · Toy box | 2 | ball, bike, car, doll, kite, teddy bear, train | I have a ball. · I can see a kite. | **b** |
| 7 | 🙂 Từ đầu tới chân · Head to toes | 2 | head, hair, face, eye, ear, nose, mouth, hand | Touch your nose. · This is my hand. | **h** |
| 8 | 🐾 Bạn thú · Animal friends | 2 | cat, dog, fish, bird, duck, monkey, tiger, mouse | It's a cat. · I can see a monkey. | **c**, **t** |
| 9 | 🍎 Món ngon · Yummy food | 2 | apple, banana, cake, milk, egg, rice, water, chicken | I like bananas. · I have an apple. | **w**, **a** |
| 10 | 🏃 Bé vận động · I can move! | 2 | run, jump, swim, sing, dance, walk, fly | I can run. · Can you jump? – Yes! | **s**, **l** |
| 11 | 🏠 Nhà mình · Home, sweet home (nghe thêm) | 2 | house, door, window, bed, table, room | Open the door. · This is my room. | ôn w |
| 12 | 🌳 Ra ngoài chơi · Out we go! (nghe thêm) | 2 | sun, tree, flower, bus, truck, leaf, park | I can see the sun. | ôn s, l |

Các chữ còn lại trong 13 chữ (g, n, p, m, f…) lấy từ ví dụ đã nghe ở học kỳ 1, theo cột "Chữ cái / âm đầu" của báo cáo. Mỗi chữ phải có ít nhất 3 từ bé đã nghe.

## Cấu trúc một chủ đề: các lượt chơi bé tự chọn

Mỗi chủ đề có 6–8 lượt. Mỗi lượt 5–10 phút, gồm 1–3 hoạt động rồi tự kết thúc. Bạn đồng hành gợi ý 2–3 việc qua ba cửa Nghe, Chơi, Nói.

1. **Gặp từ:** 4 từ đầu đi qua **vòng gặp từ năm bước** của Bản B (tranh + tiếng → cử chỉ cố định `gesture` → nói cùng → bạn đồng hành làm mẫu đúng rồi nói nhầm, bé sửa → nhắc lại ở phút cuối). Thang nói lớp 1: chạm → nói cùng → nói sau → tự nói.
2. **Gặp thêm:** 3–4 từ còn lại, cùng vòng năm bước, kèm động tác làm theo lời (TPR).
3. **Chant:** hát kèm động tác cùng bạn nhảy (dùng lại phần 💃 Nhảy cùng bạn và nhạc của Studio). Âm cuối và -s rơi vào phách (cats, bags, books); có một chỗ bạn nhảy dừng để bé điền từ. Không chấm điểm.
4. **Truyện:** 4–6 trang, mỗi trang một câu, lặp mẫu câu của chủ đề ít nhất 3 lần. Chữ sáng theo giọng đọc, có nút nghe lại và nút xem nghĩa tiếng Việt, 1–2 câu gợi tiếng Việt cho bố mẹ (có một câu cố tình nói sai). Cùng một truyện được gợi ý lại 3–5 ngày và vào "Truyện tiếng Anh hôm nay" của Giờ đi ngủ.
5. **Chơi:** tìm trong cảnh; Nghe và đưa lọc theo từ của chủ đề; bạn đồng hành nói nhầm để bé sửa.
6. **Nói:** thẻ Studio với 3 từ và 1 mẫu câu, nghe mẫu rồi nghe lại giọng mình.
7. **Chữ cái** (chỉ học kỳ 2): nghe âm đầu rồi chọn tranh, và tô chữ.

Gợi ý ưu tiên lượt nào giúp các từ ít lần gặp (theo sổ từ của Bản B) được gặp thêm. Không bắt đi theo thứ tự.
- **Ôn xen kẽ:** mỗi lượt của chủ đề mới có 1–2 từ của hai chủ đề trước. Cứ vài ngày có một lượt "Ôn vui" ngắn, lấy các từ có **ít ngày gặp** nhất và tỉ lệ chọn đúng lần đầu thấp; giữ tỉ lệ đúng của lượt ôn quanh 80–90%.
- **Chủ đề "quen rồi"** khi phần lớn từ đã gặp khoảng 10 lần trong ít nhất 4 ngày. Lúc đó khu Thế giới có thêm một cảnh nhỏ, ví dụ một bạn thú đi lại hay một gian hàng. Không có popup, không có rương.

---

## Bản C: Lớp 1 học kỳ 1

C1. **Kho chủ đề.**
- Thêm chủ đề 1–5 vào `EN_TOPICS` (`js/english-world.js`), theo mẫu trong phần kỹ thuật của báo cáo. Mỗi chủ đề có các trường: `lv:1`, `term`, `words`, `patterns`, `letter`, `story`, `chant`, `rhymes`, `recycle`, `ref` (chỉ hiện ở khu bố mẹ), `tips`.
- Chủ đề mầm non có trường `from` để nối sang lớp 1 (Animals → chủ đề 8, Colors → chủ đề 3).

C2. **Thu hẹp phần đã có** (`js/english.js`):
- `ENG[1]` (khoảng dòng 1443) và `ENG1_X` (khoảng dòng 229) chuyển sang các hàm sinh câu theo chủ đề. Các hàm này lấy từ `EN_TOPICS` lọc `lv===1`, dùng cho các chủ đề đã mở, ưu tiên từ ít lần gặp.
- Quần áo, cảm xúc, hình khối thì để ôn hoặc chuyển sang lớp 2.
- `ENG_TASKS[1]` (khoảng dòng 1485): chuyển `eSpell` (ghép chữ) sang `ENG_TASKS[2]`.
- Lời cô giáo ("Sit down, please!"…) đổi thành trò TPR có động tác. Bỏ "Write your name" ở học kỳ 1.
- Câu chữ cái `letterQ` chỉ có ở học kỳ 2 với lớp 1. Nếu bản sửa X–Fox chưa làm, áp quy tắc loại mục có chữ đầu của từ khác chữ cái cho mọi lớp.
- Không sửa thẳng `LETTERS_EN` cho lớp 1. Dùng mảng riêng `EN_G1_LETTERS` (làm ở Bản D).

C3. **Từ điển và giọng:**
- Thêm vào `EN_RAW` các từ còn thiếu: hi, head, jump, desk, doll, kite, toy, boat, insect. Mỗi từ có nghĩa, IPA Anh-Mỹ và IPA Anh-Anh.
- Thêm bảng chính tả theo giọng (mum/mom, colour/color).
- ~~Chạy lại công cụ tạo giọng Kokoro~~ – không cần nữa (giọng AI đọc mọi câu). Từ mới thêm vào EN_RAW thì chạy lại `tools/ipa_us.mjs`.
- Mẫu câu dạng **khung có chỗ trống** (trường `frame`, ví dụ "I like ___." với 4 hình để chạm).

C4. **Nội dung mới cho chủ đề 1–5:**
- 5 truyện và 5 chant do AI viết, kiểm bằng `en_check`.
- Mỗi chủ đề có câu cho bạn đồng hành nói nhầm (ví dụ cầm bút chì mà nói "It's a ruler!").
- Gắn đồng dao đã có: "One, Two, Buckle My Shoe" vào chủ đề Đếm.

C5. **Nói trong Studio:**
- Thẻ Bé nói tiếng Anh cho lớp 1 lấy 3 từ và 1 mẫu câu của chủ đề đang chọn, thay cho 6 câu chung.
- "Cùng nói nào!" là bậc đầu của **mỗi từ mới** (cờ `studioEnTogether` không còn giới hạn một lần – đã bỏ ở Bản B). Nới giới hạn "Nghe lại" 2 lần cho lớp 1.
- Thêm nhánh lớp 1 trong `studio-plan.js`, giống `enTopics()` của mầm non.

C6. **Nghe và đưa:** `js/fetch.js` nhận danh sách từ từ ngoài (từ của chủ đề) cho các cảnh `bag`, `toys`, `farm`, `lunch`, `house` khi mở từ khu Thế giới.

C7. **Học kỳ và chữ:**
- Thêm `settings.enTerm`.
- Học kỳ 1 thì thẻ từ dùng lớp `en-quiet` (chữ nhỏ).
- Trang bố mẹ có mục chọn học kỳ và công tắc "Hiện chữ tiếng Anh".

C8. **`en_check`:**
- Thêm danh sách lớp 1: từ lõi của 12 chủ đề, từ chức năng A1, tên nhân vật của app.
- Truyện của chủ đề 1–10 không được có từ ngoài danh sách. Mỗi câu không quá 6–7 từ, mỗi trang một câu, mẫu câu của chủ đề xuất hiện ít nhất 3 lần.
- Danh sách CEFR-J để trong `tools/data/cefrj/` (đã có từ Bản B), kèm dòng trích dẫn bắt buộc: "The CEFR-J Wordlist Version 1.5. Compiled by Yukio Tono, Tokyo University of Foreign Studies".

**Test Bản C** (`english-g1`):
- Hồ sơ lớp 1 chỉ gặp từ lõi và từ ôn.
- Học kỳ 1 (`enTerm=1`) không có câu chữ cái. Không còn bài ghép chữ ở lớp 1, bài này đã có ở lớp 2.
- 5 chủ đề có truyện, chant và ít nhất 2 mẫu câu.
- Thẻ Studio lớp 1 lấy đúng từ của chủ đề.
- `en_check` không báo lỗi.
- Đổi giọng thì mum/mom và colour/color đổi theo.
- `ref` không hiện ở màn nào ngoài khu bố mẹ.

---

## Bản D: Lớp 1 học kỳ 2

D1. **Chủ đề 6–12:**
- Thêm vào `EN_TOPICS`, kèm 7 truyện, 5 chant (chủ đề 11–12 chỉ có truyện) và câu cho bạn đồng hành nói nhầm.
- Gắn đồng dao đã có: Pat-a-Cake vào Món ngon, Row Your Boat vào Vận động, Twinkle và Rain, Rain vào Ra ngoài chơi.
- Truyện chủ đề 6–10 dùng lại 1–2 từ của học kỳ 1.

D2. **Chữ cái:**
- Thêm mảng `EN_G1_LETTERS` gồm 13 chữ. Mỗi chữ có âm đầu và ít nhất 3 từ ví dụ đã nghe ở học kỳ 1.
- Hai trò:
  - "Nghe âm đầu, chọn tranh", dựng bằng `fmt:'find'` sẵn có;
  - tô chữ, dùng lại `js/trace.js`.
- Tên chữ (bee, see…) chỉ có trong bài hát bảng chữ cái.
- Khung màu chàm nhạt có nhãn 🌍. Không bao giờ cùng màn với chữ tiếng Việt.
- Chỉ bật khi học kỳ là 2. Không đánh vần, không chính tả.

D3. **Ôn vui:** lượt ngắn lấy các từ có ít ngày gặp nhất trong sổ từ (rồi tỉ lệ đúng lần đầu thấp), cách vài ngày một lần, do bạn đồng hành gợi ý. Không nhắc, không đếm ngày.

D4. **Khu bố mẹ:**
- **"10 phút cùng con"** cho mỗi chủ đề, năm bước bằng tiếng Việt:
  1. bấm nghe truyện;
  2. hỏi con theo câu gợi có sẵn (chỉ 1–2 câu);
  3. chơi một trò động tác với đồ thật trong nhà, có nút phát mẫu;
  4. để con dạy lại bố mẹ một từ, có một câu "bố mẹ cố tình nói sai để con sửa";
  5. khen cụ thể, không sửa phát âm.
- Ghi "nếu cả nhà rảnh". Không có chữ "bài tập", không nhắc giờ.
- **"Con đang học Unit mấy ở trường?"**: chọn bộ sách (Global Success 1 hoặc i-Learn Smart Start 1) và số Unit. App đưa chủ đề tương ứng lên đầu danh sách gợi ý, không khoá chủ đề khác. Dữ liệu đối chiếu lấy từ bảng tra trong báo cáo.
- **"Con đã quen"** (sổ từ của Bản B) nhóm theo chủ đề lớp 1, kèm khoảnh khắc làm được và một gợi ý mỗi tuần; tiếng Anh lớp 1 không dùng cách gọi "Điểm yếu".

D6. **Cặp âm** (trò nhỏ): nghe rồi chạm một hay nhiều (cat/cats, book/books, pen/pens), dựng bằng `fmt:'find'`, trường `minimal` trong chủ đề. Không cần nhận dạng giọng.

D5. **Mở thêm thế giới:** mỗi chủ đề "quen rồi" thì khu Thế giới tiếng Anh có thêm một cảnh nhỏ: đồ chơi đi lại, bạn thú, gian hàng… Vẽ bằng code, nhẹ nhàng, không có popup.

**Test Bản D** (bổ sung vào `english-g1`):
- Chữ cái chỉ có khi `enTerm=2`. Mỗi chữ có ít nhất 3 từ đã có trong chủ đề học kỳ 1.
- Màn chữ tiếng Anh không có ô chữ tiếng Việt.
- 12 chủ đề đều có truyện. Chủ đề 1–10 có chant.
- Chọn Unit sách thì chủ đề tương ứng lên đầu danh sách.
- Emoji của 12 chủ đề (👋 🎒 🌈 👪 🔢 🧸 🙂 🐾 🍎 🏃 🏠 🌳) qua test emoji-old-ipad.
- Vừa khung trên iPad, iPhone dọc và iPhone ngang.

---

## Đo sau khi xong (ghi vào báo cáo)

- Tổng số từ khác nhau bé lớp 1 gặp trong ngân hàng: mục tiêu khoảng 78 từ lõi cộng từ ôn, không còn khoảng 250.
- Sau 2–3 tuần các bé ở nhà dùng: đọc sổ từ xem phần lớn từ lõi có đạt khoảng 10 lần gặp không.
- Bé có tự quay lại chủ đề lớp 1 mà không cần nhắc không: quan sát, chưa dùng số liệu GoatCounter.
- Số ngày gặp mỗi từ lõi; tỉ lệ chọn đúng ngay lần đầu ở từ chưa gặp hôm đó (mục tiêu 80–90%).
- Kiểm 12 từ lõi bằng trò chỉ tranh do bố mẹ làm ở tuần 0 và tuần 3; so từ có trong truyện Giờ đi ngủ với từ không có.

## Còn phải kiểm (không chặn việc làm)

- Danh sách 13 chữ chính thức trong chương trình làm quen tiếng Anh lớp 1–2 (TT 32/2018).
- Nguyên văn TT 101/2026: có yêu cầu cần đạt mới cho lớp 1–2 không.
- Phụ lục QĐ 3588.
- Mẫu câu của các Unit Global Success còn thiếu, để bảng tra trong khu bố mẹ đúng.
