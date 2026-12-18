# Kế hoạch: Thế giới tiếng Anh đẹp và đa dạng (EW1 → EW6)

Ngày: 2026-12-18
Báo cáo: `reports/Thế giới tiếng Anh đẹp và đa dạng.md`. Ảnh chụp bản 203 dùng để so sánh: chạy lại bằng một script tạm trong `tests/` (cách làm ghi ở cuối kế hoạch).
Liên quan: `2026-12-18-rap-phim-tieng-anh.md` (PHIM0–5), `2026-12-18-the-gioi-tieng-anh-hap-dan.md` (TA0–4), `img/map/README.md` (phong cách tranh).

## Ý chính

Chủ dự án thấy hoạt cảnh còn sơ sài, Rạp phim nên bỏ kiểu hàng cuộn ngang, và các phần của thế giới tiếng Anh nên đẹp và đa dạng hơn để bé thích. Phần học (nhịp chờ, lặp từ, không phạt) giữ nguyên. Kế hoạch này chỉ đổi **hình ảnh, bố cục và kiểu chơi**.

## Thứ tự (phiên nghiên cứu chốt)

**DO1 (xong) → EW1 → EW2 → EW3 → EW4 → PHIM3 → EW5 → EW6 → các việc còn lại của hàng đợi (CM, PA, LT, DO2, V0c…)**

- Đưa EW1–EW4 lên trước PHIM3 để 24 phim lớp 1 viết sau dùng luôn nhân vật và nền mới.
- Kế hoạch PHIM sửa như sau:
  - Dòng "Nhân vật" của bảng luật giai đoạn: mầm non đến lớp 5 dùng **nhân vật rối giấy EW3**.
  - PHIM4 giữ phần người gần thật cho lớp 6 trở lên, dựng trên cùng bộ máy `js/en-figures.js` của EW3.

## Quy tắc chung (không đổi)

- Pastel dịu, không chói, không nhấp nháy. Chuyển động chậm và mềm, ≤ 1 chuyển động lớn mỗi lúc. Không cắt cảnh nhanh.
- Không ⭐, không rương, không đếm ngày, không hộp thoại khi bé đang chơi. Lời nào cho bố mẹ thì đặt ở trang bố mẹ.
- Không tải tranh hay video lớn: nhân vật và nền vẽ bằng code, đồ vật dùng `img/tw/*.svg` có sẵn (Twemoji, CC BY 4.0, đã ghi công). Thiếu tệp thì vẽ bằng emoji của máy.
- Không mp3: mọi câu do Piper đọc, không có Piper thì giọng máy đọc.
- Không chặn giao diện: vẽ tranh nặng sau khi màn đã hiện. Ảnh bìa và nền vẽ một lần rồi giữ trong bộ nhớ (giới hạn số lượng). Khi dừng phim thì `cv.width=0` như hiện nay.
- Câu tiếng Anh mới cho bé nghe (lời cáo trong trò mới) qua `tools/en_check.mjs`. Lời ngắn ghép từ từ của chủ đề thì phiên làm mã tự quyết (quyền chủ dự án đã giao). Truyện và phim mới vẫn theo luật đã có.
- Mọi màn phải vừa iPad 1024×768, iPad dọc 768×1024, iPad mini dọc, điện thoại 390×844 và 375×667. Nút ≥ 56 px trên iPad, ≥ 44 px trên điện thoại.

---

## EW1. Rạp phim xếp lại, gộp Hoạt cảnh

### Bố cục Rạp phim (`cinema()` trong `js/english-world.js`)
1. **Băng "Phim của tuần" ở đầu.**
   - Một thẻ ngang to: iPad ngang cao khoảng 30% màn, điện thoại khoảng 22%.
   - Ảnh bìa lớn bên trái. Bên phải là tên phim to, số tập và nút ▶ tròn to.
   - Phim này **không lặp lại** thành một thẻ thứ hai bên dưới. Trong lưới, thẻ của nó chỉ có thêm dấu 📅 nhỏ.
2. **Dải chọn bộ:** mỗi bộ là một nút tròn to (ảnh nhân vật chính của bộ và tên bộ), xếp thành một hàng.
   - Có ≤ 4 bộ: hàng vừa màn, không cuộn.
   - Có hơn 4 bộ: mới cho cuộn ngang, có mũi tên ‹ › to ở hai đầu.
   - Mặc định chọn bộ của cấp bé đang học.
