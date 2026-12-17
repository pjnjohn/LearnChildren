# Soát nội dung tiếng Anh (2026-12-18)

Phạm vi: `js/english.js` (toàn bộ, kể cả từ điển `EN_RAW` và hàm tra `enLookup`), `js/english-ipa-us.js`, `js/english-world.js`, `js/english-scene.js`, `js/en-scenes/*.js`, `js/en-phonics.js`, `js/stories-en.js`, lời tiếng Anh trong `js/stories*.js`, tên nước tiếng Anh trong `js/flags.js`, tên song ngữ trong `js/data.js`. Chỉ đọc, không sửa file nào của app.

## 1. Tóm tắt

- **Có 81 lỗi mới** (bảng đánh số tới 83, trong đó dòng 37 và 38 là ghi chú), sau khi đã gộp các lỗi trùng giữa các phần soát. Không lỗi nào có trong các kế hoạch hiện có (đã tìm theo từ khoá ở mục 5).
- **Chia theo mức:**
  - Mức 1, dạy sai tiếng Anh: 17 lỗi.
  - Mức 2, có hai đáp án đúng hoặc không có đáp án đúng: 20 lỗi.
  - Mức 3, IPA sai: 9 lỗi.
  - Mức 4, không tự nhiên hoặc sai quy tắc dự án: 28 lỗi.
  - Mức 5, lặp lớp: 7 nhóm.
- **Bốn lỗi nặng nhất:**
  1. **Hàm tra từ `enLookup` cắt đuôi sai** nên hiện nghĩa sai: `uses`, `used`, `using` hiện nghĩa "chúng tôi" (từ "us"); `hates` hiện "cái mũ"; `notes` hiện "không"; `ones` hiện "trên"; `as` hiện "một"; `fires` hiện "cây linh sam". IPA đi kèm cũng sai, ví dụ "used to" ra /ʌst tuː/. Bé thấy phiên âm ngay dưới câu, và thấy nghĩa khi bấm "Nghĩa".
  2. **IPA Anh-Mỹ (giọng mặc định) lấy cách đọc đầu tiên trong CMUdict** nên sai ở các từ đồng tự khác âm: read hiện /red/, close hiện /kloʊs/, live hiện /laɪv/, use hiện /juːs/, bow (cái nơ) hiện /baʊ/, excuse hiện /…kjuːs/, subject hiện /səbˈdʒekt/. Dạng suy ra cũng sai theo: reads, reading, closed, closing.
  3. **Câu ghép tự động sai ngữ pháp:**
     - "Enjoy your some bread!", "Enjoy your an egg!"
     - "How much is the noodles?"
     - "This is run!"
     - Động từ cần tân ngữ mà không có: "He has every day.", "Yesterday, I had."
     - Động từ trạng thái chia tiếp diễn: "Look! The baby is knowing."
  4. **Mầm non thấy và nghe số nhiều sai chính tả:** `strawberrys`, `peachs`, `cherriess`.
- **Lớp 12 lặp lớp dưới:**
  - Khoảng 50 % câu lớp 12 trùng câu lớp ≤ 10: 125 trên 252 câu khác nhau, tức 49,6 %, khi tắt phần Mở rộng.
  - WORDFORM trùng 8/8 câu, có từ lớp 10.
  - GERUND trùng 6/6 câu, có từ **lớp 8**, tức lặp nguyên bốn lớp.
- **Phần IPA Anh-Anh viết tay trong `EN_RAW` (882 từ) rất tốt.** Đã soát toàn bộ 482 từ của mầm non – lớp 3 và mẫu ngẫu nhiên 220 từ còn lại: không thấy từ Anh-Anh nào sai. Lỗi IPA chỉ nằm ở phần Anh-Mỹ sinh tự động và ở các dạng suy ra.

## 2. Cách làm

- **Lấy mẫu:**
  - Nạp toàn app bằng node vm (dùng lại bộ nạp `scratchpad/audit/load.js`) với `settings.enExtra=true`.
  - Mỗi hàm sinh của `ENG[mn…12]` và `ENG_TASKS` chạy 5.000 lượt, được 150.035 câu khác nhau.
  - Tự động kiểm ba điều: đáp án có nằm trong phương án không; phương án có trùng nhau không; cùng câu hỏi mà khác đáp án.
  - Kết quả: không có lỗi "đáp án không có trong phương án". Các trường hợp "khác đáp án" chỉ do tranh khác nhau (màu sắc), không phải lỗi.
- **Kiểm chính tả:** tách từ mọi chuỗi tiếng Anh rồi so với CMUdict (`tools/cache/cmudict.dict`). Có 79 từ lạ; phần lớn là tên riêng, chính tả Anh-Anh hoặc từ mới (chatbot, smartwatch). Lỗi thật là các phương án nhiễu không có thật (mục 3, mức 4).
- **IPA:**
  - (a) Kiểm định dạng cả 882 dòng `EN_RAW`: ký hiệu hợp lệ, không có r sau nguyên âm hay ɚ/oʊ trong giọng Anh, từ nhiều âm tiết đều có dấu nhấn. Cả 882 dòng đạt.
  - (b) So từng từ Anh-Anh với Anh-Mỹ của `english-ipa-us.js` (khung phụ âm, số âm tiết, vị trí nhấn) được 109 dòng lệch. Tôi xem từng dòng: phần lớn là khác biệt hợp lệ giữa hai giọng (âm tiết /l̩/, /n̩/; new /njuː/ – /nuː/), số còn lại ghi ở mục 3.
  - (c) Đọc soát toàn bộ 482 từ xuất hiện ở mầm non – lớp 3 (cả hai giọng), và 220 từ chọn ngẫu nhiên (seed 7) trong 459 từ còn lại.
  - (d) So các dạng suy ra (-s, -es, -ing, -ed, -er, -est) của 375 từ với CMUdict được 42 dòng lệch (mục 3, lỗi 1–2).
  - **Chưa kiểm chứng trực tiếp:** đối chiếu IPA dựa trên phiên âm Cambridge/Oxford Learner's tôi nắm được và trên chính các biến thể của CMUdict. Tôi **chưa mở từng trang từ điển**. Link Cambridge trong bảng để chủ dự án bấm kiểm lại.
