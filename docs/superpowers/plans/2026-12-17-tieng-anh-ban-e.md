# Kế hoạch: Tiếng Anh Bản E – hoạt cảnh có phụ đề, cặp âm cuối, giọng Anh-Anh

Ngày: 2026-12-17 · Làm sau Bản D (`2026-12-17-tieng-anh-lop-1.md`). Nguồn: `reports/Giúp trẻ nắm tiếng Anh nhanh.md`, `reports/Học tiếng Anh cho bé.md`. Đọc `QUY-TAC.md` trước khi làm.

## Vì sao làm bản này

Theo `reports/Giúp trẻ nắm tiếng Anh nhanh.md`:
- **Video tiếng Anh có phụ đề tiếng Anh** cho hiệu quả học từ lớn nhất trong các cách tìm được (d ≈ 0,88 chung; phụ đề cùng ngôn ngữ d ≈ 1,73, phụ đề tiếng mẹ đẻ chỉ d ≈ 0,43). Hiệu quả tốt hơn khi được **xem trước từ khoá**.
- Trẻ nhỏ học từ màn hình kém nếu không có phản hồi đúng lúc. Nhân vật phải **dừng chờ bé đáp** rồi mới đi tiếp.
- Người Việt hay bỏ **âm -s cuối** (khoảng một nửa số lần ở dạng số nhiều, số liệu đo trên người lớn). Luyện nghe phân biệt cặp âm giúp cả phát âm.
- Bố mẹ chọn giọng Anh-Anh thì phần nghe cũng phải là giọng Anh. Hiện bản 180 với `enAccent='uk'` vẫn đọc bằng giọng của máy.

## Nguyên tắc lớn của bản này: nội dung rất lớn, không tải giọng mp3

Chủ dự án sẽ phát triển nội dung tiếng Anh rất lớn. Vì vậy:
- **Không tạo, không tải, không đóng gói file giọng (.mp3 hay bất kỳ file âm thanh nào cho câu chữ).** Mọi câu tiếng Anh đọc bằng giọng AI Piper chạy trong máy (`AIVoiceEn`, bản 180). Mọi câu tiếng Việt đọc bằng giọng AI tiếng Việt sẵn có.
- **Nội dung chỉ là văn bản và dữ liệu vẽ.** Mỗi hoạt cảnh là một mục dữ liệu nhỏ (mục tiêu ≤ 5 KB trước khi nén), không có ảnh hay video. Hình vẽ bằng code (canvas/SVG) và emoji Unicode ≤ 12, như các trò khác.
- **Tải theo chủ đề.** Dữ liệu hoạt cảnh tách theo cấp hoặc chủ đề (ví dụ `js/en-scenes/mn.js`, `js/en-scenes/g1.js`). Chỉ nạp khi bé mở. Service worker giữ trong bộ đệm sau lần mở đầu. Không nạp cả kho lúc khởi động.
- **Âm thanh tổng hợp chỉ giữ trong bộ nhớ:** dùng bộ đệm có giới hạn sẵn có của `AIVoiceEn` (MAXC), không ghi xuống ổ.
  - Đọc trước 1–2 câu kế tiếp trong luồng giọng khi rảnh, để nhân vật nói liền mạch.
  - Không chặn giao diện: chưa tổng hợp xong thì cảnh vẫn chạy, câu thoại chờ.
- **Giữ cả hai mô hình giọng tiếng Anh đã tải (chủ dự án chốt 2026-12-17).** Bé hoặc bố mẹ có thể đổi qua lại giọng Mỹ ↔ Anh bất cứ lúc nào.
  - Chọn giọng chưa có thì tải ngầm một lần. Trong lúc tải vẫn đọc bằng giọng đang có hoặc giọng máy.
  - Đổi sang giọng đã tải thì dùng ngay, không tải lại.
  - Không tự xoá giọng nào. Chỉ xoá khi bố mẹ bấm nút xoá riêng của từng giọng trong khu bố mẹ.
  - Mỗi lúc chỉ nạp vào bộ nhớ (RAM) giọng đang dùng. Giọng kia chỉ nằm trên ổ.
  - Hai giọng khoảng 125 MB trên ổ. Trước khi tải giọng thứ hai, kiểm dung lượng còn lại (`navigator.storage.estimate`). Không đủ chỗ thì báo nhẹ cho bố mẹ và đọc bằng giọng máy, không tự xoá gì.
