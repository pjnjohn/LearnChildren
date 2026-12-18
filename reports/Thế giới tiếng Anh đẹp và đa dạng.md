# Thế giới tiếng Anh: đẹp hơn, đa dạng hơn để bé thích

Ngày: 2026-12-18. Phiên nghiên cứu. Kế hoạch đi kèm: `docs/superpowers/plans/2026-12-18-the-gioi-tieng-anh-dep.md` (EW1 → EW6).

## Chủ dự án nói

"Phần hoạt cảnh còn sơ xài quá, phần rạp phim nên bố trí lại cái list scroll ngang cho better, nên improve và đa dạng cho các phần trong thế giới tiếng Anh, để bé thích hơn."

## Đã xem gì

Tôi chụp màn hình app bản 203 trên iPad (1024×768) và điện thoại (390×844), tài khoản mầm non, ở các màn: chọn chủ đề → 3 cửa → 🎧 Nghe → 🍿 Rạp phim → xem trước từ → phim đang chạy. Tôi đọc thêm `js/english-world.js`, `js/english-scene.js`, cùng hai kế hoạch TA và PHIM.

## Thấy gì

### Rạp phim
- Mỗi bộ phim là **một hàng cuộn ngang**. iPad thấy 4,5 phim, điện thoại thấy 2. Các phim còn lại nằm khuất bên phải, chỉ có thanh cuộn xám mảnh báo hiệu.
- **Ảnh bìa gần như giống hệt nhau:** cáo cộng emoji của từ đầu tiên trên cùng nền trời xanh, cỏ xanh. Bé 3–5 tuổi chưa đọc được tên phim, nên nhìn bìa không phân biệt được phim nào với phim nào.
- **"Phim của tuần"** chỉ có một thẻ nhỏ, và thẻ này lặp lại đúng phim đầu tiên của kệ ngay bên dưới.
- Nửa dưới màn hình bỏ trống.

### Phim đang chạy
- Nhân vật là **mặt emoji không có thân**, không nháy mắt, không mấp máy miệng. Khi một nhân vật nói, bé khó biết ai đang nói. Ví dụ: một quả đầu mèo to lơ lửng giữa trời, gấu "cầm" mèo bằng cách đặt một emoji nhỏ đè lên mặt.
- **Nền vẽ bằng hình khối:** cây là một hình tròn đặt trên que, nhà kho là một hình hộp đỏ. Phong cách này khác hẳn tranh bản đồ màn chính (`img/map/*.svg`), vốn có màu pastel và chi tiết.
- Khung phim chỉ chiếm khoảng nửa màn iPad, phần dưới trống.

### Các màn của thế giới
- Màn chọn chủ đề, màn 3 cửa và màn Nghe đều là **vài thẻ emoji trên nền trơn**, 2/3 màn hình trống. Bản đồ màn chính có tranh, còn khi vào "thế giới" lại không thấy một thế giới nào.
- Màn Nghe có **"🎬 Hoạt cảnh" và "🍿 Rạp phim" đứng cạnh nhau**, cả hai đều là phim. Bé không biết hai cửa khác nhau ở đâu.
- Cửa Chơi có 3–5 trò, trò nào cũng theo kiểu "nghe rồi chọn tranh". Chưa có trò vận động, trò tìm, trò tô hay trò bất ngờ.

## Nghiên cứu nói gì (ngắn)

