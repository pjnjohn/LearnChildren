# Kế hoạch: Rạp phim tiếng Anh theo tuổi (PHIM0 → PHIM5)

Ngày: 2026-12-18
- Báo cáo: `reports/Rạp phim tiếng Anh theo tuổi.md`.
- Ghi chép kèm nguồn: `research_notes/Rạp phim tiếng Anh/`.

Liên quan:
- `2026-12-17-tieng-anh-ban-e.md`: bộ máy hoạt cảnh E2.
- `2026-12-18-the-gioi-tieng-anh-hap-dan.md`: TA1 về canvas, TA2 về mầm non, TA4 về VAD.
- Các kế hoạch tiếng Anh theo lớp.

Đọc `QUY-TAC.md` trước khi làm.

## Thứ tự (phiên nghiên cứu chốt)

**LINT → EN-FIX → TA1 → PHIM0 → PHIM1 → PHIM2 → PHIM3 → V0c…**

- PHIM2 thay phần "một hoạt cảnh" trong TA2. Truyện và chant của TA2 vẫn làm như cũ.
- PHIM4 làm trước phim bộ tuổi teen (L4).
- PHIM5 làm trước phim lớp 10–12 (mùa 3).
- Phim lớp 2–5 làm cùng kế hoạch của lớp đó, theo luật ở mục "Luật theo giai đoạn" dưới đây.

## Quy tắc chung (không đổi)

- **Âm thanh.** Không tạo hay tải tệp âm thanh. Mọi câu đọc bằng Piper trong máy, giữ cả giọng Mỹ và giọng Anh, mỗi lần chỉ nạp một giọng vào RAM.
- **Dữ liệu và dung lượng.**
  - Phim chỉ là dữ liệu văn bản, nạp khi mở.
  - Phim mầm non ≤ 6 KB. Tập lớp 1–5 ≤ 8 KB. Tập lớp 6–12 ≤ 10 KB.
  - Service worker giữ lại sau lần mở đầu.
- **Không phạt, không thúc.** Không âm báo sai. Không ⭐ hiện ra (phương án B). Không đếm ngược, không chuỗi ngày, không tự phát phim tiếp.
- **Hiển thị.** Emoji Unicode ≤ 12. Không chặn giao diện. Canvas dừng vẽ khi cảnh đứng yên và khi `document.hidden`.
- **Mỗi bản:** một commit, test riêng của bản đó, push lên main. Chạy toàn bộ test một lần cuối đợt. Báo cáo bằng tiếng Việt.

## Luật theo giai đoạn

Bảng này là nguồn số liệu cho công cụ kiểm `en_film_check` (PHIM1).

| | Mầm non | Lớp 1–3 | Lớp 4–5 | Lớp 6–9 | Lớp 10–12 |
|---|---|---|---|---|---|
| Kiểu phim | Truyện ngắn có cáo dẫn, chant ôn ở cuối | Truyện có rắc rối nhẹ, hài nhầm lẫn | Phim bộ "Chuyện nhà Cáo" | Truyện tranh động, phim nhắn tin | Phim tài liệu ngắn, phỏng vấn, podcast, tranh luận |
| Thời lượng (ước tính) | 3–5 phút | 4–8 phút | 3–5 phút | 5–7 phút | 6–10 phút |
| Từ đích mỗi phim | 4–6 | ≤ 8 | 5–8 từ mới | 5–8 | 6–10 |
| Số lần nghe mỗi từ đích | ≥ 8 | ≥ 8 | ≥ 3 trong tập, ≥ 7 trong mạch | ≥ 3 trong tập, ≥ 7 trong mạch | ≥ 3 trong tập |
| Số lần hình từ đích lên màn | ≥ 3 | ≥ 3 | – | – | – |
| Từ đã biết (độ phủ) | 100% (từ chủ đề, từ chức năng, từ ôn) | 100% như `en_check` hiện tại | ≥ 98% | ≥ 96% | ≥ 95% |
| Điểm dừng chờ bé | 6–10 (khoảng 30–45 giây một lần) | 5–8 | 1–3 | 1–2, cộng 0–1 chỗ "em chọn" | 0–1, có chế độ nói đuổi và nghe chép |
| Câu dài tối đa | 5 từ | lớp 1: 7, lớp 2–3: 9 | 12 | 16 | 22 |
| Tốc độ Piper | chậm 1,3 (như bản 183) | 1,2 | 1,0 (khoảng 100 từ/phút) | 0,95 | 0,9 |
| Phụ đề tiếng Anh mặc định | tắt | bật, tô sáng từ đích | bật, tô đậm từ đích | bật | bật |
| Câu tiếng Việt mặc định | tắt; chạm từ thì cáo giải nghĩa | tắt | bật | lớp 6–7 bật, lớp 8–9 tắt | tắt |
| Nhân vật | emoji (cáo, gấu, thỏ…) | emoji, cùng nhà Nam–Mai | emoji, nhà Cáo | nhân vật vẽ bằng code (PHIM4) | nhân vật vẽ bằng code, người dẫn |

