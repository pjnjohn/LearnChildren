# F4 – Thế giới tiếng Anh, hoạt cảnh, ghép âm, đồng dao/truyện, cờ

Đã đọc hết: js/english-world.js (EN_TOPICS, EN_G1_LETTERS, enwSay, cặp âm), js/en-scenes/mn.js, js/en-scenes/g1.js, js/english-scene.js, js/en-phonics.js, js/stories-en.js. Lời tiếng Anh của mọi truyện trong js/stories*.js đã trích bằng vm (525 dòng) và đọc hết. Đã đọc cả tên Anh và thủ đô của 196 nước trong js/flags.js.
Đã chạy thử eg1Letter 5.000 lần (học kỳ 2): 0,32% số câu có hai tranh giống hệt nhau trong các phương án.

| file:line | nội dung hiện tại | vì sao sai | sửa thành | mức | lớp |
|---|---|---|---|---|---|
| js/english-world.js:334 (enwSay) + :258 (g1-move words) | `enwSay` ghép `'This is '+w[2]+'!'`; chủ đề g1-move có w[2] = 'run', 'jump', 'swim', 'sing', 'dance', 'walk', 'fly' → cáo nói "This is run!", "This is swim!" (trò Bạn cáo nói nhầm, Gặp từ) | Sai ngữ pháp: động từ không đi sau "This is". Bé học câu sai | Đặt w[2] của g1-move thành câu có dấu chấm: 'I can run!', 'I can jump!'… (enwSay sẽ dùng nguyên câu) | 1 | 1 |
| js/english-world.js:32–33 (mn colors) + :334 | Màu mầm non có w[2] = 'red' → "This is red!" | Không tự nhiên. Với màu, người ta nói "It's red!" (lớp 1 đã viết đúng: 'It\'s red!') | w[2] = "It's red!"… như g1-colours | 4 | MN |
| js/english-world.js:323 (chữ s) và :326 (chữ g) | 👧 = 'sister' (s) và 👧 = 'girl' (g) | Khi hỏi chữ g thì 👧 'sister' có thể bị lấy làm phương án nhiễu: hai tranh giống hệt nhau, một đúng một sai (đã chạy thử thấy "g … girl" với phương án 👧 👧 🚂) | Bỏ 'sister' khỏi chữ s (đã có six, seven, swim, sing, sun), hoặc thêm bước lọc: phương án nhiễu không trùng emoji với đáp án | 2 | 1 |
| js/english-world.js:318 (chữ h) và :326 (chữ g) | 👋 = 'hello' (h) và 👋 = 'goodbye' (g) | Như trên: hỏi chữ h có thể hiện hai tranh 👋 (đã chạy thử thấy "h … head, hand" với 👋 👦 👋). Trong chủ đề g1-hello, goodbye lại dùng 🚶 | Chữ g bỏ 'goodbye' hoặc dùng 🚶 như :71. Lọc emoji trùng trong eg1Letter (english.js:275) và lfind (english-world.js:449) | 2 | 1 |
| js/english-world.js:94 (minimal g1-school) | ['📚','book','books']: tranh "một" là 📚 | 📚 vẽ một chồng sách (nhiều quyển). Bé nghe "book" mà tranh một cũng là nhiều sách, nên cả hai tranh đều có thể đúng | Dùng 📕 hoặc 📖 cho "book" (tranh nhiều sẽ là 📕📕📕) | 2 | 1 |
| js/english-world.js:175, 177 (g1-toys) | ['🔷','kite',…] | 🔷 là hình thoi xanh. Ở english.js:201 (EN_SHAPES) 🔷 = 'diamond': cùng một hình mà hai tên | 🪁 (emoji 12.0; QUY-TAC cho phép tới 11/12 – (chưa chắc) iPad cũ có hiện không), hoặc vẽ diều SVG | 2 | 1 |
| js/en-phonics.js:38 (EN_PHON_IPA th) + :30 (bước 7) | th → 'θː'; từ của bước có cả 'thin' /θ/ và 'this' /ð/ | Âm đơn lẻ luôn đọc /θ/. Bé ghép "this" bằng âm vô thanh là sai (this = /ðɪs/). Lời nhắc (trap) chỉ nói three/tree | Bỏ 'this' khỏi words bước 7 (giữ thin), hoặc tách th hữu thanh /ð/ (this, that) và nói rõ trong trap | 3 | 2 |
| js/en-phonics.js:38 (o) | o → 'ɑ' | IPA Anh-Mỹ. Bố mẹ chọn giọng Anh-Anh thì "hot, dog" là /ɒ/. Ghép âm không theo cài đặt giọng | o: enAccent()==='uk' ? 'ɒ' : 'ɑ' (chưa chắc Piper UK đọc ɒ ổn) | 3 | 2 |
| js/en-phonics.js:27–29 (trap bước 6) | "z không đọc như d tiếng Việt – rung như tiếng ong" | Sai với giọng Bắc: d/gi giọng Bắc chính là /z/. Lời nhắc bước 2 (d gần "đ", không như d tiếng Việt) cũng ngầm hiểu vậy, nên hai lời nhắc mâu thuẫn | "z đọc gần d/gi giọng Bắc, rung như tiếng ong zzz" | 4 | 2 |
| js/en-phonics.js:18–20 (trap bước 3) | "Âm cuối -ck và -t phải nghe được: 'dog', 'sock'" | Ví dụ "dog" không kết thúc bằng -ck hay -t | "…: 'hot', 'sock'" | 4 | 2 |
| js/en-phonics.js:21–23 (bước 4) | Câu "Ten red hens." | -s số nhiều (đọc /z/) tới bước 8 mới dạy. Câu dùng trước khi dạy (chưa chắc: s là chữ đã biết, nhưng đọc /z/) | "Ten red hens" → "A red hen. Ten pens." hoặc "The hen is red." | 4 | 2 |
| js/en-phonics.js:41 (EN_PHON_PIC) | jam:'🍯', lamp:'💡', man:'👨', thin:'🥢', jump:'🤸', top:'🔝', kick:'⚽', red:'🍎' | Tranh khác từ. 🍯 = 'honey' và 💡 = 'light bulb' trong data.js:77/89; 👨 = 'father' ở chữ f lớp 1; 🥢 là đôi đũa; 🤸 là nhào lộn; 🔝 in sẵn chữ TOP; ⚽ = 'ball'; 🍎 = 'apple'. Bé dễ gọi theo tên khác | Bỏ tranh của các từ này (pics chỉ cho từ vẽ được), hoặc thay: jump 🦘 (chưa chắc), red ● màu đỏ, man 🧔 | 4 | 2 |
| js/english-world.js:92 (g1-school), :258 (g1-home) | ['💺','chair'] | data.js:83 THINGS2: 💺 = 'seat' (cũng là emoji ghế máy bay). Hai trò gọi cùng một hình hai tên | Thống nhất một tên. Gợi ý: đổi THINGS2 thành 'chair', vì 🪑 bị loại theo QUY-TAC | 4 | 1 |
| js/english-world.js:51 (mn body) | ['🙂','head','my head'] | english.js:7 EN_BODY: 🙂 = 'face'. Mặt cười hợp với "face" hơn "head" | Dùng 🙆 cho head như g1-face (:189) | 4 | MN |
| js/english-world.js:71 (g1-hello) | ['🚶','goodbye'] | 🚶 = 'walk' ở g1-move và chữ w (:327). Cùng một hình hai từ | goodbye dùng 👋 và hello dùng 🙋 (hi dùng hình khác), hoặc giữ nhưng không để chung tranh ở phần chữ cái | 4 | 1 |
| js/english-world.js:133 (g1-family) | ['👶','baby','my baby'] → khung "Who is this? This is my baby." | "my baby" là con của mình. Ở đây ý là em bé trong nhà: nói "my baby brother/sister" (hoạt cảnh g1 đã viết "my baby sister") | w[2] = 'my baby sister'. Bỏ 'baby' khỏi fill hoặc đổi thành "This is the baby." | 4 | 1 |
| js/english-world.js:143 (truyện g1-family, trang 5) | "This is my grandma and grandpa." | Chủ ngữ số nhiều. Văn nói có người dùng, nhưng chủ đề mầm non đã dạy "These are…", nên câu mẫu cho bé nên chuẩn | "These are my grandma and grandpa." | 4 | 1 |
| js/english-world.js:183 (truyện g1-toys) | EN "I have a red car." – VI "Mình có một chiếc ô tô." | Bản dịch thiếu "đỏ" | "Mình có một chiếc ô tô màu đỏ." | 4 | 1 |
| js/english-world.js:237 (g1-food) | cử chỉ cake: 'Blow the candles' | Thiếu "out": thổi tắt nến là "blow out the candles" | 'Blow out the candles' | 4 | 1 |
| js/english-world.js:299 (g1-park tpr) | 'Walk like a bus!' | Vô nghĩa: xe buýt không đi bộ | 'Drive a bus!' (đúng với cử chỉ ở :297) | 4 | 1 |
| js/english-world.js:329 (chữ a) | ['🐊','alligator'] | Tên emoji 🐊 là "crocodile" (cá sấu). Bé gọi "crocodile" thì âm đầu /k/ lại trùng chữ c (chưa chắc) | Thay bằng từ /æ/ khác vẽ được, như 'ant' và 'apple' (đã có) + 'astronaut' 👨‍🚀 (chưa chắc), hoặc bỏ | 4 | 1 |
| js/english-world.js:32–48 (mn colors) + english.js:252 (enSp) | Chủ đề mầm non viết kiểu Mỹ: 'Colors', 'My Colors', 'I love colors!', 'Color chant', 'Colors, colors' | enSp chỉ đổi Anh→Mỹ (colour→color). Bố mẹ chọn giọng Anh thì mầm non vẫn hiện "Colors" còn lớp 1 hiện "colours": chính tả không theo cài đặt | Viết dữ liệu theo kiểu Anh (colour), để enSp đổi sang Mỹ | 4 | MN |
| js/en-scenes/mn.js:26 | bear: 'Pat my head.' (đang tự chạm đầu) | Câu mệnh lệnh "Pat my head" là bảo người khác vỗ đầu gấu. Ý của cảnh là "I pat my head" | 'I pat my head.' hoặc 'Pat your head!' (mời bé làm theo) | 4 | MN |
| js/en-scenes/mn.js:30 | bear: 'Shake, shake! Shake my hands!' | "shake my hand(s)" nghĩa là bắt tay mình. Ý là lắc tay | 'Shake, shake! Shake your hands!' (như chant body) | 4 | MN |
| js/stories-princess.js:94 (Hoàng tử ếch, trang 9) | "The prince said: A witch had turned him into a frog." | Lẫn lời trực tiếp với gián tiếp: sau dấu ":" là lời trực tiếp mà lại dùng "him" và "had" | "The prince said: A witch turned me into a frog." hoặc "The prince said that a witch had turned him into a frog." | 1 | 3–5 (truyện) |
| js/stories*.js (vd stories-vn.js "iron armor", stories-world.js "apologized", stories-princess.js "traveled" ↔ stories-fun.js "practised", "Mum", "grey") | Chính tả Mỹ và Anh lẫn trong cùng kho truyện | Không thống nhất. enSp chỉ đổi colour/favourite/mum, không đổi armor/practise | Chọn một chuẩn (Anh, theo SGK) cho kho truyện, hoặc mở rộng enSp | 4 | MN–5 |
| js/stories-en.js:57 (câu đố Pat-a-cake) | Q('oven', ['🚿','🔥','❄️'], 1) | 🔥 là lửa, không phải lò nướng. Bé học "oven = lửa" | Đổi câu đố sang từ vẽ được: Q('baker', [...'👨‍🍳'...]) hoặc 'cake' | 4 | MN–3 |
| js/flags.js:2 (VN) ↔ js/english.js:383 (EN_NAT) | Cờ: "Vietnam". Tiếng Anh: "Viet Nam" | Hai cách viết trong cùng app. Cả hai đều đúng (Bộ GD dùng "Viet Nam") (chưa chắc có cần sửa không) | Thống nhất "Viet Nam" trong bài tiếng Anh, hoặc ghi chú là chấp nhận cả hai | 4 | – |

Đã kiểm, không thấy lỗi:
- Mọi câu EN↔VI trong truyện, chant và mẫu câu của 15 chủ đề EN_TOPICS (ngoài các dòng trên).
- Các dòng hoạt cảnh g1.
- 10 bài đồng dao tiếng Anh và câu đố của chúng (ngoài câu 'oven').
- Phần tiếng Anh của khoảng 50 truyện cổ tích và truyện cười.
- Tên Anh và thủ đô của 196 nước: đúng tên ngắn chính thức (Türkiye, Czechia, Eswatini, Cabo Verde, Kyiv…).
- Các bước ghép âm 1–8: mọi từ trong words ghép được bằng âm đã học. Riêng 'is' đọc s thành /z/, theo đúng Letters and Sounds Phase 2.
- Chưa thấy câu nào không an toàn hay không hợp văn hoá.