- **Đọc soát nội dung:** đọc toàn bộ mã nguồn các file trong phạm vi, chia bốn phần chạy song song, đối chiếu với mẫu sinh. Riêng các câu ghép tự động thì kiểm trên mẫu thật.
- **Đo lặp lớp:** 3.000 lượt mỗi hàm của lớp 6–12, khoá so sánh là câu hỏi + đáp án.

## 3. Bảng lỗi mới

Mức: 1 = dạy sai tiếng Anh · 2 = hai đáp án đúng hoặc không có đáp án đúng · 3 = IPA sai · 4 = không tự nhiên, hoặc sai quy tắc dự án · 5 = lặp lớp.
Đợt đề xuất: LINT nếu dùng chung nhiều lớp hoặc là bộ máy chung. Còn lại theo kế hoạch của lớp: TA1 (Thế giới tiếng Anh: mầm non, lớp 1), F0 (lớp 2), H0 (lớp 3), J0 (lớp 4), N0 (lớp 5), L0 (lớp 6–7), P0 (lớp 8–9), R0 (lớp 10–12).
"(chưa chắc)" = cần chủ dự án hoặc người dạy tiếng Anh xem lại.

### Mức 1: dạy sai tiếng Anh

| # | file:dòng | Hiện tại | Vì sao sai | Sửa thành | Nguồn | Đợt |
|---|---|---|---|---|---|---|
| 1 | js/english.js:2493–2496 (`enLookup`, đuôi -es/-s/-ing/-ed) | Thử gốc ngắn trước nên `uses/used/using` khớp vào `us` (dòng 2395); `hates`→`hat`, `notes`→`not`, `ones`→`on`, `fires`→`fir`, `as`→`a` (chưa có `as` trong EN_RAW). Hiện nghĩa: "chúng tôi", "cái mũ", "không", "trên", "cây linh sam", "một". IPA: /ʌst/, /hæts/, /nɒts/, /ɒnz/, /fɜːz/ | Bé lớp 7–12 thấy "used to /ʌst tuː/ = chúng tôi"; "She hates ___" = "cái mũ" | Thêm thẳng vào EN_RAW: as, uses, used, using, hates, notes, ones, fires (kèm IPA, nghĩa). Trong `enLookup`, với -es/-ed/-ing thì thử `gốc+e` trước `gốc` khi gốc kết thúc bằng phụ âm, và không cắt về từ ≤ 2 chữ (us, on, a) | CMUdict: used /juːzd/, uses /juːsɪz/; https://dictionary.cambridge.org/dictionary/english/used-to | LINT |
| 2 | js/english.js:2493–2496 (như trên) | Các dạng suy ra khác nghĩa từ gốc: ringing = "chiếc nhẫn", seconds = "thứ hai" (câu "in seconds"), news = "mới", gifted = "món quà", boxing = "cái hộp", dressing = "váy", nursing = "y tá", breaking = "giờ ra chơi", gardening = "khu vườn", opposites = "đối diện", dropped = "giọt" | Nghĩa tiếng Việt sai (danh từ thay cho động từ, hoặc khác hẳn nghĩa) | Thêm dòng riêng vào EN_RAW cho news, seconds, ringing…; hoặc chỉ cho suy ra -ing/-ed khi gốc là động từ (thêm cột loại từ, hay danh sách động từ như EN_ADJ) | – | LINT |
| 3 | js/english.js:1553 (ENG_TASKS.mn "Find them all") | `F[3]+'s'` → `strawberrys`, `peachs`, `cherriess` (chạy thật thấy cả ba), vừa hiện chữ vừa đọc | Sai chính tả số nhiều ngay ở mầm non | Thêm cột số nhiều cho FRUITS, hoặc hàm `enPl` (-y→-ies, -ch/-sh/-s/-x→-es, `cherries` giữ nguyên) | – | TA1 |
| 4 | js/english.js:356–357 (`tableQ` replies) | "Here you are. Enjoy your ${w}!" với w = "some bread", "an egg" → "Enjoy your some bread!", "Enjoy your an egg!" | Không dùng your cùng some/a/an. Cáo đọc to câu này | Lưu danh từ trần: "Enjoy your bread!", hoặc chỉ "Here you are. Enjoy!" | – | H0 |
| 5 | js/english.js:436 (`foodQ4` k=1) | "How much is the noodles?" (câu hỏi và giọng đọc) | noodles là số nhiều, phải dùng are | "How much are the noodles?": thêm cờ số nhiều vào EN_FOOD4 | – | J0 |
| 6 | js/english-world.js:334 (`enwSay`) + :258 (g1-move) | "This is " + w[2] với w[2] = run, jump, swim, sing, dance, walk, fly → "This is run!" | Động từ không đứng sau "This is" | w[2] của g1-move đổi thành câu có dấu chấm "I can run!"… (enwSay sẽ dùng nguyên câu) | – | TA1 |
| 7 | js/english.js:61–62 (`presentSimple4`) | Ghép ngẫu nhiên "S ___ (v) every day." với have/make/do/wash/watch/write/visit → đáp án "He has every day.", "They make every day." | Ngoại động từ thiếu tân ngữ thì không thành câu | Dùng cụm có tân ngữ (have breakfast, do homework, watch TV…) như EN_ROUTINE | – | J0 |
| 8 | js/english.js:65–66 (`pastSimple5`) | "Yesterday, I ___ (have).", "Last week, she ___ (buy)." | Như trên | Thêm tân ngữ cho từng động từ (bought a kite, had a party) | – | N0 |
| 9 | js/english.js:67–68 (`presentCont5`) | "Look! The baby ___ (teach / have / take)" → "is teaching", "is having" | Thiếu tân ngữ, vô lý | Câu soạn sẵn theo từng động từ, như ORDER5 | – | N0 |
| 10 | js/english.js:72–73 (`presentSimple`) | "They ___ (have) every day.", "You ___ (know) every day.", "The dog ___ (write/teach) every day." | Thiếu tân ngữ; know không đi với every day; chó viết, chó dạy học | Câu soạn sẵn có tân ngữ, chủ ngữ hợp lý; bỏ "The dog" với động từ chỉ người | – | L0 |
| 11 | js/english.js:74–75 (`presentCont`) | Đáp án "is knowing", "are knowing", "am having", "am seeing" | know là động từ trạng thái, không chia tiếp diễn; have/see thiếu tân ngữ | Loại know, have, see, think, win, leave, break, choose; chỉ giữ động từ không cần tân ngữ, hoặc viết câu đủ | Cambridge Grammar "State verbs": https://dictionary.cambridge.org/grammar/british-grammar/state-verbs | L0 |
| 12 | js/english.js:78–79 (`presentPerfect`) | "She has just ___ (know)" → known; "I have just ___ (have)" → had | "has just known" sai nghĩa; "have just had" cụt câu | Bỏ know, think, have, sleep, sit, win, hoặc soạn câu có tân ngữ | – | P0 |
| 13 | js/english.js:1304 | "___ in 2015, the Paris Agreement…" → Signed | Sai sự thật: hiệp định được thông qua (adopted) ngày 12/12/2015, đến 22/4/2016 mới mở cho ký | "Adopted in 2015, …" (nhiễu: Adopting, Adopt, To adopt) | https://unfccc.int/process-and-meetings/the-paris-agreement | R0 |
| 14 | js/english.js:1373 | "The giant panda is an ___ species." → endangered | Đã cũ: năm 2016 IUCN hạ gấu trúc xuống "Vulnerable" | Đổi con vật: "The saola is…" (sao la), đổi emoji cho khớp | https://www.iucnredlist.org/species/712/121745669 | R0 |
| 15 | js/stories-princess.js:94 | "The prince said: A witch had turned him into a frog." | Lẫn lời trực tiếp với lời gián tiếp | "The prince said: A witch turned me into a frog." hoặc "…said that a witch had turned him…" | – | LINT (truyện) |
| 16 | js/english.js:2481, 2498 (`EN_ADJ`, đuôi -er) | younger → /jʌŋə/, stronger → /strɒŋə/ (cả hai giọng) | Thiếu /ɡ/: young /jʌŋ/ nhưng younger /ˈjʌŋɡə/; long, strong cũng vậy. Bé học đọc sai | Thêm thẳng younger, youngest, stronger, strongest, longer, longest vào EN_RAW | https://dictionary.cambridge.org/dictionary/english/younger | LINT |
| 17 | js/english.js:98–101 (`PASSIVE`) | "This sandwich ___ (eat) every week." → is eaten; "This window ___ (break) every week." | Ngữ pháp đúng nhưng nghĩa vô lý (cùng một cái bánh, mỗi tuần) | Danh từ số ít chỉ đi với "yesterday"; "every week" dùng số nhiều hoặc việc lặp lại được ("This room is cleaned every week") | – | LINT (lớp 9 Mở rộng, 10, 12) |