Cách tính thời lượng ước tính:
- Tổng số từ chia cho tốc độ. Lấy 75 từ/phút ở mức 1,3; 90 ở mức 1,2; 100 ở mức 1,0; 120 ở mức 0,95; 150 ở mức 0,9.
- Cộng 2 giây mỗi câu thoại, 9 giây mỗi điểm dừng chờ, 1 giây mỗi lần chuyển cảnh.
- Tốc độ ghi trong bảng là mặc định. Công tắc "đọc chậm" của bố mẹ vẫn được dùng.

## PHIM0. Bộ máy phim v2 và Rạp phim

Sửa trong `js/english-scene.js`. Mọi kịch bản cũ, chỉ có `beats`, vẫn chạy được.

### Định dạng mới (thêm vào, không bỏ trường cũ)

```js
{ id, topic, kind:'film', lvl:'mn'|1..12, series:'cao-mn', ep:1, title:'Cat, Dog, Duck, Fish',
  keys:['cat','dog','duck','fish'], props:{…},
  scenes:[ { bg:'farm', cast:['fox','bear'], beats:[…] }, … ],   // không có scenes thì dùng {bg, cast, beats} như cũ
  tips:[…] }
```

### Kiểu nhịp (beat)

Giữ các kiểu `say`, `ask` và `together`. Thêm:
- **`{who, wait:'Cat! Meow!', vi:'Con nói cùng cáo nhé'}`**: nhân vật nói câu mẫu, dựng tai, hiện 🎤 "Đến lượt con", rồi chờ.
  - Chờ 7 giây. Bé im lặng thì nói mẫu lại một lần và chờ 4 giây.
  - Sau đó nhân vật tự nói tiếp thật vui, ví dụ "Cat! Meow!" rồi `happy`.
  - Nếu đã bật VAD (TA4) và nghe thấy tiếng bé, nhân vật đáp "Yes!" ngay.
  - Không bao giờ chấm điểm.
- **`{who, do:'cat'}`**: hiện cử chỉ của từ đó lấy từ `enGest`, ví dụ 🐾 "Vuốt râu mèo". Nhân vật làm động tác, chờ bé làm theo 6 giây, rồi đi tiếp.
- **`ask` (sửa).**
  - Sau 10 giây chưa chạm, đáp án đúng nhấp nháy nhẹ.
  - Sau 20 giây, nhân vật tự chỉ vào đáp án, nói câu `yes`, rồi đi tiếp.
  - Chạm nhầm thì vẫn như cũ: không âm báo sai.
- **`{who, choose:[{pic:'ball', say:'Let's play ball!'}, {pic:'kite', say:'Let's fly a kite!'}]}`**: lớp 1 trở lên. Bé chọn, nhân vật làm theo lựa chọn đó. Mọi lựa chọn đều đúng, không rẽ nhánh dài.
- **`{narr:'…', vi:'…'}`**: lời người kể, không gắn với nhân vật nào. Phụ đề hiện kèm biểu tượng 📖.
- **`{sing:['Cat, cat, meow!', …], move:'clap'}`**: chant ôn ở cuối phim. Đọc theo nhịp, dừng 3 giây sau mỗi dòng để bé nói theo. Dùng lại cách chạy chant đang có.