3. **Lưới phim cuộn dọc** của bộ đang chọn:
   - Số cột: iPad ngang 3; iPad dọc 2 (≥ 744 px thì 3); điện thoại 2.
   - Thẻ có ảnh bìa 16:10, tên phim to (2 dòng, cắt bằng `…`) và hàng dấu nhỏ ở dưới.
   - Phim chia nhóm theo chủ đề. Tiêu đề nhóm là tranh chủ đề kèm tên (`🐾 Animals`), xếp theo thứ tự `ep`.
4. **Bỏ** `.ewfilms` cuộn ngang và thanh cuộn xám.

### Ảnh bìa riêng cho từng phim (`EnScene.cover`)
- Vẽ bằng chính bộ máy vẽ cảnh, ở cỡ 320×200:
  - nền của **cảnh 1** (EW4, chưa có EW4 thì dùng nền cũ);
  - **tối đa 2 nhân vật** của cảnh 1 (EW3, chưa có thì dùng emoji);
  - **2–3 đồ vật** lấy từ `keys`, xếp như đang cầm hoặc đứng cạnh nhân vật.
- Góc trên trái: số tập trong vòng tròn nhỏ. Viền thẻ theo màu chủ đề (`t.c`).
- Phim `colors-*`: vật mang màu là quả bóng hay bông hoa tô đúng màu, không dùng chấm tròn trơn.
- **Hai phim cùng chủ đề phải có bìa khác nhau.** Test so điểm ảnh của các bìa: không cặp nào giống nhau quá 85%.
- Vẽ sau khi lưới đã hiện, mỗi lần một bìa (`requestIdleCallback`, không có thì `setTimeout`). Giữ trong `covers` tối đa 60 bìa; vượt thì bỏ bìa cũ nhất.

### Dấu trạng thái (không chữ, không số đếm)
- Phim chưa xem: dải "Mới" nhỏ ở góc, màu pastel.
- Phim đã xem: dấu ✓ nhỏ. Bỏ 🔁.
- Phim nên xem tiếp: phim đầu tiên chưa xem của bộ, theo `ep`. Thẻ có viền sáng mờ "thở" chậm (4 giây một nhịp). Có `prefers-reduced-motion` thì tắt hiệu ứng thở.

### Gộp "Hoạt cảnh" vào màn Nghe
- Màn 🎧 Nghe bỏ hai cửa "🎬 Hoạt cảnh" và "🍿 Rạp phim".
- Thay bằng một hàng **"🎬 Phim của chủ đề"**: 1–3 thẻ bìa phim của chủ đề (cùng kiểu thẻ với lưới), chạm là vào xem trước rồi xem phim. Bên dưới là truyện và chant như cũ.
- Lối vào Rạp phim (xem mọi phim) chuyển lên màn chọn chủ đề thành một nút to "🍿 Rạp phim". Khi có EW5 thì nút này thành tòa nhà rạp phim trên đảo.
- `scene()` cũ chuyển thành mở phim 1 của chủ đề, để các lối gọi cũ vẫn chạy.

### Test `ew1-cinema`
- iPad ngang, iPad dọc, điện thoại: `.ewcinema` không có phần tử nào cuộn ngang (trừ dải bộ khi có hơn 4 bộ). Mọi thẻ của nhóm đầu tiên nằm trọn trong chiều ngang.
- Phim của tuần chỉ xuất hiện một lần dưới dạng thẻ to.
- Bìa của 9 phim mầm non đôi một khác nhau (so điểm ảnh ≤ 85% giống).
- Màn Nghe có hàng "Phim của chủ đề" với đúng số phim của chủ đề, và không còn cửa `ewd-scene`.
- Chạm thẻ thì mở xem trước của đúng phim.

---

## EW2. Khung phim to, gọn, biết ai đang nói