### Mức 2: hai đáp án đúng hoặc không có đáp án đúng

| # | file:dòng | Hiện tại | Vì sao sai | Sửa thành | Nguồn | Đợt |
|---|---|---|---|---|---|---|
| 18 | js/english.js:767 | "This sign means you ___ park here." → can't, kèm 🅿️ | 🅿️ là biển *được* đỗ xe: tranh nói ngược đáp án | Đổi hình 🚫, hoặc đáp án "can" | – | L0 |
| 19 | js/english.js:187 (`MODALS`) | "___ I open the window? It's hot." → May; nhiễu có Should | "Should I open the window?" cũng đúng, tự nhiên | Nhiễu Should đổi thành Do hoặc Am | – | LINT |
| 20 | js/english.js:164–165 (`MAKEDO`) | "___ exercise" → do; "___ a decision" → make; nhiễu có take | "take exercise", "take a decision" là cụm chuẩn Anh-Anh | Bỏ take khỏi nhiễu hai câu này | https://www.oxfordlearnersdictionaries.com/definition/english/exercise_1 | LINT |
| 21 | js/english.js:121 (`SYN`) | "big": đáp án large, nhiễu có thể là huge (cặp enormous–huge) | huge cũng gần nghĩa big | Không cho cặp cùng trường nghĩa làm nhiễu của nhau (đổi enormous–huge thành tiny–small) (chưa chắc) | – | LINT |
| 22 | js/english.js:122 (`ANT`) | "old": đáp án young, nhiễu có thể là modern; cặp open–close | old building ↔ modern building; open (tính từ) ↔ closed | "old (person)", hoặc tách ancient/modern; open–shut, hoặc ghi "(verb)" (chưa chắc) | – | LINT |
| 23 | js/english.js:172 (`ADJPREP`) | "tired ___ waiting" → of; nhiễu from | "tired from waiting" cũng có (khác nghĩa) (chưa chắc) | Nhiễu from đổi thành at | – | LINT |
| 24 | js/english.js:136–140 (`REPORTED`) + :936–939, :1219 | "He said that global warming ___ a serious problem." → was, nhiễu có is; các câu "he ___ call me" (nhiễu will), "she ___ tired" (nhiễu is) | Điều còn đúng lúc thuật lại thì không lùi thì cũng đúng (Swan, *Practical English Usage*) | Dùng câu chỉ đúng lúc nói ("The river is very dirty today" → was … that day), hoặc thêm "(yesterday)" | Cambridge Grammar "Reported speech": https://dictionary.cambridge.org/grammar/british-grammar/reported-speech | LINT |
| 25 | js/english.js:576 | "My brother ___ judo on Saturday mornings." → does; nhiễu studies, has | "studies judo", "has judo" cũng dùng được | Nhiễu: goes, makes, is | – | L0 |
| 26 | js/english.js:916 | "While she ___, the storm hit the village." → was sleeping; nhiễu slept | "While she slept, …" cũng đúng | Nhiễu: has slept | – | P0 |
| 27 | js/english.js:609 | "Go ___ the bridge…" → across; nhiễu under | "Go under the bridge" có nghĩa (chưa chắc) | Nhiễu: at / of | – | L0 |
| 28 | js/english.js:1087 | "He suggested that we ___ a new printer." → should buy; nhiễu bought | Anh-Anh thân mật chấp nhận "suggested that we bought" (chưa chắc) | Nhiễu: will buy | – | P0 |
| 29 | js/english.js:1408 | "He can play ___ guitar very well." → the; nhiễu "(no article)" | Anh-Mỹ (giọng mặc định) hay nói "play guitar" (chưa chắc: SGK dạy "the") | Bỏ "(no article)" khỏi nhiễu, thay bằng some | – | R0 |
| 30 | js/english.js:338 (`EN_JOB`) | ['👨‍✈️','driver'] cùng bộ với ['👩‍✈️','pilot'] | 👨‍✈️ là phi công, nên "He's a pilot." làm nhiễu lại đúng theo tranh | driver dùng 🚕/🚌 | – | H0 |
| 31 | js/english.js:421–423 (`lookQ`) | Luôn hỏi "What does **she** look like?" kể cả với 👴, 👦; "is friendly", "has round eyes" không nhìn ra được từ emoji | Đại từ sai; có câu không suy ra được đáp án | Đại từ theo tranh; bỏ friendly, round eyes | – | J0 |
| 32 | js/english.js:365–368 (`zooQ`) | 🦒 → "It's eating leaves."; nhiễu có thể là "It's eating." (của gấu) | Cả hai đều đúng; emoji tĩnh không cho thấy hành động | Gấu đổi thành "catching fish", hoặc lọc nhiễu | – | H0 |
| 33 | js/english-world.js:323 / :326 | 👧 vừa là "sister" (chữ s) vừa là "girl" (chữ g) | Phương án có hai tranh giống hệt nhau, một đúng một sai (chạy thử: 0,32 % số câu của eg1Letter) | Bỏ sister khỏi chữ s, và lọc emoji trùng trong eg1Letter (english.js:275) và lfind (english-world.js:449) | – | TA1 |
| 34 | js/english-world.js:318 / :326 | 👋 vừa là "hello" (h) vừa là "goodbye" (g) | Như trên | Chữ g bỏ goodbye, hoặc dùng 🚶 | – | TA1 |
| 35 | js/english-world.js:94 | Cặp "một hay nhiều": ['📚','book','books'] | 📚 đã là chồng sách, nên tranh "một" cũng là nhiều | Dùng 📕 cho book | – | TA1 |
| 36 | js/english-world.js:175–177 | ['🔷','kite'] | 🔷 = "diamond" ở EN_SHAPES (english.js:201): một hình hai tên | Vẽ diều SVG (🪁 là Unicode 12, chưa chắc iPad cũ hiện) | – | TA1 |
| 37 | js/english.js:1575 (ENG_TASKS lớp 4 nối nghĩa) | do và make đều nghĩa "làm" | Có thể thành hai cách nối đúng. **Đã kiểm: `fMatch` chặn hai ô trùng nghĩa (formats.js:428)** nên hiện không lỗi; chỉ ghi để không gỡ chặn này | – | – | – |
| 38 | js/english.js:31 (`AN_WORDS`, A_WORDS) | Không lỗi hiện tại. Ghi lại vì giỏ a/an dùng `/^[aeiou]/` (aOrAn :231): thêm từ như "hour", "uniform", "university" sẽ ra sai | Nguy cơ | Lint a/an có danh sách ngoại lệ (mục 4) | – | LINT |
| 39 | js/english.js:762 so với :186 | Lớp 7: "You ___ wear a helmet when you ride a motorbike." → should; MODALS: cùng câu → must | Ở Việt Nam đội mũ là luật; hai câu cho hai đáp án khác nhau | Lớp 7 đổi thành xe đạp (should), hoặc đáp án must | Luật GTĐB 2008, Đ.30 | L0 |