### Động tác và hình ảnh mới

- `enter` và `exit`: nhân vật đi vào hoặc đi ra trong 1 giây.
- `feel:sad|surprised|sleepy|think`: bong bóng 💧 ❗ 💤 💭 trên đầu.
  - Con vật có emoji khác thì đổi mặt: 😺 😿 🙀 cho mèo.
  - Không dùng mặt đáng sợ.
- **Chuyển cảnh:** mờ dần 0,6 giây. Không cắt nhanh, không nháy sáng.
- **Máy quay:** phóng nhẹ tối đa 1,12 lần vào người đang nói, chuyển mượt trong 0,8 giây.
- **Nền:** thêm `river`, `beach`, `shop`, `garden`, `street`, `bedroom`, vẽ bằng code như các nền đang có. Không dùng tệp ảnh.

### Phụ đề, tiếng Việt, tốc độ

Tất cả lấy mặc định từ bảng "Luật theo giai đoạn", tính theo `lvl` của phim.
- `settings.enCap`: `'auto'|'on'|'off'`, mặc định `auto`.
  - Mầm non tắt: dải từ khoá có tranh vẫn hiện, chỉ ẩn dòng chữ.
  - Từ lớp 1 trở lên bật.
  - **Không có chế độ "chỉ từ khoá".** Kế hoạch L4 (lớp 6–7) đổi theo điều này.
- `settings.enSubVi`: `'auto'|'on'|'off'`.
  - Giá trị `true`/`false` cũ chuyển thành `on`/`off`.
  - Hàng hiện có ở `parent.js:286` đổi thành ba lựa chọn.
- **Mầm non khi tắt phụ đề.** Bé chạm vào tranh từ khoá trên dải `escn-keys` thì phim dừng. Bé nghe từ, cáo nói nghĩa tiếng Việt, rồi phim chạy tiếp. Cách này giống `gloss` hiện có.
- **Tốc độ.** `AIVoiceEn` nhận `length_scale` theo `lvl` của phim trong lúc phim chạy. Khi phim dừng thì trả lại mức cũ.

### Rạp phim (cửa 🎧 Nghe)

- **Kệ "🎬 Rạp phim".**
  - Phim xếp theo bộ (`series`). Mỗi phim có ảnh bìa vẽ từ nhân vật và từ khoá đầu tiên trên canvas nhỏ, chỉ vẽ một lần rồi giữ trong bộ nhớ.
  - Chỉ hiện phim của cấp bé đang học và cấp trước đó.
- **"Phim của tuần".** Phim của chủ đề bé đang học được đặt đầu kệ trong 5 ngày.
  - Lần xem thứ hai trở đi, cáo nói "Lần này con nói cùng cáo nhé!".
  - Các nhịp `together` và `wait` vẫn giữ nguyên, chỉ thêm lời mời ở đầu.
- **Hết phim.**
  - Như hiện nay: "🔁 Xem lại / ✅ Xong".
  - Thêm "➡️ Phim tiếp" nếu bộ còn tập. Phim tiếp chỉ chạy khi bé bấm.
- **Mầm non xem 3 phim liền** (`store` đếm theo buổi): cáo ngáp, nói "Mình đi chơi một chút nhé?". Bé vẫn bấm xem tiếp được. Không khoá.
- **Khu bố mẹ:**
  - "Số phim tối đa mỗi ngày", mặc định không giới hạn.
  - "Phim đã xem", lấy từ `enScn`, ghi số lần xem lại.

### Kỹ thuật

- Chỉ vẽ lại khi có chuyển động. Khi đang chờ bé, vẽ ở 15 khung hình/giây hoặc chỉ vẽ phần nhấp nháy.
- Khi dừng phim thì đặt `cv.width=0` (trùng TA1, không làm hai lần).
- Bộ hẹn giờ chờ dừng khi `document.hidden` và chạy tiếp khi quay lại.