- **Khung phim** (`.escn-box` cùng canvas):
  - Rộng 100% vùng nội dung. Cao bằng chiều cao còn lại trừ phụ đề và dải từ, giữ tỉ lệ 16:9, tối thiểu 4:3 khi máy dọc.
  - iPad ngang: khung cao ≥ 60% màn hình.
  - Không còn khoảng trống lớn phía dưới. Đo bằng test: tổng chiều cao (khung, phụ đề, dải từ) ≥ 85% chiều cao vùng nội dung.
- **Phụ đề và dải tranh từ** sát dưới khung. Phụ đề cỡ chữ ≥ 24 px trên iPad.
- **Ai đang nói:**
  - Nhân vật `speaker` nhún nhẹ: lên xuống 3% chiều cao, chu kỳ 0,5 giây.
  - Miệng mở khép (EW3). Các nhân vật khác đứng yên, thở nhẹ.
  - Bỏ biểu tượng 👂 bay. Khi chờ bé nói, nhân vật đó nghiêng đầu, đưa tay lên tai (tư thế `listen`).
- **Xem trước từ** (`EnScene.preview`): giữ nội dung, nhưng các thẻ từ xếp trên nền cảnh 1 của phim, mờ 30%, để bé thấy mình sắp "vào" cảnh nào. Nút "▶ Xem phim" to, ở giữa.
- **Test `ew2-stage`**: tỉ lệ chiều cao như trên ở iPad ngang, iPad dọc và điện thoại; không cuộn dọc trong lúc phim chạy.

---

## EW3. Nhân vật rối giấy vẽ bằng code (`js/en-figures.js`)

### Bộ máy
- Mỗi nhân vật là một **bộ khớp 2D**:
  - các phần: đầu, thân, tay trái, tay phải, chân trái, chân phải (mỗi phần là một `Path2D`);
  - thêm tai, đuôi, tóc tuỳ nhân vật;
  - mặt: mắt (mở / nhắm / cong vui / tròn ngạc nhiên), lông mày, miệng (5 hình: khép, hé, mở, cười, tròn "o").
- Tham số mỗi khung hình: `{x, y, scale, facing:±1, pose, mouth:0..1, blink:0..1, mood}`.
- **Tư thế** cho ACTS: `idle` (thở), `wave`, `hold` (một tay đưa ra, đồ vật ở bàn tay), `show` (hai tay đưa đồ ra trước), `point`, `hug`, `eat` (đưa đồ lên miệng), `jump`, `run` / `walk` (vung tay chân), `dance`, `clap`, `sleep` (nhắm mắt, đầu nghiêng), `touch:<bộ phận>` (tay chạm đúng chỗ: đầu, mũi, tai, mắt, miệng, tay, chân), `listen`, `think` (tay chống cằm), cùng `feel:sad|surprised|sleepy`.
- **Chuyển tư thế** nội suy 250–350 ms (ease-in-out), không giật.
- **Nháy mắt** ngẫu nhiên 3–6 giây một lần, mỗi lần 120 ms.
- **Miệng theo tiếng:**
  - Ưu tiên lấy mức âm từ Piper: `AIVoiceEn` phát qua WebAudio thì gắn một `AnalyserNode`, đo RMS mỗi khung hình, mở miệng theo mức âm (lọc mượt 60 ms).
  - Không có (giọng máy): dùng `speakRaw.onword` mở miệng 180 ms mỗi chữ, rồi khép dần.
  - Không cần nhép môi đúng âm.
- **Đồ vật** vẽ từ `img/tw/<mã>.svg`: nạp một lần, giữ `ImageBitmap`. Thiếu tệp thì vẽ emoji như cũ. Đồ vật ở tay theo đúng điểm bàn tay của tư thế.
- **Hiệu năng:**
  - Mỗi phần cơ thể vẽ bằng `Path2D` đã dựng sẵn, không dùng bộ lọc `ctx.filter` hay đổ bóng mờ mỗi khung hình.
  - Mục tiêu 60 khung hình/giây với 4 nhân vật trên iPad A12. Khi chờ bé thì vẫn 15 khung hình/giây như PHIM0.
  - `document.hidden` thì dừng.

### Dàn nhân vật (vẽ theo thứ tự này, nhân vật nào xong thì dùng ngay)
1. `fox` (cáo, dẫn chuyện), `bear`, `bunny`: đợt 1, đủ cho cả 9 phim mầm non.
2. `cat`, `dog`, `duck`, `frog`, `bird`, `monkey`: khách trong phim con vật.
3. `nam`, `mai`, `mom`, `dad`, `baby`, `grandma`, `grandpa`: nhà Nam–Mai cho lớp 1 (PHIM3).