### Mức 3: IPA sai

| # | file:dòng | Hiện tại | Vì sao sai | Sửa thành | Nguồn | Đợt |
|---|---|---|---|---|---|---|
| 40 | js/english-ipa-us.js (sinh từ tools/ipa_us.mjs:28 "lấy cách đọc đầu tiên") | read /red/, close /kloʊs/, live /laɪv/, use /juːs/, bow /baʊ/, excuse /ɪksˈkjuːs/, subject /səbˈdʒekt/ | CMUdict có cả hai cách đọc (read(2) R IY1 D, close(2) …Z, live(2) L IH1 V, use(2) …Z, bow(2) B OW1, excuse(2) …Z, subject(2) S AH1 B…), nhưng công cụ lấy cách thứ nhất, ngược nghĩa ghi trong EN_RAW ("đọc", "đóng", "sống", "dùng", "cái nơ", "xin lỗi", "môn học"). Lan sang dạng suy ra: reads /redz/, reading /redɪŋ/, closed /kloʊst/, closing /kloʊsɪŋ/ | read /riːd/, close /kloʊz/, live /lɪv/, use /juːz/, bow /boʊ/, excuse /ɪkˈskjuːz/, subject /ˈsʌbdʒɪkt/. Sửa gốc: ipa_us.mjs chọn biến thể CMU gần IPA Anh-Anh nhất (cùng khung phụ âm và vị trí nhấn), và thêm các từ này vào FIX | https://dictionary.cambridge.org/dictionary/english/read · …/close · …/live · …/use · …/bow · …/excuse · …/subject | LINT |
| 41 | js/english-ipa-us.js | thirteen /ˈθɝːˈtiːn/, fourteen /ˈfɔːrˈtiːn/, seventeen /ˈsevənˈtiːn/, nineteen /ˈnaɪnˈtiːn/, lemonade /ˈleməˈneɪd/ | Hai dấu nhấn chính trong một từ (CMU ghi hai âm tiết nhấn 1) | /ˌθɝːˈtiːn/, /ˌfɔːrˈtiːn/, /ˌsevənˈtiːn/, /ˌnaɪnˈtiːn/, /ˌleməˈneɪd/: âm tiết nhấn 1 đứng trước đổi thành ˌ | https://dictionary.cambridge.org/dictionary/english/thirteen | LINT |
| 42 | js/english-ipa-us.js | thirty /ˈθɝːdiː/, library /ˈlaɪbreriː/ | Viết âm vỗ thành d (dạy bé đọc "thơ-đi") và iː dài ở âm tiết không nhấn | /ˈθɝːti/ (Cambridge ghi /ˈθɝː.t̬i/), /ˈlaɪbreri/ | https://dictionary.cambridge.org/dictionary/english/thirty | LINT |
| 43 | js/english-ipa-us.js | kilometre /ˌkɪˈlɔːmʌtɚ/ | Hai dấu nhấn chồng nhau, nguyên âm sai | /kɪˈlɑːmətɚ/ hoặc /ˈkɪləˌmiːtɚ/ | https://dictionary.cambridge.org/dictionary/english/kilometre | LINT |
| 44 | js/english-ipa-us.js | sometimes /səmˈtaɪmz/, email /iˈmeɪl/, carousel /ˈkerəsel/ (chưa chắc) | Sai vị trí nhấn (CMU lấy biến thể hiếm) | /ˈsʌmtaɪmz/, /ˈiːmeɪl/, /ˌkerəˈsel/ | https://dictionary.cambridge.org/dictionary/english/sometimes · …/email | LINT |
| 45 | js/english-ipa-us.js | giraffe /dʒɚˈæf/ | Âm r bị nuốt vào ɚ nên tách âm tiết sai ("ˈæf") | /dʒəˈræf/ | https://dictionary.cambridge.org/dictionary/english/giraffe | LINT |
| 46 | js/english.js:2498–2497 (`enLookup` -er/-est) khi chọn giọng Mỹ | bigger /bɪɡə/, taller /tɔːlə/, older /oʊldə/… | Đuôi -er luôn thêm 'ə' kể cả giọng Mỹ (phải là ɚ); -est 'ɪst' thì chấp nhận được | Giọng Mỹ thêm 'ɚ' | https://dictionary.cambridge.org/dictionary/english/bigger | LINT |
| 47 | js/en-phonics.js:38 (th) + :30 (bước 7) | th luôn đọc /θ/ nhưng bước 7 có "this" (/ð/) | Bé ghép "this" bằng âm vô thanh | Bỏ "this" khỏi words bước 7, hoặc tách /ð/ | – | F0 |
| 48 | js/en-phonics.js:38 (o) | o cố định /ɑ/ (Anh-Mỹ) | Chọn giọng Anh-Anh thì hot, dog là /ɒ/ (chưa chắc Piper UK đọc ɒ ổn) | Đổi theo enAccent() | – | F0 |
| ghi chú | js/english-ipa-us.js | ear /iːr/, here /hiːr/ nhưng years /jɪrz/; vietnamese /…ˈmiːs/; "thank you", "good night", "school bag", "ice cream", "t-shirt" mất dấu nhấn ở giọng Mỹ | Lệch nhỏ, không tính lỗi | Cambridge dùng /ɪr/ (ear /ɪr/); cụm nhiều từ thì giữ dấu nhấn của bản Anh-Anh | – | LINT |