- **Thêm nội dung không cần chạy công cụ tạo giọng nào.** Chỉ cần thêm dữ liệu, chạy công cụ kiểm (`en_check`), rồi đưa chủ dự án duyệt.

## Quy tắc chung

- Giống các kế hoạch tiếng Anh trước:
  - phần thưởng nhẹ nhàng: không điểm, không chuỗi ngày, không phạt; sai không có âm báo sai hay mặt buồn;
  - bé tự chọn; bạn đồng hành dẫn; học xong mở thêm thế giới;
  - mọi thứ chạy trong máy; tên hiện hai thứ tiếng kèm IPA theo giọng;
  - nội dung tự viết, nhân vật của app.
- Kịch bản hoạt cảnh do AI viết phải qua `tools/en_check.mjs`, rồi **đưa chủ dự án duyệt trước khi commit**.
- Làm trên nhánh `feat/them-noi-dung`. Chỉ stage file của mình. Phần đang có phiên khác sửa mà chưa commit thì chờ.
- Giữ nguyên kiểu xuống dòng CRLF của các file đang dùng CRLF.
- Mỗi phần lớn có thể là một bản ("Bản N: …"). Làm liền, chạy toàn bộ test một lần ở cuối, hỏi trước khi push lên main.
- Báo cáo bằng tiếng Việt.

---

## E1. Giọng AI Anh-Anh

- Thêm một giọng Piper Anh-Anh vào `js/aivoice-worker.js` (bảng mô hình, `SIZES`) và `js/aivoice.js`.
- **Ứng viên: `en_GB-cori-medium`** (nghe nói huấn luyện từ dữ liệu LibriVox). **Bắt buộc đọc MODEL_CARD của giọng trước khi dùng**: giấy phép của mô hình và của dữ liệu huấn luyện phải cho phép phân phối lại.
  - Nếu không rõ hoặc không phù hợp, xét `en_GB-southern_english_female` hoặc `en_GB-alba-medium` theo cùng tiêu chí. Không chọn giọng có điều khoản cấm dùng lại hay giấy phép không rõ.
  - Ghi giọng đã chọn và giấy phép vào mục Ghi công & giấy phép, và thêm file vào `licenses/`.
- Đọc thử vài câu trẻ em (truyện, chant, cặp âm cat/cats). Chọn giọng rõ âm cuối, ấm, tốc độ vừa.
- `settings.enAccent='uk'` thì dùng giọng này. Áp nguyên tắc "giữ cả hai mô hình" ở trên.
  - Khu bố mẹ hiện dung lượng và tiến độ tải.
  - Giọng nào chưa sẵn thì đọc bằng giọng máy như bản 180.
- Kiểm chính tả theo giọng (mum/mom, colour/color) và IPA Anh-Anh khớp với tiếng đọc.

## E2. Hoạt cảnh có phụ đề (🎬 trong cửa Nghe)

### Bộ máy hoạt cảnh (một lần, dùng cho mọi nội dung)

- File mới, ví dụ `js/english-scene.js`. Bộ máy đọc **kịch bản dữ liệu** và diễn trên canvas: nhân vật của app (Gấu, Thỏ, Mèo, cáo bạn đồng hành, Nam, Mai…) và đồ vật vẽ bằng code hoặc emoji, di chuyển, nhún, chỉ tay, đổi biểu cảm.
  - Dùng lại phần vẽ và chuyển động đã có, ví dụ nhân vật Studio và bạn nhảy 💃.
  - Canvas sắc nét theo devicePixelRatio, nhẹ trên iPad cũ, dừng vẽ khi rời màn.
- **Phụ đề tiếng Anh:** dòng chữ to dưới cảnh, **sáng từng chữ theo giọng AI** (dùng cơ chế báo từng chữ của bản 180).
  - Từ khoá của chủ đề tô màu riêng.
  - **Chạm vào một từ** thì nghe lại từ đó bằng tiếng Anh, rồi nghĩa tiếng Việt một lần, kèm IPA theo giọng. Cảnh tạm dừng trong lúc đó.
- **Xem trước từ khoá:** trước khi vào cảnh có màn 3 từ khoá (tranh to, tiếng Anh, cử chỉ cố định `gesture`), khoảng 20–30 giây, bé chạm để nghe. Dùng lại vòng gặp từ của Bản B ở dạng ngắn.
- **Nhân vật dừng chờ bé:** mỗi cảnh có 2–4 điểm dừng. Nhân vật hỏi ("Where is the cat?", "Which one is red?") rồi chờ bé chạm, không đếm giờ.
  - Bé chạm đúng thì nhân vật đáp đúng điều bé chọn rồi đi tiếp.
  - Bé chạm khác thì nhân vật nói nhẹ ("That's a dog! Where's the cat?") và chỉ gợi ý. Không có âm báo sai.
  - Có điểm dừng mời "Nói cùng mình nhé!" theo thang nói của Bản B.