### Phong cách
- Thú hoạt hình mềm như tranh bản đồ (`img/map`): đầu to (khoảng 40% chiều cao), mắt to tròn có điểm sáng, má hồng nhạt, viền nét đậm màu nâu sẫm (không đen tuyền) dày khoảng 3% chiều cao.
- Màu theo bảng pastel hiện có:
  - cáo: cam `#f29a5b`, bụng kem;
  - gấu: nâu `#b7835a`;
  - thỏ: trắng kem, tai trong hồng.
- Người (Nam, Mai…): tỉ lệ trẻ em, tóc và áo khác nhau rõ, da tự nhiên.
- Chủ dự án muốn tranh gần thật. Ở mầm non đến lớp 5, "gần thật" nghĩa là đúng hình dáng con vật, đúng màu thật, không quái dị. Ở lớp 6 trở lên thì theo PHIM4.

### Dùng trong phim
- `EnScene.CAST` thêm `fig:'fox'`.
- Nhân vật có `fig` thì vẽ bằng `EnFig.draw(ctx, fig, state)`, chưa có thì vẽ emoji như cũ.
- Đổi động tác `hold:cat` (emoji nhỏ đè lên mặt): đồ vật nằm ở bàn tay. Nếu đồ vật là một nhân vật nhỏ (mèo) thì vẽ mèo cỡ 45% đứng trong vòng tay.
- Phim cũ không phải sửa kịch bản: bộ máy tự ánh xạ `act` sang tư thế.

### Test `ew3-figures`
- Đủ 16 nhân vật đều vẽ được ở mọi tư thế, không có lỗi trên trang.
- Khi nhân vật nói, `mouth` > 0,3 ít nhất một lần mỗi chữ. Khi im lặng, `mouth` < 0,1.
- Nháy mắt xảy ra trong 8 giây.
- Phim mầm non chạy hết với giọng giả lập, không còn emoji nhân vật nào được vẽ (theo dõi lệnh `fillText` của cast).
- FPS trung bình ≥ 50 trên máy test với 4 nhân vật. Ghi lại số đo, chưa chặn nếu máy CI chậm.

---

## EW4. Nền tranh pastel nhiều lớp

- Vẽ lại 13 nền cũ và 6 nền PHIM0 (`EnScene.BGS`), mỗi nền 4 lớp:
  1. trời: dải màu, mặt trời hoặc trăng, mây;
  2. xa: đồi, núi, phố xa, mờ nhạt;
  3. giữa: nhà, cây, hàng rào, đồ đạc theo nơi;
  4. đất: cỏ, sàn, cát, có bóng nhẹ dưới chân nhân vật.
- Theo `img/map/README.md`: phẳng, pastel, ít chi tiết nhỏ, nét to rõ, không có chữ.
- Trong nhà (room, kitchen, class, bedroom, home, shop): tường có giấy dán tường hoa văn rất nhạt, cửa sổ nhìn ra trời, 2–3 đồ đạc to (giường, bàn, kệ sách, tủ bếp).
- **Chuyển động chậm, tối đa 2 thứ mỗi nền:** mây trôi (60 giây qua màn), lá hay hoa đung đưa (±3°, 4 giây), nước gợn (sóng sin rất nhẹ), đèn sao đêm lấp lánh chậm.
- **Lớp tĩnh vẽ một lần** vào `OffscreenCanvas` (không có thì canvas ẩn) theo cỡ khung, rồi giữ lại. Mỗi khung hình chỉ vẽ ảnh đó cộng các vật động.
- **Máy quay** (phóng ≤ 1,12 ở PHIM0): lớp xa trôi chậm hơn lớp gần (thị sai 0,5×), tạo chiều sâu nhẹ.
- Nền `night` dùng cho Giờ đi ngủ (TA3) phải dịu: xanh tím sẫm, không có màu trắng chói.
- **Test `ew4-bgs`:**
  - 19 nền vẽ được ở 3 cỡ;
  - không nền nào có hơn 2 vật động;
  - khung hình thường không gọi lại hàm vẽ lớp tĩnh (đếm số lần gọi).