### Mức 4: không tự nhiên, sai quy tắc dự án

| # | file:dòng | Hiện tại | Vì sao sai | Sửa thành | Đợt |
|---|---|---|---|---|---|
| 49 | js/english.js:1191, 1194, 1420 | Nhiễu `attractiver`, `importantest`, `awarely` | Không phải từ thật, trái quy tắc bản 187 "chỉ dạng có thật" | attractive / the most important / awake | R0 |
| 50 | js/english.js:39–41, 540–545 (`pluralQ`, `cmpQ5`, hiện chưa dùng) | Sinh "boxies", "childs", "beautifuler", "more big" | Sẽ lộ ra nếu ai gắn lại vào ENG | Xoá hoặc đổi sang nhiễu có thật | LINT |
| 51 | js/english.js:1305 | "___ trees, we can absorb more carbon dioxide." → Planting | Cây hấp thụ CO₂, không phải "we" | "…we can reduce the amount of carbon dioxide in the air." | R0 |
| 52 | js/english.js:1384 | "she wrote a diary every night" | Cách nói tự nhiên: kept a diary / wrote in her diary | "wrote in her diary" | R0 |
| 53 | js/english.js:1211 | "make a ___" → strategy (chưa chắc) | Thường nói develop / work out a strategy | Đáp án plan, hoặc "develop a strategy" | R0 |
| 54 | js/english.js:973 | Hỏi "rubbish" (Anh-Anh), đáp "garbage collectors" (Anh-Mỹ) | Trộn hai kiểu trong một cặp hỏi đáp | "rubbish collectors" | P0 |
| 55 | js/english.js:1010 | "The old ___ shows how people lived in the past." → monument | monument không mang nghĩa này | Đáp án museum, hoặc đổi câu | P0 |
| 56 | js/english.js:1044 | "Son Doong is the largest ___ in the world." (chưa chắc) | Kỷ lục là "largest known cave passage" | thêm "known" | P0 |
| 57 | js/english.js:1066 | "English is the official language in Australia." (chưa chắc) | Úc không có ngôn ngữ chính thức theo luật | "main language" | P0 |
| 58 | js/english.js:1022 | "How long have you learnt English?" (chưa chắc) | Tự nhiên hơn: "have you been learning" | – | P0 |
| 59 | js/english.js:76 (`pastSimple`) | "Two days ago, the dog ___ (teach/speak)"; "Yesterday, my mom ___ (know)" | Vô lý | Chủ ngữ "the dog" chỉ đi với run/eat/sleep/swim | L0, P0 |
| 60 | js/english.js:71 (S3) | 'My mom' | Chọn giọng Anh-Anh vẫn hiện "mom"; nơi khác viết "mum" và đổi bằng enSp | 'My mum' cho qua enSp | LINT |
| 61 | js/english.js:6 (EN_COLORS) | 'grey' trong câu hỏi "What color is it?" | Lẫn Anh và Mỹ trong một câu; enSp không đổi grey↔gray | Cho cả hai qua enSp | TA1, F0 |
| 62 | js/english-world.js:32–48 | Chủ đề mầm non viết "Colors", "Color chant" | enSp chỉ đổi Anh→Mỹ, nên chọn giọng Anh vẫn hiện "Colors" | Viết dữ liệu theo kiểu Anh | TA1 |
| 63 | js/stories*.js | armor, apologized, traveled đi cùng practised, Mum, grey | Chính tả lẫn hai kiểu trong cùng kho truyện | Chọn kiểu Anh (theo SGK), hoặc mở rộng enSp | LINT |
| 64 | js/english.js:200 vs :300 | 😴 = sleepy (mầm non), 😴 = tired (lớp 2) | Một hình hai từ ở hai lớp | 😴 sleepy, 😩 tired | F0 |
| 65 | js/english.js:492 (EN_DREAM) | ['👷','architect'] | 👷 là công nhân (lớp 4 dùng cho worker) | 📐 / 🏗️ | N0 |
| 66 | js/english.js:431 (EN_FOOD4) | 🍹 orange juice, 🍋 lemonade | 🍹 là ly cocktail, 🍋 là quả chanh | 🧃, 🥤 | J0 |
| 67 | js/english.js:344 (`familyQ`) | Tuổi 5–15 cho cả ông bà, bố mẹ: "How old is your grandfather? – He's 7." | Phi lý | Tuổi theo vai, hoặc chỉ hỏi anh chị em | H0 |
| 68 | js/english.js:338 (EN_JOB) | 👮 → "She"; nghề gắn cố định với giới (chưa chắc) | Đại từ không khớp emoji trung tính | 👮‍♀️, hoặc đại từ theo emoji | H0 |
| 69 | js/data.js:96 (VEHICLES) | 🛵 "xe máy" = scooter; EN_TOYS 🛴 cũng là scooter | Một từ hai hình; xe máy Việt Nam thường gọi là motorbike | 🛵 motorbike | TA1 |
| 70 | js/data.js:67 (VEGGIES) | 🥬 "rau cải" = lettuce | lettuce là xà lách | "xà lách" hoặc "cabbage / greens" | TA1 |
| 71 | js/english-world.js:133 | "This is my baby." | Ý là em bé trong nhà: "my baby sister/brother" | 'my baby sister' | TA1 |
| 72 | js/english-world.js:143 | "This is my grandma and grandpa." | Chủ ngữ số nhiều | "These are…" | TA1 |
| 73 | js/english-world.js:183 | EN "I have a red car." – VI "Mình có một chiếc ô tô." | Bản dịch thiếu "đỏ" | "…ô tô màu đỏ." | TA1 |
| 74 | js/english-world.js:237, 299 | 'Blow the candles'; 'Walk like a bus!' | Thiếu "out"; xe buýt không đi bộ | 'Blow out the candles'; 'Drive a bus!' | TA1 |
| 75 | js/en-scenes/mn.js:26, :30 | 'Pat my head.', 'Shake my hands!' | Thành lời bảo người khác vỗ đầu, bắt tay mình | 'Pat your head!', 'Shake your hands!' | TA1 |
| 76 | js/english-world.js:32–33, 51, 71, 92, 329; js/en-phonics.js:41; js/stories-en.js:57 | Màu: "This is red!" (nên "It's red!"); 🙂 head (EN_BODY: 🙂 face); 🚶 goodbye (cũng là walk); 💺 chair (THINGS2: seat); 🐊 alligator (emoji là crocodile); tranh ghép âm jam 🍯, lamp 💡, man 👨, thin 🥢, jump 🤸, top 🔝, kick ⚽, red 🍎; câu đố "oven" đáp án 🔥 | Tranh hoặc câu không khớp từ, bé dễ gọi theo tên khác | Xem bảng chi tiết của phần soát F4 (file gốc ở mục 6) | TA1, F0 |