- **Chế độ phụ đề** (khu bố mẹ, mặc định theo tuổi):

  | Tuổi | Mặc định |
  |---|---|
  | Mầm non | Chữ nhỏ + tranh minh hoạ sáng theo lời (bé chưa đọc) |
  | Lớp 1 học kỳ 1 | Chữ nhỏ (theo công tắc "Hiện chữ tiếng Anh" của Bản C) |
  | Lớp 1 học kỳ 2 trở lên | Phụ đề tiếng Anh đầy đủ |

  Có thêm lựa chọn "phụ đề tiếng Việt bên dưới" cho bố mẹ, nhưng không bật mặc định. Lý do: bằng chứng cho thấy phụ đề tiếng Anh giúp học từ tốt hơn hẳn.
- **Xem lại:** cuối cảnh có nút "Xem lại" to. Bạn đồng hành gợi ý xem lại cùng cảnh ở các ngày sau, ưu tiên cảnh có từ ít ngày gặp. Không ép, không đếm.
- **Sổ từ:** mỗi lần từ khoá xuất hiện trong phụ đề, hoặc bé chạm vào, thì cộng lần gặp (và ngày) cho từ đó.
- **Giờ đi ngủ:** cho phép "Truyện tiếng Anh hôm nay" của Bản B dùng hoạt cảnh của chủ đề đó ở chế độ dịu (nền tối, không điểm dừng, giọng chậm).

### Định dạng kịch bản (gợi ý)

```js
{ id:'g1-toys-scene', lv:1, topic:'g1-toys', keys:['ball','kite','teddy bear'],
  cast:['nam','bear','fox'], bg:'room',
  beats:[
    {who:'nam', say:'I have a ball!', act:'hold:ball'},
    {who:'bear', say:'I have a kite!', act:'fly:kite'},
    {ask:'Where is the teddy bear?', tap:'teddy bear', who:'fox'},
    {who:'fox', say:'I have a teddy bear!', act:'hug:teddy bear', sayTogether:true},
    {who:'nam', say:'I have a friend!', act:'wave'} ],
  tips:['Hỏi con: Nam có đồ chơi gì? Con thích đồ chơi nào?', 'Bố mẹ nói nhầm "I have a car!" để con sửa.'] }
```

- `act` là danh sách động tác có sẵn trong bộ máy: cầm, bay, ôm, vẫy, chạy, nhảy, chỉ, xuất hiện, biến mất. Thêm động tác mới là thêm vào bộ máy, không phải vào dữ liệu.
- `bg` là nền vẽ bằng code, ví dụ phòng, công viên, bếp, lớp học, trang trại. Mỗi nền dùng lại cho nhiều cảnh.
- `tips` là câu gợi tiếng Việt cho bố mẹ, hiện cạnh cảnh như Bản B7.

### Nội dung của bản này

- 3 cảnh mầm non (một cho mỗi chủ đề của Bản B) và 12 cảnh lớp 1 (một cho mỗi chủ đề của Bản C/D).
- Mỗi cảnh 30–60 giây, 5–8 câu thoại, có 2–4 điểm dừng, chỉ dùng từ lõi của chủ đề cộng từ ôn và từ chức năng. Mẫu câu của chủ đề lặp ít nhất 3 lần.
- `tools/en_check.mjs` kiểm thêm các thứ sau:
  - từ trong `say`/`ask` không vượt cấp;
  - câu không quá 6–7 từ (mầm non 4–5 từ);
  - có đủ 3 từ khoá trong thoại;
  - `act` và `bg` có trong bộ máy;
  - kích thước mục dữ liệu không quá 5 KB.

## E3. Cặp âm cuối (🎧 "Một hay nhiều?")

- Trò nghe phân biệt trong cửa Chơi, cho lớp 1 học kỳ 2 trở lên (mầm non chỉ nghe trong chant).
- Màn có hai tranh: một vật (cat) và nhiều vật (cats). Bạn đồng hành nói một từ, bé chạm tranh đúng.
  - Đúng thì nghe lại cả hai từ cạnh nhau ("cat… cats!"), có tiếng -s được kéo nhẹ.
  - Khác thì nhẹ nhàng cho nghe lại cả hai, không âm báo sai.