### Sửa 15 cảnh cũ cho đạt chuẩn mới

- 3 cảnh mầm non và 12 cảnh lớp 1 phải qua công cụ kiểm của PHIM1.
- Viết thêm nhịp `wait` và `do`, và lặp từ đích cho đủ số lần. Hiện mỗi từ chỉ có 2–4 lần.
- Giữ `id` cũ để sổ `enScn` không mất.

### Test `english-film-v2`

1. Kịch bản cũ chỉ có `beats` vẫn chạy hết.
2. `scenes` có 2 cảnh: có chuyển cảnh, đổi nền.
3. `wait`: không có tiếng bé thì nói mẫu đúng 2 lần, rồi tự đi tiếp. Tổng thời gian chờ ≤ 12 giây (đồng hồ giả lập).
4. `ask`: không chạm thì sau 20 giây tự đi tiếp.
5. Phụ đề mặc định: mầm non ẩn, lớp 1 hiện. Câu tiếng Việt mặc định: lớp 5 hiện, lớp 8 ẩn.
6. Không có `sfx.bad`/`oops` trong toàn bộ luồng phim.
7. Hết phim thì không tự phát phim tiếp.
8. Mầm non: phim thứ 3 xong thì cáo gợi ý nghỉ, và nút xem tiếp vẫn dùng được.
9. `length_scale` trả lại mức cũ khi thoát phim.
10. Canvas `width=0` sau khi dừng.

## PHIM1. Công cụ kiểm phim `tools/en_film_check.mjs`

- Dùng lại phần tách từ, CEFR-J và danh sách từ theo cấp của `tools/en_check.mjs`. Đọc mọi tệp `js/en-scenes/*.js`.
- Với mỗi phim, kiểm theo bảng "Luật theo giai đoạn":
  - **Độ phủ từ đã biết.**
    - Mầm non và lớp 1–3 dùng cách của `en_check`: từ chủ đề, từ chức năng của cấp, từ ôn.
    - Lớp 4 trở lên tính phần trăm theo CEFR-J của cấp.
  - **Số lần nghe từ đích.**
    - Đếm trong `say`, `ask`, `yes`, `wait`, `narr`, `sing`, `choose.say`.
    - Gộp số nhiều theo cách `base()` sẵn có.
    - Mạch phim bộ: cộng dồn theo `series` cho đủ ≥ 7.
  - **Số lần hình lên màn** (mầm non, lớp 1–3): đếm các `act` có `hold`, `show`, `fly`, `hug`, `eat`, `give`, `touch` mang tên từ, cộng `ask` có `tap` là từ đó, cộng `do`.
  - **Số điểm dừng** (`ask`, `wait`, `do`, `choose`) nằm trong khoảng cho phép.
  - **Câu dài nhất.**
  - **Thời lượng ước tính** theo công thức trong bảng.
  - **Dung lượng** của mục khi đã `JSON.stringify`.
  - **`act`** chỉ dùng động tác có trong `ACTS`. Nhân vật có trong `CAST`, nền có trong `BGS`. Từ trong `do` có cử chỉ trong `enGest`.
  - **`tips`:** có 1–3 câu tiếng Việt cho bố mẹ.
- **Đầu ra.**
  - Bảng: mỗi phim một dòng, mỗi luật một cột, ghi ✔ hoặc số đo.
  - Lỗi thì mã thoát 1.
  - Có `--json` cho test.
- **Test `en-film-check`.**
  - Chạy công cụ trên toàn bộ phim đang có: phải sạch.
  - Thêm 3 kịch bản hỏng làm mẫu, mỗi cái phải báo đúng luật bị vi phạm:
    - thiếu số lần lặp;
    - câu dài;
    - từ vượt cấp.

## PHIM2. Phim mầm non: 24 phim (`js/en-scenes/mn.js`)