### Mức 5: lặp lớp

| # | Ở đâu | Hiện tại | Sửa | Đợt |
|---|---|---|---|---|
| 77 | `ENG[12]` dùng WORDFORM, GERUND (js/english.js:116, :123) | WORDFORM 8/8 câu trùng lớp 10–11; GERUND 6/6 câu trùng lớp 8, 11. **Chưa có trong kế hoạch** | Bỏ hai hàm khỏi ENG[12], hoặc chia ngân hàng theo cấp. GERUND lớp 12: regret/remember/stop/try + V-ing hay to V, can't help, be worth, mind, danh động từ hoàn thành | LINT |
| 78 | `ENG[12]` dùng PASSIVE, COND, RELATIVE, REPORTED, PHRASAL, ADJPREP, CONNECT, MODALS | 100 % trùng lớp dưới; chiếm khoảng 50 % lượt hỏi lớp 12. Tổng 125/252 = 49,6 % trùng lớp ≤ 10; 54,6 % khi bật Mở rộng | Mỗi lớp một ngân hàng riêng (các hàm này đã nằm trong kế hoạch R0/LINT, chỉ thêm số đo mới) | LINT |
| 79 | js/english.js:1480 = :1224 | "Many animals are in danger of ___." trùng nguyên văn lớp 10 | Câu mới: "…to the brink of ___." | R0 |
| 80 | js/english.js:1497, 1498, 1417, 1430–1431, 1481–1482, 1371 | Cùng từ, cùng nhiễu với lớp 9–11 (apprenticeship, vocational, carbon footprint, congestion, infrastructure, endangered, habitat, biodiversity) | Đổi từ khác ở lớp 12 | R0 |
| 81 | js/english.js:926 = :751 | "The meeting is ___ Monday morning." lớp 7 và 8 | Câu mới cho lớp 8 | P0 |
| 82 | js/english.js:658 ≈ :816 | Thủ đô Anh hỏi ở lớp 6 và 7 | Lớp 7 hỏi Ottawa, Wellington | L0 |
| 83 | js/english.js:681, 881, 103; :947, :936 so với :142, :136 | "If it ___ tomorrow…" lặp ở lớp 6, 8, 10–12; "Where do you live?" và "I am tired" (REPORTED) lặp ở 3 lớp | COND lớp 10–12 chỉ giữ loại 2 và 3; REPORTED lớp 10–12 dùng câu khó hơn | LINT |

