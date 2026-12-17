# Kế hoạch: Tiếng Anh lớp 2 – Bản F (học kỳ 1) và Bản G (học kỳ 2)

Ngày: 2026-12-17 · Nguồn chính: `reports/Tiếng Anh lớp 2 trọng tâm.md`. Đọc kỹ bảng 8 bước đọc, bảng 12 cảnh, bảng cặp âm, mục "Nghe trước, ghép câu có hỗ trợ" và phần kỹ thuật. Đọc thêm `reports/Giúp trẻ nắm tiếng Anh nhanh.md` và `QUY-TAC.md`.

**Thứ tự:** làm sau Bản C, D (lớp 1) và Bản E (bộ máy hoạt cảnh, giọng Anh-Anh, "Một hay nhiều?"), và sau lượt rà soát mọi môn của lớp 1, theo quy tắc mở rộng theo lớp. **Riêng F0 làm được ngay**, không cần chờ.

## Trọng tâm lớp 2

Bé **bắt đầu đọc tiếng Anh** bằng ngữ âm có hệ thống, và cuối mỗi buổi **đọc 2–3 phút cho bố mẹ nghe**. Lý do: thử nghiệm với 398 trẻ thấy bé chơi app ngữ âm một mình không có lợi ích; tổng hợp 19 nghiên cứu cho thấy có người lớn tương tác cùng là yếu tố duy nhất tạo khác biệt.

Song song có các việc sau:
- học từ theo **cảnh** (nơi chốn), không học cả bộ cùng loại;
- **nghe và làm** trước, rồi **ghép câu có hỗ trợ**, nói là tuỳ chọn;
- **phản hồi bằng hệ quả về nghĩa** thay vì báo sai;
- một truyện nghe 3–4 lần, mỗi lần một vai;
- trò nghe kỹ âm cuối, tổng khoảng 400 phút cả năm.

Sách lớp 2 chỉ dùng để đối chiếu trong khu bố mẹ.

## Quyết định (áp theo gợi ý trong báo cáo, chủ dự án đã giao áp đề xuất)

| Điểm | Quyết định |
|---|---|
| Bắt đầu đọc | Từ tuần đầu học kỳ 1 lớp 2. |
| Trình tự âm | 8 bước đã chỉnh cho tiếng Việt, theo bảng trong báo cáo. Dựa theo Letters and Sounds (DfES 2007, OGL). Mọi từ, câu, truyện do dự án tự viết. Ghi công trong mục Ghi công & giấy phép. |
| Nguyên âm ghép (ai, ee, oa, oo…) | Để sang lớp 3. |
| Tên chữ cái | Dạy từ bước 6, sau âm, kèm bài hát bảng chữ cái. |
| "Con đọc cho bố mẹ nghe" | Cuối mọi buổi đọc. Bỏ qua được. Không bao giờ khoá việc mở thế giới. |
| Âm đơn lẻ (/s/, /k/…) | Thử đưa thẳng ký hiệu âm vào giọng Piper trước. Nghe không rõ thì dạy qua vần (c… at → cat). **Không dùng file âm thanh trong cả hai cách.** |
| Số cảnh | 10 cảnh lõi + 2 cảnh nghe thêm. Khoảng 50–60 từ cảnh mới, cộng số 11–20 và 7 ngày, cộng 78 từ lớp 1 dùng lại. |
| Chế độ nhẹ nhàng khi chọn sai | Mở rộng tới lớp 2. Chọn sai không có âm báo sai, không có mặt buồn. |
| Trò cặp âm | Sau khoảng 400 phút thì chỉ ngừng gợi ý. Không khoá. |
| Giọng trong trò cặp âm | Luôn dùng giọng đang chọn. Chỉ mời nghe giọng kia khi giọng đó đã có trên máy. Không bao giờ tự tải. |
| Tên trên màn của bé | Tên cảnh riêng của app. Khu bố mẹ chỉ ghi "Tiếng Anh 2 Global Success – Unit N". |

## Quy tắc chung

- Giống các kế hoạch tiếng Anh trước:
  - không điểm, không chuỗi ngày, không phạt, sai không có âm báo sai hay mặt buồn;
  - bé tự chọn, có bạn đồng hành dẫn, học xong mở thêm thế giới;
  - mọi thứ chạy trong máy; tên hiện hai thứ tiếng kèm IPA theo giọng; emoji Unicode ≤ 12 (không dùng 🛝, dùng 🤸).
- **Không tạo, tải hay đóng gói tệp âm thanh nào (.mp3/.wav/.ogg/.m4a) cho câu chữ tiếng Anh.**
  - Mọi câu, từ và âm đọc bằng giọng AI Piper trong máy, giọng Mỹ hoặc Anh theo lựa chọn của bố mẹ.
  - Nội dung chỉ là dữ liệu văn bản, tải theo chủ đề khi mở, mỗi hoạt cảnh tối đa 5 KB.