- **Bé 3–5 tuổi dùng tốt kiểu chạm và vuốt, cần nút to, dễ thấy.** Bé dưới 6 tuổi hay bỏ sót những phản hồi nhỏ, khó thấy của nhân vật (NN/g, nghiên cứu năm 2018 với 35 trẻ 3–12 tuổi). Suy ra từ đó: thứ gì bé phải cuộn mới thấy thì coi như bé không thấy. Nên bày hết phim ra một lưới cuộn dọc, thẻ to, thay cho hàng ngang giấu phim.
- **Trẻ gắn bó với nhân vật thì học tốt hơn từ nhân vật đó.** Nhóm Calvert (Georgetown) đo trên trẻ 3–6 tuổi: trẻ càng gắn bó và quen nhân vật thì trả lời càng nhanh, càng đúng. Tuy vậy, một nghiên cứu năm 2023 với trẻ Trung Quốc không thấy tác dụng của độ quen, mà thấy tác dụng của độ "thật" của nhân vật. Cả hai hướng đều dẫn tới cùng một việc: nhân vật cần có thân, có mặt biết biểu cảm, có tính cách riêng, không chỉ là một biểu tượng.
- **Trẻ học ngôn ngữ nhìn vào miệng người nói, nhất là khi nghe một ngôn ngữ chưa quen** (Lewkowicz & Hansen-Tift 2012; Pons, Bosch & Lewkowicz 2015). Nhân vật có miệng mở và khép theo tiếng nói giúp bé biết ai đang nói và gắn tiếng với người nói. Cách này không cần nhép môi chính xác: miệng mở khép theo từng chữ là đủ.
- **Nhịp nhanh làm trẻ 4 tuổi kém tập trung ngay sau khi xem** (Lillard & Peterson 2011, đã ghi ở kế hoạch TA). Vì vậy phim "đẹp hơn" phải là chuyển động mềm, chậm, ít hiệu ứng. Không thêm cắt cảnh nhanh, không thêm nhấp nháy.
- **Trò mới lạ và được tự chọn giúp bé muốn quay lại.** Đây là phần "tự chủ" của thuyết tự quyết (đã dùng trong báo cáo "Thiết kế game học cho trẻ"). Bé cần vài kiểu chơi khác nhau trên cùng một bộ từ, để từ được lặp lại mà bé không chán.