- **8 chủ đề, mỗi chủ đề 3 phim.**
  - Chủ đề: 3 chủ đề đang có cộng 5 chủ đề của TA2 (Family, Toys, Food, Feelings, Shapes).
  - **Phim 1, "Gặp bạn":** giới thiệu 4–6 từ, mỗi từ một cảnh nhỏ.
  - **Phim 2, "Chuyện nhỏ":** có một rắc rối nhỏ, ví dụ gấu tìm mèo hay thỏ làm rơi đồ, gỡ xong trong khoảng 1 phút. Dùng lại các từ của phim 1.
  - **Phim 3, "Hát cùng cáo":** cảnh vui động, kết bằng `sing` và nhiều nhịp `do`.
- **Nhân vật cố định:** cáo dẫn, thêm gấu và thỏ. Mỗi chủ đề có thêm tối đa 1 nhân vật khách.
- **Bộ phim:** `series:'cao-mn'`, `ep` đánh theo chủ đề.
- **Luật:** mỗi phim qua `en_film_check`, rồi ghi tên phim vào Phiếu duyệt nhanh.

### Kịch bản mẫu (chuẩn để viết các phim khác)

Phim 1 chủ đề Animals:
- Từ đích: cat, dog, duck, fish.
- Chỉ dùng từ chủ đề, `EN_MN_FUNC` và tiếng kêu đã có.
- Mỗi từ nghe ≥ 8 lần, hình lên màn ≥ 3 lần, 8 điểm dừng.

```js
animals:{ id:'animals-scene', topic:'animals', kind:'film', lvl:'mn', series:'cao-mn', ep:1, title:'Cat, Dog, Duck, Fish',
  keys:['cat','dog','duck','fish'],
  scenes:[
   { bg:'farm', cast:['fox','bear'], beats:[
     {who:'fox', say:'Hello! Look at me!', act:'enter', vi:'Xin chào! Nhìn mình nè!'},
     {who:'bear', say:'Look! A cat!', act:'show:cat', vi:'Nhìn kìa! Một con mèo!'},
     {who:'fox', say:'A cat! I see a cat. Meow!', act:'point', vi:'Con mèo! Mình thấy con mèo. Meo!'},
     {who:'fox', wait:'Cat! Meow!', vi:'Con nói cùng cáo nhé: Cat!'},
     {who:'fox', do:'cat'},
     {who:'bear', say:'I love my cat.', act:'hug:cat', vi:'Mình thương con mèo của mình.'} ]},
   { bg:'park', cast:['fox','bear'], beats:[
     {who:'bear', say:'Woof! Woof! I hear a dog.', act:'feel:think', vi:'Gâu gâu! Mình nghe tiếng chó.'},
     {who:'fox', say:'Look! A dog! The dog is my dog.', act:'hold:dog', vi:'Nhìn kìa! Con chó! Đó là chó của mình.'},
     {who:'fox', ask:'Where is the dog?', tap:'dog', yes:'Yes! The dog! Woof!', vi:'Con chó đâu?'},
     {who:'fox', wait:'Dog! Woof!', vi:'Con nói: Dog!'},
     {who:'fox', do:'dog'},
     {who:'bear', ask:'Where is the cat?', tap:'cat', yes:'Yes! The cat! Meow!', vi:'Con mèo đâu?'} ]},
   { bg:'river', cast:['fox','bunny'], beats:[
     {who:'bunny', say:'Quack! Quack! I hear a duck.', act:'enter', vi:'Cạp cạp! Mình nghe tiếng vịt.'},
     {who:'fox', say:'Look! A duck! And a fish!', act:'show:duck', vi:'Nhìn kìa! Con vịt! Và con cá!'},
     {who:'bunny', say:'One fish, two fish, three fish!', act:'show:fish', vi:'Một, hai, ba con cá!'},
     {who:'fox', ask:'Where is the duck?', tap:'duck', yes:'Yes! The duck! Quack!', vi:'Con vịt đâu?'},
     {who:'fox', do:'duck'},
     {who:'bunny', wait:'Fish! Fish!', vi:'Con nói: Fish!'},
     {who:'fox', ask:'Where is the fish?', tap:'fish', yes:'Yes! The fish!', vi:'Con cá đâu?'},
     {who:'fox', do:'fish'} ]},
   { bg:'park', cast:['fox','bear','bunny'], beats:[
     {sing:['Cat, cat, meow!','Dog, dog, woof!','Duck, duck, quack!','Fish, fish, fish!'], move:'clap'},
     {who:'bear', ask:'Where is the duck?', tap:'duck', yes:'Yes! I love the duck!', vi:'Con vịt đâu?'},
     {who:'fox', say:'Cat, dog, duck, fish. I love my cat, my dog, my duck and my fish!', act:'dance', together:true, vi:'Mèo, chó, vịt, cá. Mình thương tất cả!'} ]} ],
  tips:['Hỏi con: Gấu ôm con gì? Con vịt kêu thế nào?', 'Bố mẹ làm cử chỉ vuốt râu mèo để con nói "cat".'] }
```