- Từ, câu, truyện, chant và hoạt cảnh do AI viết phải qua `tools/en_check.mjs`, rồi **đưa chủ dự án duyệt trước khi commit**.
- Không chép bài, audio, hội thoại hay tên nhân vật của sách giáo khoa. Không dùng tài liệu Jolly Phonics.
- Làm trên nhánh `feat/them-noi-dung`. Chỉ stage file của mình. Phần đang có phiên khác sửa mà chưa commit thì chờ.
- Giữ CRLF của các file đang dùng CRLF.
- Mỗi bản một commit. Chạy toàn bộ test một lần ở cuối. Hỏi trước khi push lên main. Báo cáo bằng tiếng Việt.

---

## F0. Sửa nhỏ làm ngay (không cần chờ Bản E)

- `js/english.js`: đổi `gentle: g => g==='mn' || +g<=1` thành `+g<=2`, ở cả hai chỗ (khoảng dòng 2465 và 2504). Bé lớp 2 chọn sai không còn `sfx.bad` hay `Mascot.oops`.
- `likeQ` dạng "Do you like…?": có cả "Yes, I do." và "No, I don't.", và cả hai đều hợp lệ.
  - Rẽ nhánh theo 👍/👎, cáo đáp theo lựa chọn của bé ("You like soup! Me too!" / "No? OK. Do you like bread?").
  - Bỏ các phương án nhiễu kiểu bẫy dạng câu ("Yes, it is.", "I am six.").
- Test: bé lớp 2 chọn sai không gọi `sfx.bad`/`Mascot.oops`; `likeQ` nhận cả hai câu trả lời.

## Bản F: Lớp 2 học kỳ 1

**F1. Đường "📖 Đọc tiếng Anh" bước 1–5**
- Tệp dữ liệu `js/en-phonics.js` (`EN_PHON`), chỉ nạp khi mở, theo dạng trong phần kỹ thuật của báo cáo. Mỗi bước có các trường: `new`, `known`, `tricky`, `words`, `sent`, `trap`, `ipa`.
- Mỗi buổi 10–15 phút, gồm các phần:
  1. ôn;
  2. ghép bằng tai (cáo nói "/k/ … /æ/ … /t/", bé chạm tranh);
  3. âm mới (tranh to, âm, một câu tiếng Việt chỉ chỗ giống và khác, ví dụ "chữ d tiếng Anh đọc gần chữ đ");
  4. ghép chữ: 6–10 từ chỉ dùng âm đã học. Ô chữ trượt lại gần nhau, sáng theo giọng. Chạm từng ô thì nghe âm, chạm cả từ thì nghe từ;
  5. câu áp dụng;
  6. con đọc cho bố mẹ nghe (F2).
- **Ngưỡng 80% chạy ngầm:** qua bước khi bé đọc đúng ngay lần đầu ≥ 80% số từ, ở ít nhất 2 buổi khác ngày.
  - Chưa đạt thì không báo gì. App thêm vòng nhỏ đặt âm đã biết cạnh âm mới (cat cạnh cut).
  - Bé không bao giờ thấy phần trăm. Mỗi buổi luôn mở đầu bằng ôn.
- Từ khó (the, to, I…): 1–2 từ mỗi buổi. Phần "khó" của từ tô màu nhẹ, phần còn lại vẫn ghép âm.
- **Âm đơn lẻ:** thêm lối vào nhận thẳng ký hiệu âm trong `js/aivoice-worker.js`, bỏ qua bước `phonemize`. Thử /s/, /m/, /k/, /p/, /t/ và từ vô nghĩa ("zat") ở cả giọng Mỹ và giọng Anh.
  - Âm tắc bị chêm nguyên âm hoặc đọc thành tên chữ thì chuyển sang dạy qua vần.
  - Ghi kết quả thử vào báo cáo.
- Khung chữ tiếng Anh giữ màu riêng có nhãn 🌍, không cùng màn với chữ tiếng Việt.

**F2. "Con đọc cho bố mẹ nghe"**
- Màn cuối buổi hiện 1–3 câu vừa luyện, chữ to, nút 🔊 đọc mẫu (chữ sáng theo giọng).
- Lời dặn tiếng Việt cho bố mẹ: "Con đọc, bố mẹ chỉ cần nghe và chỉ tay theo từng chữ. Con dừng lâu thì bấm 🔊 cho con nghe mẫu, rồi con đọc lại."
- Hai nút đều tích cực: "Con tự đọc" và "Con đọc cùng app". Ghi `{date, step, self}` vào kho của bé. Chỉ khu bố mẹ đọc kho này.
- Bỏ qua được. Không có bố mẹ thì buổi vẫn kết thúc bình thường, bạn đồng hành gợi nhẹ "Tối nay đọc cho mẹ nghe câu này nhé!".
- Tuỳ chọn ghi âm, nghe lần đầu cạnh lần gần nhất, dùng lại thẻ đọc to của Studio.