Nguồn:
- [NN/g – Children's UX: physical development](https://www.nngroup.com/articles/children-ux-physical-development/)
- [NN/g – Kids' cognition](https://www.nngroup.com/articles/kids-cognition/)
- [Georgetown – trẻ học toán khi trò chuyện với nhân vật thông minh](https://college.georgetown.edu/news-story/study-finds-childrens-math-learning-improves-by-interacting-with-intelligent-characters/)
- [Cao và cộng sự 2023 – độ quen và độ thật của nhân vật](https://informahealthcare.com/doi/abs/10.1080/17482798.2023.2227290)
- [Choi và cộng sự 2022 – trẻ mẫu giáo nhìn nhân vật trên màn hình (eye-tracking)](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9798126/)
- Lewkowicz & Hansen-Tift (2012), PNAS 109(5); Pons, Bosch & Lewkowicz (2015), Psychological Science 26(4). Hai bài này tôi ghi theo trí nhớ, chưa mở lại toàn văn.

## Đề xuất (đã chốt theo quyền chủ dự án giao: "tự quyết định")

1. **EW1 – Rạp phim xếp lại.**
   - Một băng lớn "Phim của tuần" ở đầu.
   - Bên dưới là **lưới thẻ to cuộn dọc**: iPad ngang 3 cột, iPad dọc 2–3 cột, điện thoại 2 cột. Phim chia nhóm theo chủ đề, mỗi nhóm có tranh chủ đề làm tiêu đề.
   - Mỗi bộ phim là một nút tròn to ở đầu màn để chọn bộ.
   - **Không còn hàng cuộn ngang.**
   - **Mỗi phim một ảnh bìa riêng**, vẽ từ chính cảnh đầu của phim: nền thật, nhân vật thật, 2–3 đồ vật của từ đích. Góc bìa có số tập, viền màu theo chủ đề.
   - Phim chưa xem có dải "Mới" nhỏ. Phim đã xem có dấu ✓ nhỏ. Phim nên xem tiếp có viền sáng nhẹ.
   - Gộp "🎬 Hoạt cảnh" vào "🎬 Phim": màn Nghe hiện thẳng 3 bìa phim của chủ đề, còn Rạp phim là nơi xem mọi phim.
2. **EW2 – Khung phim to và gọn.**
   - Khung phim chiếm hết chiều ngang và gần hết chiều cao còn lại, tỉ lệ 16:9 trên iPad ngang.
   - Phụ đề và dải tranh từ nằm ngay dưới khung, không để trống phía dưới.
   - Chỉ báo "ai đang nói": nhân vật đang nói nhún nhẹ và mở miệng.
3. **EW3 – Nhân vật rối giấy vẽ bằng code cho mọi lứa tuổi.**
   - Đưa phần "nhân vật vẽ bằng code" của PHIM4 xuống dùng cho mầm non đến lớp 5, với kiểu thú hoạt hình mềm mại. Lớp 6 trở lên dùng kiểu người gần thật như PHIM4 đã ghi.
   - Mỗi nhân vật có đầu, thân, hai tay, hai chân, mắt biết nháy, miệng mở khép theo từng chữ Piper đọc, và tư thế theo động tác (vẫy, cầm, chỉ, ôm, ăn, nhảy, ngủ).
   - Đồ vật dùng hình Twemoji SVG đã có trong `img/tw` để nét sắc.
   - Nhân vật nào chưa vẽ thì tạm dùng emoji như cũ.
4. **EW4 – Nền tranh pastel nhiều lớp**, cùng phong cách với `img/map`: trời, xa, gần, mặt đất, kèm chuyển động chậm (mây trôi, lá đung đưa, nước gợn). Mỗi nền vẽ một lần vào canvas phụ rồi giữ lại, máy không phải vẽ lại.
5. **EW5 – "Đảo tiếng Anh" thay cho các màn thẻ.**
   - Màn chọn chủ đề là một bức tranh đảo, mỗi chủ đề là một nơi: Animals là nông trại, Colors là vườn cầu vồng, Head to toes là sân chơi… Cáo đứng đón. Có thêm một rạp phim 🍿 trên đảo.
   - Màn chủ đề lấy chính nơi đó làm nền. 3 cửa Nghe / Chơi / Nói là 3 vật trong tranh. Các từ là con vật và đồ vật thật trong cảnh: bé chạm vào con mèo thì nghe "cat".
   - Các bạn nhỏ đi lại của TA2 sống luôn trên đảo.
6. **EW6 – Thêm 4 kiểu chơi**, chạy được với mọi chủ đề nhờ dùng chung kho từ. Không có thua, không đồng hồ, mỗi lượt khoảng 2 phút rồi dừng yên:
   - 🔍 **Tìm trong tranh:** cáo hỏi "Where is the frog?", bé tìm trong một cảnh lớn.
   - 🖍️ **Tô theo lời cáo:** "Make the fish blue!", dùng tranh của Phòng vẽ.
   - 🎈 **Bóng bay từ:** bóng bay lên chậm, bé chạm quả bóng có hình đúng với từ vừa nghe. Chạm nhầm thì bóng chỉ nảy nhẹ.
   - 🎁 **Hộp quà bí mật:** hộp rung, kêu tiếng con vật hoặc hé một góc hình, bé đoán bằng cách chạm. Cáo mở hộp và nói "It's a duck!".

   Cửa Chơi hiện tối đa 4 ô. Mỗi ngày đổi một ô "🆕 hôm nay", để lần nào vào cũng có cái mới mà màn hình không chật.

## Thứ tự đề xuất cho phiên làm mã

EW1 → EW2 → EW3 → EW4 → (PHIM3 làm tiếp, phim mới hưởng nhân vật và nền mới) → EW5 → EW6.

Lý do: EW1–EW2 rẻ mà bé thấy ngay. EW3–EW4 sửa đúng chỗ "sơ xài" và nên làm trước khi viết thêm 24 phim lớp 1. EW5–EW6 lớn hơn, làm sau.

## Không làm

- Không cắt cảnh nhanh, không nhấp nháy, không nhạc ồn (Lillard & Peterson).
- Không ⭐, không rương, không đếm ngày, không hộp thoại khi bé đang chơi.
- Không tệp tranh hay video lớn tải về: nhân vật và nền vẽ bằng code, đồ vật dùng `img/tw` có sẵn.
- Không mp3: mọi câu vẫn do Piper đọc.