---

## EW5. Đảo tiếng Anh (màn chọn chủ đề và màn chủ đề)

### Màn chọn chủ đề → tranh đảo
- Một tranh SVG `img/en/island.svg` theo phong cách `img/map` (biển, bãi cát, đồi, cầu gỗ). Trên đảo có các **nơi**, mỗi chủ đề một nơi:
  - Animals: nông trại.
  - Colors: vườn cầu vồng.
  - Head to toes: sân chơi.
  - Family: ngôi nhà.
  - Toys: cửa hàng đồ chơi.
  - Food: quầy bánh.
  - Feelings: bến thuyền mặt trời.
  - Shapes: lâu đài khối.
  - Chủ đề lớp 1: nhà Nam–Mai, trường, công viên…
- Mỗi nơi là một SVG riêng 400×320 nền trong suốt, giống cách làm `img/map`. Chủ đề chưa có tranh riêng thì dùng một bảng gỗ có biểu tượng chủ đề.
- Có **tòa nhà Rạp phim 🍿** (mở `cinema()`) và **bảng chữ cái 🔤** khi đã tới học kỳ 2 lớp 1.
- Avatar của bé (như `MapWorld`) và cáo đứng ở bến. Chạm một nơi thì cả hai đi tới đó (≤ 1,2 giây) rồi mới mở.
- Chủ đề "để ôn" (lớp dưới) nằm ở nửa đảo phía sau, màu nhạt hơn một chút, không khoá.
- Các bạn nhỏ đi lại (TA2, `enwKnown`) đi trên đường của đảo thay cho dải `.ewworld`.
- Điện thoại dọc: đảo cuộn dọc như bản đồ màn chính (dùng lại cách `map-col`).

### Màn chủ đề → nơi đó phóng to
- Nền là cảnh lớn của nơi đó, vẽ bằng bộ máy nền EW4 theo `bg` của phim 1 của chủ đề.
- **3 cửa** là 3 vật trong cảnh, mỗi vật có nhãn chữ to bên dưới:
  - 🎧 Nghe: cái loa hoặc máy hát;
  - 🎮 Chơi: hộp đồ chơi;
  - 🎤 Nói: cái micro trên sân khấu nhỏ.
- **Từ của chủ đề là nhân vật và đồ vật thật trong cảnh**, vẽ bằng EW3 hoặc Twemoji. Chạm vào thì vật nhún, cáo đọc từ. Việc này thay dải nút `.ewwords`.
- Cáo đứng trong cảnh và nói lời chào cũ.

### Test `ew5-island`
- Mọi chủ đề hiện được của bé đều có một nơi trên đảo, các nơi không đè nhau, vùng chạm ≥ 56 px.
- Chạm thì vào đúng chủ đề.
- Có lối vào Rạp phim.
- Điện thoại dọc cuộn được và vừa chiều ngang.

---

## EW6. Bốn kiểu chơi mới (cửa 🎮 Chơi)

Cả bốn trò dùng `enwPool(topic.words)`, chạy cho mọi chủ đề không cần dữ liệu riêng, nằm trong `js/en-play.js` (chỉ nạp khi mở). Mỗi lượt có 6–8 lần hỏi rồi dừng yên ("Xong rồi! Bye-bye!"), không âm báo sai, không đồng hồ, không ⭐.

1. **🔍 Tìm trong tranh (`find`)**
   - Cảnh lớn EW4 có 8–10 vật: từ của chủ đề lẫn vài vật nền, đặt ở vị trí ngẫu nhiên hợp lý.
   - Cáo: "Where is the frog?" Bé chạm đúng thì vật nhún, cáo nói "The frog! Ribbit!".
   - Chạm vật khác thì cáo gọi tên vật đó ("That's a duck!") rồi hỏi lại. Đây là nghe thêm một từ, không bị coi là sai.
   - Sau 10 giây vật cần tìm nhún nhẹ để gợi ý.