Ghi chú về kịch bản mẫu:
- Câu cuối dài hơn 5 từ, nên trong bản thật phải tách thành hai câu: "Cat, dog, duck, fish!" và "I love my cat and my dog!".
- `en_film_check` sẽ báo câu cuối, và đó là cách kiểm công cụ có chạy đúng.

### Test `english-film-mn`

- 24 phim có đủ 8 chủ đề × 3.
- Mọi phim qua `en_film_check`.
- Không có emoji > 12.
- Mở và chạy hết 1 phim mỗi chủ đề bằng đồng hồ giả lập.

## PHIM3. Phim lớp 1: 24 phim (`js/en-scenes/g1.js`)

- 12 chủ đề lớp 1, mỗi chủ đề 2 phim:
  - phim 1 là cảnh cũ đã sửa ở PHIM0;
  - phim 2 là "Chuyện nhà Nam".
- Bộ phim `series:'nha-nam'`, nhân vật Nam, Mai, mẹ, bố, em bé, có cáo và gấu ghé chơi.
- Phim 2 có một nhịp `choose`.
- Rắc rối nhẹ kiểu hài nhầm lẫn: Nam gọi nhầm màu, gấu đếm sai và bé sửa giúp.
- Test `english-film-g1`: như PHIM2, thêm điều kiện phụ đề bật và từ đích được tô sáng.

## PHIM4. Nhân vật vẽ bằng code cho lớp 6 trở lên, truyện tranh động, phim nhắn tin

Làm trước L4 (phim bộ tuổi teen mùa 1).

- **Bộ nhân vật `js/en-figures.js`.**
  - Tạo nhân vật từ các phần: dáng đầu, tóc (6 kiểu), màu da (4), áo (6), mắt và miệng theo cảm xúc (vui, buồn, ngạc nhiên, nghĩ, cười to), tay theo tư thế (chỉ, vẫy, khoanh, cầm điện thoại).
  - Vẽ bằng đường mềm, màu dịu (QUY-TAC). Phong cách gần thật, như yêu cầu của chủ dự án về hình vẽ.
  - Dùng lại cách vẽ code của 20 món đồ Studio ở bản 189.
- **`kind:'comic'`.**
  - Mỗi cảnh là 1–3 khung tranh trượt nhẹ.
  - Bong bóng thoại hiện chữ theo giọng, chạm chữ thì giải nghĩa như hiện tại.
- **`kind:'chat'`.**
  - Màn hình điện thoại vẽ bằng code.
  - Tin nhắn hiện dần, Piper đọc từng tin, mỗi nhân vật một màu bong bóng.
  - Có emoji phản hồi.
- **Giọng luân phiên theo tập:** nếu đã tải cả hai giọng, tập lẻ dùng giọng Mỹ, tập chẵn dùng giọng Anh. Không nạp hai giọng cùng lúc.
- **Chỗ "em chọn":** một nhịp `choose` có 2 hướng, mỗi hướng 2–3 câu rồi nhập lại mạch chính.
- **Test `english-film-teen`:**
  - không có emoji nhân vật trong `kind:'comic'` và `'chat'`;
  - đổi giọng theo tập;
  - đúng một giọng trong RAM;
  - phụ đề mặc định bật, câu tiếng Việt mặc định tắt ở lớp 8.