- Cặp lấy từ chủ đề bé đã học: cat/cats, dog/dogs, book/books, bag/bags, pen/pens, ball/balls, car/cars, apple/apples… Có thêm vài cặp âm cuối khác khi phù hợp, ví dụ bee/bees.
- Phát âm do giọng AI đọc.
  - Nếu âm -s cuối chưa rõ thì đọc chậm hơn cho riêng từ đích (tham số tốc độ của Piper), không dùng file thu sẵn.
  - Thử trên máy thật xem giọng Mỹ và giọng Anh có đọc rõ -s, -z (cats /s/, dogs /z/) không. Ghi kết quả vào báo cáo.
- Bước tiếp theo có thể làm, mời chứ không bắt: bé nói "cats", nghe lại giọng mình cạnh giọng mẫu (dùng lại thẻ nói Studio). Không chấm, không nhận dạng giọng.
- Giữ tỉ lệ đúng quanh 80–90%: bé đúng liên tục thì thêm cặp khó (s/z), bé chọn khác nhiều thì quay về cặp dễ và cho nghe mẫu nhiều hơn.

## Test (ví dụ `english-scenes`)

- **Giọng Anh-Anh:**
  - `enAccent='uk'` dùng mô hình Anh-Anh khi đã sẵn, giọng máy khi chưa sẵn.
  - Tải cả hai giọng thì cả hai cùng nằm trên máy. Đổi qua lại không tải lại. Chỉ nạp vào RAM giọng đang dùng.
  - Nút xoá riêng của từng giọng chỉ xoá đúng giọng đó.
  - Không đủ dung lượng thì không tự xoá giọng nào.
  - Mục ghi công có giọng Anh-Anh.
- **Không có tệp âm thanh câu chữ:**
  - Không còn yêu cầu nào tới tệp `.mp3`, `.wav`, `.ogg` hay `.m4a` cho câu chữ tiếng Anh.
  - Kho không có thư mục giọng thu sẵn cho tiếng Anh.
  - Dữ liệu hoạt cảnh chỉ là văn bản.
- **Hoạt cảnh:**
  - Mở được cả 15 cảnh, có màn xem trước 3 từ khoá.
  - Phụ đề sáng theo lời. Chạm vào từ thì cảnh dừng và đọc nghĩa.
  - Điểm dừng chờ bé chạm, không tự trôi.
  - Chạm khác không có âm báo sai.
  - Sổ từ cộng lần gặp.
- **Chế độ phụ đề đúng mặc định theo tuổi.** `tips` chỉ hiện ở phần dành cho bố mẹ.
- **Dữ liệu:**
  - Dữ liệu hoạt cảnh chỉ nạp khi mở khu tiếng Anh, không nạp lúc khởi động.
  - Mỗi mục ≤ 5 KB.
  - `en_check` không báo lỗi.
- **"Một hay nhiều?":** đủ cặp từ của chủ đề đã học. Tỉ lệ đúng được giữ bằng cách đổi cặp dễ/khó.
- **Hiển thị:** vừa khung trên iPad, iPhone dọc và iPhone ngang. Emoji qua test emoji-old-ipad.

## Đo trên máy thật (ghi vào báo cáo)

- Thời gian tải và dung lượng mô hình Anh-Anh. RAM khi giọng Việt và giọng Anh cùng nạp.
- Hoạt cảnh trên iPad cũ:
  - số khung hình mỗi giây;
  - độ trễ từ lúc nhân vật mở miệng tới lúc có tiếng (có đọc trước câu kế tiếp);
  - chữ sáng có lệch không.
- Giọng AI đọc -s/-z cuối có rõ không, ở cả giọng Mỹ và giọng Anh.
- Các bé ở nhà có tự bấm "Xem lại" không. Từ trong hoạt cảnh có đạt số ngày gặp nhanh hơn từ không có trong cảnh không (đọc sổ từ).

## Sau bản này (chưa làm)

- Viết thêm hoạt cảnh theo nhịp nội dung từng lớp (mỗi chủ đề 1–3 cảnh). Không cần làm thêm gì về giọng.
- Lớp 2: bài ghép chữ đã chuyển từ lớp 1, các chữ d, r, x, e, i, o, u, cặp âm cuối khó hơn (-t/-d, -k/-g).
- Máy dò "bé có nói một trong 3 từ này không" (đo ở `kiem-may/` trước, bố mẹ tự bật).