2. **🖍️ Tô theo lời cáo (`paint`)**
   - Dùng tranh nét của Phòng vẽ (`PICS`) có vật của chủ đề. Chủ đề Colors dùng mọi tranh.
   - Cáo: "Make the fish blue!" Bé chọn bút màu rồi chạm vùng.
   - Tô màu khác thì cáo nói "Oh, a green fish! Funny!" rồi nhắc lại một lần, không ép tô lại.
   - Tranh xong lưu vào bộ sưu tập Phòng vẽ, nên Góc của bé cũng thấy.
3. **🎈 Bóng bay từ (`balloon`)**
   - 3–4 quả bóng có hình, bay lên chậm (8–10 giây mới hết màn).
   - Cáo đọc một từ. Bé chạm đúng bóng thì bóng vỡ thành hoa giấy nhẹ, cáo nhắc lại từ.
   - Chạm bóng khác thì bóng nảy nhẹ và cáo gọi tên nó.
   - Bóng chưa ai chạm bay hết lên thì quay lại từ dưới. Không trừ, không thua.
4. **🎁 Hộp quà bí mật (`box`)**
   - Một hộp quà rung. Gợi ý lần lượt: tiếng con vật hoặc tiếng của đồ vật (Piper đọc "Meow!", "Quack!"; từ không có tiếng thì cáo nói "It's red." / "It's round."), rồi hé một góc hình.
   - Bé chọn trong 3 tranh. Cáo mở hộp: "It's a duck!".
   - Lớp 1 trở lên: câu gợi ý dùng mẫu câu của chủ đề.

### Cửa Chơi
- Tối đa 4 ô to. "Gặp từ" và "Bạn cáo nói nhầm" luôn có mặt.
- 2 ô còn lại xoay vòng mỗi ngày trong các trò: Trò Tiếng Anh, Một hay nhiều, Nghe và đưa, cùng 4 trò mới.
- Ô của trò bé chưa từng chơi có dải "🆕" nhỏ.
- Bé muốn chơi trò không có hôm nay: nút "➕ Trò khác" mở lưới đủ trò. Lưới này là một màn, không phải hộp thoại.

### Lời cáo (để `en_check` kiểm)
- Khung câu cố định:
  - `Where is the {w}?`, `The {w}!`, `That's a {w}!`, `Make the {w} {color}!`, `Oh, a {color} {w}! Funny!`, `What's in the box?`, `It's a {w}!`, `Xong rồi! Bye-bye!`;
  - tiếng kêu lấy từ trường chant hoặc cử chỉ của từ.
- `en_check` thêm mục kiểm các khung này với từ của mỗi chủ đề.

### Test `ew6-play`
- Mỗi trò chạy 6–8 lượt trên 3 chủ đề mầm non rồi dừng; không có âm `sfx.bad`; không có phần tử đồng hồ.
- Tô theo lời cáo lưu được tranh.
- Cửa Chơi có ≤ 4 ô; đổi ngày (giả lập `EnSeen.day`) thì đổi ô xoay vòng.

---

## Cách chụp ảnh để soát (phiên làm mã và phiên nghiên cứu)

Copy phần đầu `tests/integration.mjs` (khởi động Chrome và các hàm `boot`, `viewport`, `ev`) vào một tệp tạm `tests/_shot_*.mjs`. Gọi `openGame('enworld')`, bấm `.ewtopic` → `.ewd-listen` → `.ewd-cinema` → `.ewfilm` → nút xem phim, chụp bằng `Page.captureScreenshot` ở `ipad` và `phone`. Chụp xong xoá tệp tạm. Mỗi bản EW gửi kèm đường dẫn ảnh để phiên nghiên cứu soát.

## Đã chốt 2026-12-18 (phiên nghiên cứu, theo quyền chủ dự án giao)

- Rạp phim dùng lưới cuộn dọc kèm dải chọn bộ, không dùng nhiều hàng cuộn ngang.
- Gộp "Hoạt cảnh" vào hàng "Phim của chủ đề" ở màn Nghe.
- Nhân vật rối giấy vẽ bằng code cho mọi lứa tuổi. Không dùng tệp ảnh nhân vật, không dùng mô hình 3D: nhẹ, chạy offline, nhép miệng được.
- 4 trò mới: Tìm trong tranh, Tô theo lời cáo, Bóng bay từ, Hộp quà bí mật. Cửa Chơi xoay vòng, tối đa 4 ô.
- EW1–EW4 làm trước PHIM3.