## PHIM5. Nói đuổi và nghe chép (lớp 9–12, dùng được trên mọi phim)

- **🗣️ Nói đuổi.**
  - Phát từng câu, rồi chờ một khoảng bằng độ dài câu × 1,2 để em nói theo. Sau đó sang câu kế.
  - Có nút "nghe lại câu này".
  - Không ghi âm, trừ khi bố mẹ đã bật `KidRec`.
  - Không chấm điểm.
- **✍️ Nghe chép.**
  - Mỗi câu ẩn một từ đích. Em chọn từ trong 3 thẻ, hoặc gõ nếu bật bàn phím.
  - Sai thì hiện từ đúng và đọc lại câu, không âm báo sai.
- **🔗 Nối âm.** Kịch bản có thể ghi `link:'gonna'` trên câu. Phụ đề hiện chữ nhỏ "going to → gonna" ở phần "vì sao".
- **Gợi ý lịch.** Thẻ nhỏ ở khu bố mẹ: "20 phút nói đuổi, 2 lần một tuần".
- **Test `english-film-shadow`:**
  - thời gian chờ đúng tỉ lệ;
  - không gọi `getUserMedia` khi `KidRec` tắt;
  - nghe chép không có âm báo sai.

## Phim theo lớp (dùng luật trên, làm cùng kế hoạch của lớp đó)

| Lớp | Kế hoạch | Thay đổi so với kế hoạch cũ |
|---|---|---|
| 2 | F5 | Tăng từ 6 lên 2 phim mỗi chủ đề. Luật lớp 1–3. |
| 3 | H8, I6 | 2 phim mỗi chủ đề, khoảng 22 phim. Kiểu dừng hội thoại hai chiều I5 là nhịp `choose` hoặc `wait`. |
| 4 | J7, K7 | "Chuyện nhà Cáo" mùa 1, 30 tập. Tốc độ 1,0, câu tiếng Việt mặc định bật, 1–3 điểm dừng. Thẻ "Kể lại cho cáo" trước khi xem lại. |
| 5 | O6 | Mùa 2, 30 tập, cùng luật lớp 4. |
| 6–7 | L4, M3 | Phim bộ tuổi teen mùa 1–2, mỗi mùa 30 tập, dùng `comic`/`chat` (PHIM4). **Bỏ `enCap:'keys'`.** |
| 8–9 | P | Tiếp mạch mùa 2 nếu kế hoạch P chưa có phim. Câu tiếng Việt mặc định tắt. |
| 10–12 | mùa 3 (`teen3.js`) | 20 tập. Thêm 10 tập "Podcast của Linh và Tom": phỏng vấn và tranh luận, có nói đuổi và nghe chép (PHIM5). |

## Đo sau khi phát hành

Dùng sổ `enScn`, không gửi đi đâu.
1. Bé mầm non có trả lời trong 7 giây không. Ghi số lần `wait` hết giờ.
2. Số lần xem lại mỗi phim. Mục tiêu 3 lần trở lên trong tuần.
3. Mầm non có thường xem tới phim thứ 3 không.
4. iPad cũ: nhịp hình khi chờ bé, và độ trễ khi đổi `length_scale`.

## Quyết định đã chốt (phiên nghiên cứu, 2026-12-18)

1. Thứ tự: PHIM0–3 làm sau EN-FIX và TA1, trước V0c.
2. Phụ đề và câu tiếng Việt mặc định theo bảng ở trên. Bỏ chế độ "chỉ từ khoá".
3. Chờ bé nói 7 giây, hỏi lại 4 giây, rồi tự đi tiếp. Điểm dừng chọn tranh: 10 giây thì nhấp nháy gợi ý, 20 giây thì tự đi tiếp.
4. Không tự phát phim tiếp. Mầm non xem 3 phim thì cáo gợi ý nghỉ, không khoá.
5. Nội dung phim do phiên làm mã viết, qua `en_film_check`, rồi ghi vào Phiếu duyệt nhanh.