**F3. Ghép âm thay `eSpell`**
- `eSpell` (xếp chữ cái) đổi thành ghép âm: dùng `fmt:'order'`, mỗi ô là một âm, có `say` là ký hiệu âm, không phải tên chữ.
- Chỉ lấy từ trong `EN_PHON` tới bước hiện tại.
- Nếu Bản C chưa chuyển `eSpell` khỏi lớp 1 thì chuyển luôn.

**F4. Cảnh 1–6**
- Thêm vào `EN_TOPICS` với `lvl:2, term:1` các cảnh: 🎂 Tiệc của Gấu, 🏫 Lớp học vui, 🤸 Ra sân chơi, 😀 Bé thấy thế nào?, 🐔 Trang trại của ông, 🍳 Bếp nhà mình.
- Mỗi cảnh dùng đủ các trường của lớp 1, thêm `grammar`, `phon`, `pairs`. Từ, khung câu và ngữ pháp "nhìn thấy nghĩa" theo bảng trong báo cáo: một/nhiều -s, in/on/under, can/can't, cảm xúc → việc cần làm, there is/are và this/that, like/don't like.
- Từ có dấu \* trong báo cáo phải qua `en_check` với CEFR-J.
- Mỗi cảnh có 1–2 từ của hai cảnh trước.
- Thêm `NEW_GAMES` cho phần mới.

**F5. Hoạt cảnh lớp 2 (bộ máy Bản E)**
- Thêm hai loại điểm dừng vào **bộ máy**:
  - `do`: bé kéo vật tới chỗ, cảnh diễn theo chỗ bé thả.
  - `build`: bé ghép thẻ vào khung, cảnh diễn đúng câu bé ghép.
- Chỗ thả hoặc câu ghép khác ý cáo thì cảnh vẫn diễn đúng điều bé làm. Cáo nói câu hệ quả ("On the box! Can you put it under?") rồi mời làm lại. Không có `sfx.bad`.
- 6 hoạt cảnh của cảnh 1–6 trong `js/en-scenes/g2.js` (dữ liệu văn bản, tối đa 5 KB mỗi mục).

**F6. Truyện 4 vai** cho cảnh 1–6, mỗi vai vào một ngày khác nhau:
1. nghe và xem;
2. nghe rồi chọn tranh;
3. nghe rồi xếp 3–4 tranh;
4. kể lại bằng cách kéo tranh kèm câu có sẵn (ai, ở đâu, chuyện gì, kết thúc ra sao).

Truyện 6–8 trang, mỗi trang tối đa 2 câu, mỗi câu tối đa 8–9 từ. Không chấm lời kể.

**F7. Lọc và nói theo cảnh**
- `ENG[2]` bỏ `picWord(EN_PICS)`. Thay bằng hàm lấy từ của các cảnh `lvl:2` đã mở: khi vào từ Thế giới thì theo cảnh đang chọn, khi vào trò thường thì trộn có trọng số cho từ ít ngày gặp.
- `letterQ` ở lớp 2 theo bước đọc.
- `studio-plan.js` lấy từ và `frame` của cảnh lớp 2 cho thẻ Bé nói tiếng Anh.

**F8. "🎧 Nghe kỹ nào" mức 1:** một/nhiều -s /s/ và /z/ (cat/cats, dog/dogs…), mở rộng từ "Một hay nhiều?" của Bản E. Giữ tỉ lệ đúng 80–90%.

**F9. `en_check`**
- Ngưỡng theo `t.lvl` thay cho kiểu `g1 = lvl !== 'mn'`. Lớp 2: tối đa 2 câu mỗi trang, 9 từ mỗi câu.
- Thêm `EN_G2_FUNC`: can, can't, there, are, this, that, these, those, do, don't, by, next to.
- **Kiểm câu đọc ghép được:** mọi `words`/`sent` của bước N chỉ dùng âm của bước ≤ N, cộng `tricky`. Đối chiếu bằng CMUdict (`tools/ipa_us.mjs`).
- Kiểm `do`/`build` của hoạt cảnh: `drag`/`to` có trong `cast` hoặc nền, `fill` có trong từ của cảnh.