(Số 37 và 38 không tính là lỗi: một dòng đã kiểm là an toàn, một dòng ghi nguy cơ. Tổng lỗi thật: 17 + 20 + 9 + 28 + 7 = 81.)

## 4. Đề xuất kiểm tự động thêm cho `tests/content-lint.mjs`

Mỗi kiểm dưới đây đã thử bằng script trong `scratchpad/en-audit/` (`chk1.js`, `spell.js`, `ipa1.js`, `ipa2.js`, `derive.js`), có thể chuyển thẳng vào test.

1. **Định dạng IPA** (EN_RAW và EN_IPA_US):
   - Chỉ cho các ký hiệu trong tập cho phép.
   - Giọng Anh: không có ɚ, ɝ, oʊ, không có r đứng sau nguyên âm.
   - Giọng Mỹ: không có əʊ.
   - Mỗi từ (mỗi phần cách nhau bằng dấu cách) có **tối đa một ˈ**; từ nhiều âm tiết phải có ˈ.
   - Không có `iː` ở cuối âm tiết không nhấn.
   - Không có `d` khi chữ viết có t mà không có d (bắt lỗi viết âm vỗ thành d).
   - Hôm nay bắt được 7 dòng (mục 3, lỗi 41–42).
2. **Đối chiếu Anh-Anh và Anh-Mỹ:**
   - Khung phụ âm phải trùng, sau khi bỏ r và chuẩn hoá âm tiết /l̩ n̩/.
   - Số âm tiết lệch tối đa 1; vị trí nhấn trùng nhau.
   - Có danh sách ngoại lệ đã duyệt: grand-, new, tuesday, tulip, -day, address, weekend, princess…
   - Hôm nay danh sách lệch có 109 dòng; sau khi loại ngoại lệ còn khoảng 25 dòng, đều là lỗi thật.
3. **Từ đồng tự khác âm:**
   - Danh sách read, live, close, use, bow, excuse, subject, wind, tear, lead, minute, present, record, object, content, desert, refuse, row, wound, does, house (động từ).
   - Từ nào trong danh sách có mặt trong EN_IPA_US mà không nằm trong FIX của ipa_us.mjs thì báo lỗi.
4. **Dạng suy ra của enLookup:**
   - Với mọi từ tiếng Anh xuất hiện trong mẫu sinh mà không có sẵn trong EN_DICT, so IPA suy ra với các biến thể của từ đó trong CMUdict. Lệch thì báo lỗi.
   - Cấm cắt về gốc ≤ 2 chữ cái.
   - Hôm nay bắt được 42 dòng, gồm used/uses/hates/notes/ones/as/fires/younger/reads.
5. **Chính tả trong mẫu sinh:**
   - Chạy mỗi hàm ≥ 2.000 lượt, tách từ tiếng Anh, so với CMUdict cộng danh sách cho phép (tên riêng, tên Việt, từ mới đã duyệt).
   - Từ lạ ở phương án hay đáp án thì báo lỗi (quy tắc bản 187).
   - Bắt được strawberrys, peachs, cherriess, attractiver, importantest, awarely.
   - Cần thêm `ENG_TASKS` (rightSay, ask, items, pairs) vào phạm vi lấy mẫu: lỗi strawberrys nằm ở đây.
6. **Mẫu câu sai thường gặp** (chạy regex trên câu ghép, cả câu trả lời của cáo trong `replies`):
   - `\byour (a|an|some)\b`
   - `How much is the \w+s\b` (trừ glass, bus…)
   - `\bThis is (run|jump|swim|sing|dance|walk|fly|…)\b` (lấy danh sách động từ từ VERBS và EN_TOPICS)
   - `\b(am|is|are|was|were) (knowing|liking|wanting|believing|understanding|owning|seeing|having)\b`, có ngoại lệ "having breakfast/fun"
   - `\bThis is \w+ and \w+\b` (gợi ý These are)
   - a/an: so với danh sách ngoại lệ (hour, honest, uniform, university, European, one…)
7. **Ngoại động từ thiếu tân ngữ:** nếu câu kết thúc ngay sau động từ đã chia (theo sau chỉ có trạng ngữ every day / yesterday / now…) và động từ thuộc danh sách ngoại động từ (have, make, do, take, give, buy, wash, watch, write, visit, catch, break, choose, teach) thì báo lỗi.
8. **Emoji trong một câu:**
   - Các phương án không được trùng emoji.
   - Toàn app: lập bảng emoji → từ tiếng Anh, báo emoji nào mang ≥ 2 từ khác nhau (👧 girl/sister, 👋 hello/goodbye, 🔷 kite/diamond, 😴 sleepy/tired, 👷 worker/architect, 💺 chair/seat, 🙂 face/head, 🚶 walk/goodbye, 🛵/🛴 scooter).
   - Có danh sách ngoại lệ đã duyệt.
9. **Lặp lớp:**
   - **Khoá chính xác:** câu hỏi + đáp án, bỏ thẻ HTML. Khoá gần trùng: chữ thường, bỏ emoji, số, tên riêng, dấu câu, cộng đáp án.
   - **Ngưỡng đề xuất:**
     - Với mỗi lớp g ≥ 6: tỉ lệ câu khác nhau trùng chính xác với lớp ≤ g−2 phải ≤ 10 %, cảnh báo khi > 5 %.
     - Trùng lớp liền kề (g−1) ≤ 20 %.
     - Câu gần trùng tính một nửa trọng số.
   - **Kiểm theo hàm:** cùng một đối tượng hàm có mặt trong ENG[g] và ENG[g−2] thì báo lỗi, trừ khi có trong danh sách ngoại lệ có ghi lý do. Hôm nay sẽ bắt WORDFORM, GERUND, PASSIVE, COND, RELATIVE, REPORTED, PHRASAL, ADJPREP, CONNECT, irregular(4), PREP.
   - Hôm nay lớp 12 ở mức 49,6 % (tắt Mở rộng), nên kiểm này sẽ đỏ cho tới khi xong R0/LINT. Đề xuất chạy ở chế độ cảnh báo trước.
10. **Chính tả Anh và Mỹ:**
    - Dữ liệu nguồn viết kiểu Anh. Báo lỗi nếu chuỗi tiếng Anh trong dữ liệu có từ chỉ dùng ở Mỹ (color, gray, mom, favorite, center, traveled, armor, apologized, garbage) mà không qua enSp.
    - Báo lỗi nếu một câu có cả từ Anh lẫn từ Mỹ.
11. **Cùng câu hỏi khác đáp án** (hai đáp án đúng): cùng lớp, cùng câu hỏi và tranh, mà đáp án của mục này lại là phương án nhiễu của mục kia thì báo lỗi. Hôm nay không có (chk1.js).
12. **Độ phủ IPA:** từ ở mầm non – lớp 3 không có IPA thì báo cảnh báo. Hôm nay có: ant, desk, grey, welcome, pupil, tag, dining, you're (app ẩn phiên âm cả câu nếu thiếu một từ).

## 5. Lỗi đã có trong các kế hoạch (chỉ đếm)

Đếm số dòng liệt kê (gạch đầu dòng, đánh số hoặc dòng bảng) trong mục sửa ngay của từng kế hoạch. Đây là số mục, không phải số lỗi đã tách riêng.

| Kế hoạch | Mục | Số mục |
|---|---|---|
| 2026-12-17-tieng-anh-lop-2.md | F0 | 5 |
| 2026-12-17-tieng-anh-lop-3.md | H0 | 24 |
| 2026-12-17-tieng-anh-lop-4.md | J0 | 21 |
| 2026-12-17-tieng-anh-lop-5.md | N0 | 28 |
| 2026-12-17-tieng-anh-lop-6-7.md | L0 | 32 |
| 2026-12-17-tieng-anh-lop-8-9.md | P0 | 32 |
| 2026-12-17-tieng-anh-lop-10-12.md | R0 | 36 |
| 2026-12-17-tieng-anh-lop-1.md, …-ban-e.md | (không có mục sửa riêng; lớp 1 có 1 mục "Còn phải kiểm") | 0 |
| 2026-12-18-the-gioi-tieng-anh-hap-dan.md | TA1 | 24 |
| 2026-12-18-lint-loi-lap.md | 8 mục LINT + phụ lục soát sự thật (không có mục tiếng Anh riêng; SYN/ANT được nhắc ở R0) | 8 |
| **Tổng** | | **210** |

Đã kiểm trùng bằng cách tìm theo từ khoá trong các kế hoạch và trong `research_notes/Rà lỗi lặp toàn app`, `research_notes/Thế giới tiếng Anh hấp dẫn hơn`. Các từ khoá: strawberr, enLookup, hates, cái mũ, attractiver, importantest, awarely, Paris, panda, giraffe, younger, heteronym, Signed in, wrote a diary, WORDFORM, GERUND. Không từ khoá nào khớp, nên 81 lỗi trên đều là lỗi mới. Riêng phần lặp lớp của các hàm dùng chung (dòng 78) đã có trong R0/LINT; mục này chỉ thêm số đo mới.

## 6. File làm việc (scratchpad, có thể mất khi dọn máy)

Thư mục `C:/Users/admin/AppData/Local/Temp/claude/s/078687912416/scratchpad/en-audit/`:

- **Script:**
  - `dump.js`: lấy mẫu, ra `items.json` (150.035 câu).
  - `review.txt`: bản đọc được của mẫu.
  - `chk1.js`: kiểm đáp án và phương án.
  - `spell.js`: kiểm chính tả.
  - `ipa1.js`: kiểm định dạng IPA.
  - `ipa2.js`: đối chiếu Anh-Anh và Anh-Mỹ, ra `ipa2.txt`.
  - `derive.js`, `derive2.js`: kiểm dạng suy ra.
  - `g13.js`: in IPA của từ mầm non – lớp 3, ra `g13.txt`.
- **Mẫu IPA ngẫu nhiên:** `sample.txt`.
- **Bảng chi tiết của bốn phần soát:** `f1.md` (mầm non – lớp 5), `f2.md` (lớp 6–9 và ngân hàng chung), `f3.md` (lớp 10–12 và số đo lặp), `f4.md` (Thế giới tiếng Anh, ghép âm, truyện, cờ).