**Test Bản F** (`english-g2`):
- Câu đọc bước 1–5 ghép được theo bước. Ngưỡng 80% cần 2 ngày khác nhau.
- Màn "Con đọc cho bố mẹ nghe" có hai nút và bỏ qua được. Kết quả chỉ hiện ở khu bố mẹ.
- Ghép âm dùng ký hiệu âm, không dùng tên chữ.
- 6 cảnh có `phon`, `grammar`, `frame`, truyện và ít nhất 2 mẫu câu.
- Điểm dừng `do`/`build` diễn đúng điều bé làm, không có âm báo sai.
- Hoạt cảnh tối đa 5 KB, chỉ nạp khi mở. Không có yêu cầu nào tới tệp âm thanh.
- `ref` chỉ hiện ở khu bố mẹ. Emoji qua test emoji-old-ipad.

## Bản G: Lớp 2 học kỳ 2

**G1. Bước đọc 6–8**
- Bước 6: j v x y z qu, bắt đầu tên chữ cái kèm bài hát bảng chữ cái. Bước 7: sh ch th ng. Bước 8: phụ âm liền nhau (CCVC, CVCC) và -s/-z.
- Mỗi chữ Global Success 2 dạy (p k s r q x j v y z) và "sh" đều có trong một bước.
- Bẫy tiếng Việt theo bảng: x cuối là /ks/; z không phải "d" tiếng Việt; th không đọc thành t/d; không chêm nguyên âm vào cụm phụ âm; không bỏ -s.

**G2. Cảnh 7–12**
- Các cảnh: 🦓 Vườn thú, 🛒 Đi chợ cùng mẹ (số 11–20), 👕 Mặc gì đây? (thời tiết), 🚌 Một tuần của Nam (7 ngày), 🏖️ Ra biển và 🏕️ Cắm trại (hai cảnh nghe thêm).
- Mỗi cảnh có hoạt cảnh, truyện 4 vai và khung câu.
- Truyện cảnh 12 (Cắm trại) dùng được cho "Truyện tiếng Anh hôm nay" trước giờ ngủ.

**G3. "🎧 Nghe kỹ nào" mức 2–6** theo bảng cặp âm trong báo cáo: có hay không âm cuối, âm tắc cuối, âm xát cuối, cụm phụ âm đầu, âm khó với tiếng Việt.
- Mỗi lần chơi 5–8 phút. Sau khoảng 400 phút cả năm thì bạn đồng hành ngừng gợi ý, không khoá.
- Âm cuối chưa rõ thì đọc chậm riêng từ đích bằng `length_scale`, không dùng file thu sẵn.

**G4. Khu bố mẹ**
- "Con đọc được": bước hiện tại, các câu con đã đọc, số lần "con tự đọc" và "đọc cùng app" theo thời gian.
- Từ đã quen theo cảnh và khoảnh khắc làm được.
- Bảng tra "Tiếng Anh 2 Global Success – Unit N" theo báo cáo (chỉ ghi tên sách và số Unit).
- "10 phút cùng con" cho mỗi cảnh.
- **Bài kiểm nhỏ tuỳ chọn ở tuần 0 và tuần 6:** bé đọc 10 từ CVC và 5 từ vô nghĩa ghép được, bố mẹ bấm 🔊 nghe mẫu để tự so. Kết quả chỉ để định hướng, không hiện cho bé.

**Test Bản G** (bổ sung vào `english-g2`):
- Câu bước 6–8 ghép được theo bước. Đủ chữ của Global Success 2 trong các bước.
- 12 cảnh đều có truyện và khung câu.
- "Nghe kỹ nào" đủ 6 mức, giữ tỉ lệ đúng bằng cách đổi mức, ngừng gợi ý sau mốc thời gian.
- Vừa khung trên iPad, iPhone dọc và iPhone ngang.

## Đo trên máy thật và các bé ở nhà (ghi vào báo cáo)

- Giọng Piper đọc âm đơn lẻ, từ vô nghĩa và âm cuối (cats/dogs, cat/cap, bus/buzz, three/tree) có rõ không, ở cả giọng Mỹ và giọng Anh, tốc độ thường và chậm.
- Tỉ lệ đọc đúng ngay lần đầu theo bước, và số buổi để qua ngưỡng 80%. Kiểm xem lịch khoảng 4–6 tuần cho CVC có thật không.
- Số lần "Con đọc cho bố mẹ nghe", tỉ lệ "con tự đọc". So tốc độ qua bước ở tuần có bố mẹ nghe với tuần không có.
- Tổng phút "Nghe kỹ nào" và tỉ lệ đúng lần đầu theo mức.
- Xếp tranh truyện đúng ngay lần đầu ở lần nghe thứ 3–4.
- Bé có tự vào đường đọc mà không ai nhắc không.

## Còn phải kiểm (không chặn việc làm)

- Danh sách chữ cái chính thức lớp 1–2 (TT 32/2018).
- Khung câu từng Unit Global Success 2, để bảng tra đúng.
- Mục lục i-Learn Smart Start 2.
- Phụ lục QĐ 3588.
- Thay đổi chương trình sau TT 101/2026.
