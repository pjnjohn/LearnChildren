# Toán lớp 8 (13–14 tuổi): chương trình, bằng chứng, kiểm tra app Bé Học Vui

Phạm vi:
- Toán lớp 8 theo CT GDPT 2018: yêu cầu cần đạt chép nguyên văn, thứ tự HK1/HK2 của ba bộ sách.
- Bằng chứng nghiên cứu.
- Kiểm tra mã: `js/math.js` (MATH8, dòng 1159–1267), `balance.js` (chế độ lớp 8 `neg`), `robot.js` (chế độ lớp 8 `trans`), `aquarium.js` (`prob`), và tìm hình vẽ đồ thị.

Cách kiểm tra mã: tôi chạy các bộ sinh đề bằng node, mỗi dạng 40.000–60.000 lần. Script nằm trong `C:/Users/admin/AppData/Local/Temp/claude/s/078687912416/scratchpad/g8/`:
- `load.js` nạp `math.js` vào node;
- `audit.js` tìm chữ hỏng, đáp án không đổi, phương án trùng;
- `t2.js` kiểm tra tam giác, tỉ lệ câu thuộc lòng, độ hợp lí của câu xúc xắc.

Ghi chú này không sửa gì trong repo. Đã đọc trước: `QUY-TAC.md`, `docs/superpowers/plans/2026-12-18-lop-7-cac-mon.md`, `research_notes/Lớp 7 các môn trọng tâm/toan.md`.

---

## Câu 0 – Yêu cầu cần đạt Toán 8 (GDPT 2018) và thứ tự HK1/HK2 của KNTT, Cánh Diều, CTST

### Takeaway
Lớp 8 có:
- Đại số: đa thức nhiều biến (cộng, trừ, nhân; chia đa thức cho đơn thức), **7 hằng đẳng thức** và phân tích đa thức thành nhân tử, phân thức đại số (đủ 4 phép tính), hàm số và đồ thị (mặt phẳng toạ độ, hàm số bậc nhất, **hệ số góc**, song song và cắt nhau), phương trình bậc nhất một ẩn.
- Hình học: hình chóp tam giác đều và tứ giác đều, Pythagore, tứ giác (tính chất và **dấu hiệu nhận biết**), Thalès (thuận và đảo), đường trung bình, đường phân giác, tam giác đồng dạng, hình đồng dạng.
- Thống kê: thu thập, phân loại, **tính hợp lí của dữ liệu**, chuyển đổi giữa các dạng biểu diễn.
- Xác suất: tỉ số, quan hệ giữa xác suất thực nghiệm và xác suất lí thuyết.

**Không có** trong lớp 8: đồng biến/nghịch biến (lớp 10), vectơ và phép tịnh tiến (lớp 10), bất phương trình (lớp 9), hệ phương trình (lớp 9).

Thứ tự trong năm khác nhau nhiều giữa ba bộ sách:
- **Đa thức, hằng đẳng thức, phân tích nhân tử:** cả ba bộ đều dạy ở HK1.
- **Hàm số:** CD dạy ở HK1, KNTT và CTST dạy ở HK2.
- **Pythagore và tứ giác:** CD và CTST dạy ở HK1. KNTT dạy tứ giác ở HK1 nhưng **Pythagore ở HK2**.
- **Thalès:** KNTT dạy ở HK1, CD và CTST dạy ở HK2.
- **Phương trình bậc nhất, tam giác đồng dạng, xác suất:** cả ba bộ đều dạy ở HK2.

### Cited Findings
**Yêu cầu cần đạt lớp 8, chép nguyên văn** từ [CT GDPT 2018 môn Toán, phần lớp 8 (PDF của navi.edu.vn, trang 49–56)](https://navi.edu.vn/thu-vien/wp-content/uploads/2024/08/chuong-trinh-moi-gdpt-2018-mon-toan-lop-8.pdf). Phần hình học, thống kê và xác suất đã đối chiếu thêm với [hoatieu.vn](https://hoatieu.vn/phap-luat/chuong-trinh-giao-duc-pho-thong-tong-the-mon-toan-161480). Ghi chú lớp 6 đã xác nhận TT 101/2026 không sửa môn Toán.

*Đa thức nhiều biến*
- "Nhận biết được các khái niệm về đơn thức, đa thức nhiều biến." / "Tính được giá trị của đa thức khi biết giá trị của các biến." / "Thực hiện được việc thu gọn đơn thức, đa thức." — [CT Toán 8](https://navi.edu.vn/thu-vien/wp-content/uploads/2024/08/chuong-trinh-moi-gdpt-2018-mon-toan-lop-8.pdf)
- "Thực hiện được phép nhân đơn thức với đa thức và phép chia hết một đơn thức cho một đơn thức." / "Thực hiện được các phép tính: phép cộng, phép trừ, phép nhân các đa thức nhiều biến trong những trường hợp đơn giản." / "Thực hiện được phép chia hết một đa thức cho một đơn thức trong những trường hợp đơn giản." — [CT Toán 8](https://navi.edu.vn/thu-vien/wp-content/uploads/2024/08/chuong-trinh-moi-gdpt-2018-mon-toan-lop-8.pdf)

*Hằng đẳng thức đáng nhớ*
- "Nhận biết được các khái niệm: đồng nhất thức, hằng đẳng thức." / "Mô tả được các hằng đẳng thức: bình phương của tổng và hiệu; hiệu hai bình phương; lập phương của tổng và hiệu; tổng và hiệu hai lập phương." — [CT Toán 8](https://navi.edu.vn/thu-vien/wp-content/uploads/2024/08/chuong-trinh-moi-gdpt-2018-mon-toan-lop-8.pdf)
- "Vận dụng được các hằng đẳng thức để phân tích đa thức thành nhân tử ở dạng: vận dụng trực tiếp hằng đẳng thức; vận dụng hằng đẳng thức thông qua nhóm hạng tử và đặt nhân tử chung." — [CT Toán 8](https://navi.edu.vn/thu-vien/wp-content/uploads/2024/08/chuong-trinh-moi-gdpt-2018-mon-toan-lop-8.pdf)

*Phân thức đại số*
- "Nhận biết được các khái niệm cơ bản về phân thức đại số: định nghĩa; điều kiện xác định; giá trị của phân thức đại số; hai phân thức bằng nhau." / "Mô tả được những tính chất cơ bản của phân thức đại số." / "Thực hiện được các phép tính: phép cộng, phép trừ, phép nhân, phép chia đối với hai phân thức đại số." / "Vận dụng được các tính chất giao hoán, kết hợp, phân phối của phép nhân đối với phép cộng, quy tắc dấu ngoặc với phân thức đại số trong tính toán." — [CT Toán 8](https://navi.edu.vn/thu-vien/wp-content/uploads/2024/08/chuong-trinh-moi-gdpt-2018-mon-toan-lop-8.pdf)

*Hàm số và đồ thị*
- "Nhận biết được những mô hình thực tế dẫn đến khái niệm hàm số." / "Tính được giá trị của hàm số khi hàm số đó xác định bởi công thức." / "Xác định được toạ độ của một điểm trên mặt phẳng toạ độ; xác định được một điểm trên mặt phẳng toạ độ khi biết toạ độ của nó." / "Nhận biết được đồ thị hàm số." — [CT Toán 8](https://navi.edu.vn/thu-vien/wp-content/uploads/2024/08/chuong-trinh-moi-gdpt-2018-mon-toan-lop-8.pdf)
- "Thiết lập được bảng giá trị của hàm số bậc nhất y = ax + b (a ≠ 0)." / "Vẽ được đồ thị của hàm số bậc nhất y = ax + b (a ≠ 0)." / "Nhận biết được khái niệm hệ số góc của đường thẳng y = ax + b (a ≠ 0)." / "Sử dụng được hệ số góc của đường thẳng để nhận biết và giải thích được sự cắt nhau hoặc song song của hai đường thẳng cho trước." / "Vận dụng được hàm số bậc nhất và đồ thị vào giải quyết một số bài toán thực tiễn (ví dụ: bài toán về chuyển động đều trong Vật lí,...)." — [CT Toán 8](https://navi.edu.vn/thu-vien/wp-content/uploads/2024/08/chuong-trinh-moi-gdpt-2018-mon-toan-lop-8.pdf)

*Phương trình*
- "Hiểu được khái niệm phương trình bậc nhất một ẩn và cách giải." / "Giải quyết được một số vấn đề thực tiễn gắn với phương trình bậc nhất (ví dụ: các bài toán liên quan đến chuyển động trong Vật lí, các bài toán liên quan đến Hoá học,...)." — [CT Toán 8](https://navi.edu.vn/thu-vien/wp-content/uploads/2024/08/chuong-trinh-moi-gdpt-2018-mon-toan-lop-8.pdf)

*Hình chóp đều*
- "Mô tả (đỉnh, mặt đáy, mặt bên, cạnh bên), tạo lập được hình chóp tam giác đều và hình chóp tứ giác đều." / "Tính được diện tích xung quanh, thể tích của một hình chóp tam giác đều và hình chóp tứ giác đều." / "Giải quyết được một số vấn đề thực tiễn … (ví dụ: tính thể tích hoặc diện tích xung quanh của một số đồ vật quen thuộc có dạng hình chóp…)." — [CT Toán 8](https://navi.edu.vn/thu-vien/wp-content/uploads/2024/08/chuong-trinh-moi-gdpt-2018-mon-toan-lop-8.pdf)

*Pythagore*
- "Giải thích được định lí Pythagore." / "Tính được độ dài cạnh trong tam giác vuông bằng cách sử dụng định lí Pythagore." / "Giải quyết được một số vấn đề thực tiễn gắn với việc vận dụng định lí Pythagore (ví dụ: tính khoảng cách giữa hai vị trí)." — [CT Toán 8](https://navi.edu.vn/thu-vien/wp-content/uploads/2024/08/chuong-trinh-moi-gdpt-2018-mon-toan-lop-8.pdf)

*Tứ giác*
- "Mô tả được tứ giác, tứ giác lồi." / "Giải thích được định lí về tổng các góc trong một tứ giác lồi bằng 360°." — [CT Toán 8](https://navi.edu.vn/thu-vien/wp-content/uploads/2024/08/chuong-trinh-moi-gdpt-2018-mon-toan-lop-8.pdf)
- Mỗi tứ giác đặc biệt có một cặp yêu cầu "tính chất / dấu hiệu nhận biết":
  - Hình thang cân: "Giải thích được tính chất về góc kề một đáy, cạnh bên, đường chéo của hình thang cân." / "Nhận biết được dấu hiệu để một hình thang là hình thang cân (ví dụ: hình thang có hai đường chéo bằng nhau là hình thang cân)."
  - Hình bình hành: "…cạnh đối, góc đối, đường chéo của hình bình hành." / "dấu hiệu để một tứ giác là hình bình hành (ví dụ: tứ giác có hai đường chéo cắt nhau tại trung điểm của mỗi đường…)."
  - Hình chữ nhật: "…hai đường chéo của hình chữ nhật." / "…hình bình hành có hai đường chéo bằng nhau là hình chữ nhật."
  - Hình thoi: "…đường chéo của hình thoi." / "…hình bình hành có hai đường chéo vuông góc với nhau là hình thoi."
  - Hình vuông: "…hai đường chéo của hình vuông." / "…hình chữ nhật có hai đường chéo vuông góc với nhau là hình vuông."
  — [CT Toán 8](https://navi.edu.vn/thu-vien/wp-content/uploads/2024/08/chuong-trinh-moi-gdpt-2018-mon-toan-lop-8.pdf)

*Thalès*
- "Giải thích được định lí Thalès trong tam giác (định lí thuận và đảo)." / "Mô tả được định nghĩa đường trung bình của tam giác. Giải thích được tính chất đường trung bình của tam giác (… song song với cạnh thứ ba và bằng nửa cạnh đó)." / "Giải thích được tính chất đường phân giác trong của tam giác." / "Tính được độ dài đoạn thẳng bằng cách sử dụng định lí Thalès." / "…vận dụng định lí Thalès (ví dụ: tính khoảng cách giữa hai vị trí)." — [CT Toán 8](https://navi.edu.vn/thu-vien/wp-content/uploads/2024/08/chuong-trinh-moi-gdpt-2018-mon-toan-lop-8.pdf)

*Đồng dạng*
- "Mô tả được định nghĩa của hai tam giác đồng dạng." / "Giải thích được các trường hợp đồng dạng của hai tam giác, của hai tam giác vuông." — [CT Toán 8](https://navi.edu.vn/thu-vien/wp-content/uploads/2024/08/chuong-trinh-moi-gdpt-2018-mon-toan-lop-8.pdf)
- Yêu cầu thực tiễn: "…(ví dụ: tính độ dài đường cao hạ xuống cạnh huyền … ; đo gián tiếp chiều cao của vật; tính khoảng cách giữa hai vị trí trong đó có một vị trí không thể tới được,...)." — [CT Toán 8](https://navi.edu.vn/thu-vien/wp-content/uploads/2024/08/chuong-trinh-moi-gdpt-2018-mon-toan-lop-8.pdf)
- Hình đồng dạng: "Nhận biết được hình đồng dạng phối cảnh (hình vị tự), hình đồng dạng qua các hình ảnh cụ thể." / "Nhận biết được vẻ đẹp trong tự nhiên, nghệ thuật, kiến trúc, công nghệ chế tạo,... biểu hiện qua hình đồng dạng." — [CT Toán 8](https://navi.edu.vn/thu-vien/wp-content/uploads/2024/08/chuong-trinh-moi-gdpt-2018-mon-toan-lop-8.pdf)
- **Không có** dòng nào về "tỉ số diện tích hai tam giác đồng dạng" trong yêu cầu cần đạt lớp 8 — [CT Toán 8](https://navi.edu.vn/thu-vien/wp-content/uploads/2024/08/chuong-trinh-moi-gdpt-2018-mon-toan-lop-8.pdf)

*Thống kê*
- "Thực hiện và lí giải được việc thu thập, phân loại dữ liệu theo các tiêu chí cho trước từ nhiều nguồn khác nhau: văn bản; bảng biểu; kiến thức trong các lĩnh vực giáo dục khác…; phỏng vấn, truyền thông, Internet; thực tiễn…" — [CT Toán 8](https://navi.edu.vn/thu-vien/wp-content/uploads/2024/08/chuong-trinh-moi-gdpt-2018-mon-toan-lop-8.pdf)
- "Chứng tỏ được tính hợp lí của dữ liệu theo các tiêu chí toán học đơn giản (ví dụ: tính hợp lí trong các số liệu điều tra; tính hợp lí của các quảng cáo,...)." — [CT Toán 8](https://navi.edu.vn/thu-vien/wp-content/uploads/2024/08/chuong-trinh-moi-gdpt-2018-mon-toan-lop-8.pdf)
- "Lựa chọn và biểu diễn được dữ liệu vào bảng, biểu đồ thích hợp ở dạng: bảng thống kê; biểu đồ tranh; biểu đồ dạng cột/cột kép…, biểu đồ hình quạt tròn (cho sẵn)…; biểu đồ đoạn thẳng…" — [CT Toán 8](https://navi.edu.vn/thu-vien/wp-content/uploads/2024/08/chuong-trinh-moi-gdpt-2018-mon-toan-lop-8.pdf)
- "Nhận biết được mối liên hệ toán học đơn giản giữa các số liệu đã được biểu diễn. Từ đó, nhận biết được số liệu không chính xác trong những ví dụ đơn giản." / "So sánh được các dạng biểu diễn khác nhau cho một tập dữ liệu." / "Mô tả được cách chuyển dữ liệu từ dạng biểu diễn này sang dạng biểu diễn khác." — [CT Toán 8](https://navi.edu.vn/thu-vien/wp-content/uploads/2024/08/chuong-trinh-moi-gdpt-2018-mon-toan-lop-8.pdf)
- Yêu cầu "phát hiện được vấn đề hoặc quy luật đơn giản" và "giải quyết được những vấn đề đơn giản" trên năm dạng biểu đồ; "Nhận biết được mối liên hệ giữa thống kê với … Lịch sử và Địa lí lớp 8, Khoa học tự nhiên lớp 8". — [CT Toán 8](https://navi.edu.vn/thu-vien/wp-content/uploads/2024/08/chuong-trinh-moi-gdpt-2018-mon-toan-lop-8.pdf)

*Xác suất*
- "Sử dụng được tỉ số để mô tả xác suất của một biến cố ngẫu nhiên trong một số ví dụ đơn giản." / "Nhận biết được mối liên hệ giữa xác suất thực nghiệm của một biến cố với xác suất của biến cố đó thông qua một số ví dụ đơn giản." — [CT Toán 8](https://navi.edu.vn/thu-vien/wp-content/uploads/2024/08/chuong-trinh-moi-gdpt-2018-mon-toan-lop-8.pdf)

*Phần mềm và trải nghiệm*
- Thực hành phần mềm: "Sử dụng phần mềm để hỗ trợ việc học các kiến thức hình học", "vẽ hình và thiết kế đồ hoạ liên quan đến hình đồng dạng", "mô tả thí nghiệm ngẫu nhiên". — [CT Toán 8](https://navi.edu.vn/thu-vien/wp-content/uploads/2024/08/chuong-trinh-moi-gdpt-2018-mon-toan-lop-8.pdf)
- Hoạt động trải nghiệm có tài chính cá nhân: "Lập kế hoạch chi tiêu của bản thân", "Hiểu được các bản sao kê của ngân hàng…". Ví dụ liên môn: "Ứng dụng phương trình bậc nhất trong các bài toán về xác định nồng độ phần trăm." — [CT Toán 8](https://navi.edu.vn/thu-vien/wp-content/uploads/2024/08/chuong-trinh-moi-gdpt-2018-mon-toan-lop-8.pdf)

*Kiểm tra các thuật ngữ*
- "Đồng biến/nghịch biến" xuất hiện lần đầu ở lớp 10. "Vectơ" cũng lần đầu ở lớp 10. Lớp 8 không có hai mục này. — [hoatieu.vn (bản chép CT)](https://hoatieu.vn/phap-luat/chuong-trinh-giao-duc-pho-thong-tong-the-mon-toan-161480)

**Thứ tự chương của ba bộ sách**

*KNTT* — [loigiaihay, SGK Toán 8 KNTT](https://loigiaihay.com/sgk-toan-8-ket-noi-tri-thuc-c1390.html)
- **Tập 1 (HK1):**
  - Ch1 Đa thức (B1–5: đơn thức, đa thức, cộng trừ, nhân, chia cho đơn thức).
  - Ch2 Hằng đẳng thức và ứng dụng (B6–9, B9 là phân tích nhân tử).
  - Ch3 Tứ giác (B10–14).
  - Ch4 Định lí Thalès (B15–17: Thalès, đường trung bình, phân giác).
  - Ch5 Dữ liệu và biểu đồ (B18–20).
- **Tập 2 (HK2):**
  - Ch6 Phân thức đại số (B21–24).
  - Ch7 Phương trình bậc nhất và hàm số bậc nhất (B25–29, B29 là hệ số góc).
  - Ch8 Xác suất (B30–32: kết quả thuận lợi, xác suất bằng tỉ số, xác suất thực nghiệm).
  - Ch9 Tam giác đồng dạng (B33–37, **B35 là Pythagore**, B37 là hình đồng dạng).
  - Ch10 Hình chóp đều (B38–39).

*Chân trời sáng tạo* — [loigiaihay, trang c1391](https://loigiaihay.com/sgk-toan-8-canh-dieu-c1391.html). Lưu ý: địa chỉ có chữ "canh-dieu" nhưng nội dung là CTST.
- **Tập 1:**
  - Ch1 Biểu thức đại số: đa thức, hằng đẳng thức, nhân tử, **cả phân thức** (B1–7).
  - Ch2 Hình chóp đều.
  - Ch3 Pythagore và các loại tứ giác.
  - Ch4 Thống kê.
- **Tập 2:**
  - Ch5 Hàm số và đồ thị (B1–4: khái niệm, toạ độ và đồ thị, y = ax + b, hệ số góc).
  - Ch6 Phương trình.
  - Ch7 Thalès.
  - Ch8 Hình đồng dạng.
  - Ch9 Xác suất.

*Cánh Diều* — [loigiaihay, trang c1392](https://loigiaihay.com/sgk-toan-8-chan-troi-sang-tao-c1392.html). Địa chỉ cũng ghi nhầm "chan-troi"; nội dung là Cánh Diều.
- **Tập 1:**
  - Ch1 Đa thức nhiều biến (kể cả hằng đẳng thức và phân tích nhân tử).
  - Ch2 Phân thức.
  - Ch3 **Hàm số và đồ thị** (B1–4).
  - Ch4 Hình chóp đều.
  - Ch5 Tam giác, tứ giác (B1 Pythagore, B2–7 tứ giác).
- **Tập 2:**
  - Ch6 Thống kê và xác suất.
  - Ch7 Phương trình bậc nhất.
  - Ch8 Tam giác đồng dạng và hình đồng dạng (B1–4 Thalès, đường trung bình, phân giác; B5–10 đồng dạng).

### Inferences
- **HK1 an toàn cho mọi bộ sách:** đa thức nhiều biến, hằng đẳng thức, phân tích nhân tử, tứ giác.
- **Nên mở sớm:** phân thức (2/3 bộ dạy ở HK1), hình chóp và Pythagore (2/3 bộ dạy ở HK1). Trong app chỉ cần gắn nhãn "có thể đã học", không nên khoá.
- **HK2 an toàn cho mọi bộ sách:** phương trình bậc nhất, tam giác đồng dạng, xác suất.
- **Hàm số và Thalès cần mở cả hai kì.** Hàm số: CD dạy ở HK1. Thalès: KNTT dạy ở HK1.
- Nếu app sắp xếp theo kì, nên dùng thứ tự KNTT (bộ phổ biến nhất). Thanh chọn dạng câu (`only`) vẫn cho chọn mọi chủ đề.
- Câu nào hỏi đồng biến/nghịch biến, vectơ hay tịnh tiến thì vượt yêu cầu cần đạt lớp 8. Câu tỉ số diện tích nằm ngoài yêu cầu cần đạt chính thức.

### Gaps
- Tôi không lấy được mục lục chính thức từ NXB Giáo dục, chỉ có mục lục từ loigiaihay. Trang này dán nhầm địa chỉ giữa CD và CTST; tôi đã xếp lại theo nội dung từng trang.
- Chưa kiểm tra SGK KNTT 8 có dạy tỉ số diện tích như phần mở rộng hay không.

---

## Câu 1 – Lỗi trong ngân hàng MATH8 (chạy bằng node) và trong các trò Đóng vai lớp 8

### Takeaway
- **Không có câu nào chấm sai đáp án** trong 11 bộ sinh đề MATH8.
- **Không có câu nào mà đáp án không nằm trong các phương án**, và không có phương án trùng nhau.
- Có **4 nhóm lỗi thật**:
  1. Câu đường phân giác có **49,6% là tam giác không tồn tại**.
  2. Bộ câu tứ giác có **hai đáp án đúng** theo định nghĩa của SGK Việt Nam.
  3. Dấu trừ viết bằng gạch nối "-" trong khoảng 47% câu phương trình và phần lớn câu hàm số.
  4. Hệ số "1x" hiện ra trong khoảng 25% câu phương trình dạng 0 và khoảng 19% câu "thu gọn".
- **22,7%** số câu MATH8 là câu thuộc lòng có đáp án cố định.
- `robot.js` lớp 8 dạy vectơ, tức nội dung lớp 10.
- Toán lớp 8 vẫn dùng lời "Chưa đúng, bé thử lại nhé!" và âm báo sai.

### Cited Findings
Nguồn là mã trong repo, kết quả chạy bằng script ở thư mục scratchpad `g8/`.

**Tổng quan**
- Tỉ lệ null sau `safe4` bằng 0/20.000.
- Mọi dạng câu đều có `a` nằm trong `opts` và không có phương án trùng (`audit.js`, 40.000 câu mỗi dạng).

**L1 — Đường phân giác: tam giác không tồn tại** (`js/math.js:1201`, `g8Thales` k = 2)
- Mã: AB = p·m, AC = q·m, BD = p·n, DC = q·n với m ≠ n, nên BC = (p+q)·n.
- Bất đẳng thức tam giác BC < AB + AC chỉ đúng khi n < m.
- Kết quả đo: **7.195/14.493 câu (49,6%) sai bất đẳng thức tam giác.**
- Sửa: chọn n < m. Đáp án vẫn đúng.

**L2 — Tứ giác: hai đáp án đúng** (`js/math.js:1193`, `:1196`)
- "Tứ giác có hai cạnh đối song song gọi là gì?" Đáp án là "Hình thang", nhưng phương án nhiễu "Hình thoi" và "Hình vuông" cũng thoả định nghĩa hình thang của SGK ("tứ giác có hai cạnh đối song song").
- "Hình bình hành có một góc vuông là hình gì?" Phương án nhiễu "Hình thang cân" cũng đúng, vì hình chữ nhật là một hình thang cân.
- "…hai đường chéo vuông góc…" Phương án "Hình thang" cũng đúng theo nghĩa rộng.
- Sửa: đổi phương án nhiễu thành hình không thoả, ví dụ "Hình tam giác", "Tứ giác không có cạnh nào song song", "Hình thang không cân có hai cạnh bên khác nhau". Hoặc hỏi "tên **đặc biệt nhất**".
- Phần bằng chứng về thứ bậc tứ giác ở Câu 3 giải thích vì sao lỗi này quan trọng.

**L3 — Dấu trừ "-" thay vì "−"**
- Đáp án và đề in số âm thô:
  - `:1214` (g8Eq k0: `x = ?` → "-6");
  - `:1224` ("khi x = -4"; đáp án "-7");
  - `:1225` (hệ số góc "-4");
  - `:1227` ("(0; -5)");
  - `:1228` ("(-2; 13)").
- Đo được: **47%** câu phương trình dạng k0 có đáp án dùng gạch nối.
- Trong cùng một câu, đề viết "y = −4x" (dấu đúng) còn đáp án viết "-4". Hai dạng không thống nhất, và máy đọc có thể đọc "gạch".
- Đây đúng là việc của **hàm định dạng dấu trừ dùng chung** trong kế hoạch lớp 7 (L7-0).

**L4 — Hệ số 1 hiện ra**
- `:1214`: `${c}x` với c = 1 cho ra "3x + 6 = 1x + 2". Gặp ở **25%** câu k0.
- `:1167`: "− 1x²y" gặp ở 19% câu thu gọn (3,8% tổng số câu g8Mono).
- Sửa bằng hàm in hệ số kiểu `tx8`/`cf11` đã có.

**L5 — Hằng số "+ 0"**
- `:1214`: d = 0 sinh ra "3x + 1 = 2x + 0". Gặp ở 0,36% câu g8Eq.

**L6 — Câu xúc xắc không hợp lí** (`:1247`)
- h = randInt(3, n−3), nên có câu như "gieo 100 lần, 97 lần ra mặt 6".
- Đo được: **60%** câu có tần suất mặt 6 trên 40%, trong khi giá trị kì vọng là 16,7%.
- Câu này lại dạy rằng tần suất **gần với 1/6** khi gieo nhiều lần, ngay trong cùng bộ câu (`:1253`). Hai câu dạy ngược nhau.
- Sửa: chọn h ≈ n/6 ± một khoảng nhỏ.

**L7 — Đáp án cố định (thuộc lòng)**
- 22,7% số câu MATH8 có đáp án cố định. Ví dụ:
  - 6 câu tứ giác;
  - 4 câu Thalès;
  - 4 câu đồng dạng;
  - 4 câu thống kê;
  - 6 câu hình chóp;
  - "Điểm M(3; −2) có hoành độ…" luôn là 3 (`:1232`);
  - "Phương trình nào là bậc nhất…" luôn là "3x − 6 = 0".
- Câu "Bậc của đơn thức" (k0) là hàm của m và n nên chỉ có 12 mẫu. Chấp nhận được.
- Tỉ lệ thuộc lòng 22,7% là cao với lớp 8. Đề nghị đưa các câu tứ giác sang dạng tham số có hình vẽ (xem Câu 3).

**L8 — Nội dung vượt lớp**
- `:1229–1230`: hỏi hàm số "đồng biến/nghịch biến khi nào", là yêu cầu cần đạt lớp 10.
- `:1237`: "tỉ số diện tích r²" không có trong yêu cầu cần đạt lớp 8. Nếu giữ thì nên đổi thành câu khám phá có hình (xem bằng chứng De Bock ở Câu 3).
- `js/robot.js:10`, `:24`, `:62–64`, `:121–126`: chế độ 'trans' ở lớp 8 hỏi "đi theo véc-tơ (…)". Vectơ là yêu cầu cần đạt lớp 10 ([hoatieu](https://hoatieu.vn/phap-luat/chuong-trinh-giao-duc-pho-thong-tong-the-mon-toan-161480)). Lớp 9 thêm đối xứng trục, vốn là nội dung lớp 6.
- Kế hoạch lớp 7 đã nói "chế độ toạ độ của robot.js:24 chuyển sang lớp 8". Như vậy lớp 8 nên là **mặt phẳng toạ độ và đồ thị y = ax + b**, không phải vectơ.

**L9 — Lời phạt và lời trẻ con**
- `math.js` gọi `gradeGame` **không có** `gentle`, nên lớp 8 vẫn nhận "Chưa đúng, bé thử lại nhé!" (`js/grade.js:67`) kèm `sfx.bad(); Mascot.oops()` (`js/core.js:881`).
- Chế độ 'teen' đã có sẵn ở `js/core.js:877–879` (không âm báo sai, có `why`). MATH8 chưa có câu nào có trường `why`.
- Đóng vai lớp 8 còn gọi "bé" và phát `sfx.bad`:
  - `robot.js:126` ("Bé chạm điểm rô-bốt tới nhé!"), `:179`, `:199`, `:204`;
  - `balance.js:134`, `:153`, `:159`, `:206`, `:211` ("Bé cân xong hết rồi! Giỏi quá!");
  - `aquarium.js:111`, `:143` ("…cảm ơn bé!").

**L10 — Bể cá**
- `aquarium.js:23`: `prob` dùng cho lớp ≥ 8. Kế hoạch lớp 7 dời bài này xuống lớp 7 (`docs/superpowers/plans/2026-12-18-lop-7-cac-mon.md`, L7-0).
- Sau khi dời, lớp 8 cần một chế độ mới cho bể cá, nếu không lớp 8 sẽ trùng lớp 7.

**L11 — Cân lớp 8** (`balance.js:28`, `:37–43`)
- Chế độ 'neg' (bóng bay = −1) là một mô hình hợp lí cho phương trình có số âm. Xen 30% bài lớp 7.
- Không thấy lỗi chấm sai.
- Giới hạn của mô hình (xem Câu 3): nghiệm luôn là số nguyên dương 2–6, không có nghiệm âm, phân số hay hệ số âm của x.

### Inferences
- Thứ tự ưu tiên sửa: L1 (sai toán học) → L2 (hai đáp án đúng) → L9 (vi phạm QUY-TAC) → L3, L4 (lỗi trình bày) → L6 → L8.
- Không có lỗi chấm sai đáp án, nên L8-0 sửa nhỏ được, không cần viết lại bộ sinh đề.

### Gaps
- Chưa chạy giao diện để xem câu dài, ví dụ câu Thalès (`:1199`, khoảng 150 ký tự), hiển thị thế nào trên điện thoại dọc.
- Chưa đo chế độ 'neg' của cân bằng node, vì `blTask` cần DOM và Mini. Kết luận ở L11 chỉ dựa trên đọc mã.

---

## Câu 2 – Chỗ thiếu và chỗ lệch lớp so với yêu cầu cần đạt

### Takeaway
MATH8 có đủ 11 chủ đề, nhưng chủ yếu ở mức "nhận biết / một bước". Chỗ thiếu lớn nhất:
1. **Không có hình vẽ nào**: không có đồ thị, không có mặt phẳng toạ độ trong MATH8, không có hình tứ giác hay tam giác.
2. Hàm số thiếu phần **khái niệm** (bảng nào là hàm số) và phần **đọc đồ thị**.
3. Hai đường thẳng **cắt nhau** chưa có câu, chỉ có câu song song.
4. Phân thức chưa có quy đồng và trừ, chia phân thức.
5. Phương trình chưa có dạng có ngoặc hay mẫu số, chưa có bài nồng độ % hay tiền tệ.
6. Pythagore thuận (tính cạnh) chỉ có bộ 3-4-5; chưa có bài khoảng cách thực tế.
7. Thiếu dấu hiệu nhận biết tứ giác, định lí Thalès đảo ở dạng tính toán, đồng dạng tam giác vuông và đường cao hạ xuống cạnh huyền, hình đồng dạng phối cảnh.
8. Thống kê thiếu đọc biểu đồ thật và tìm số liệu vô lí.
9. Xác suất thiếu đếm kết quả thuận lợi trong trò chơi.

### Cited Findings
Đối chiếu yêu cầu cần đạt ([CT Toán 8](https://navi.edu.vn/thu-vien/wp-content/uploads/2024/08/chuong-trinh-moi-gdpt-2018-mon-toan-lop-8.pdf)) với `js/math.js:1164–1265`:

**Đa thức nhiều biến** (`g8Mono`)
- Có: bậc, nhân đơn thức, thu gọn, chia (một biến), nhân hai nhị thức.
- Thiếu: giá trị đa thức nhiều biến, cộng và trừ hai đa thức nhiều biến, chia đa thức **nhiều biến** cho đơn thức.

**Hằng đẳng thức** (`g8Ident`)
- Có: (x − a)², (bx + a)², (x + a)³, tổng và hiệu lập phương, tính nhanh.
- Thiếu: (A − B)³, khai triển (A − B)(A + B), dạng hai biến (x + 2y)², và dạng ngược "nhận ra hằng đẳng thức".
- Khái niệm "đồng nhất thức" chưa có câu.

**Phân tích nhân tử** (`g8Factor`)
- Có: đặt nhân tử chung, bình phương tổng, nhóm, hiệu hai bình phương.
- Thiếu: hằng đẳng thức kết hợp nhóm (ví dụ x² − 2xy + y² − 9), và dạng lập phương.
- Cả 4 dạng đều chỉ có dấu "+" (trừ dạng hiệu hai bình phương), nên học sinh có thể đoán theo dấu.

**Phân thức** (`g8Fraction`)
- Có: rút gọn, điều kiện xác định, cộng cùng mẫu, nhân, rút gọn dùng hằng đẳng thức.
- Thiếu: giá trị phân thức, hai phân thức bằng nhau, cộng **khác mẫu**, trừ, chia.

**Hàm số** (`g8Func`)
- Có: tính y, hệ số góc, song song, giao với trục tung, điểm thuộc đồ thị.
- Thiếu: "mô hình thực tế dẫn đến hàm số", bảng giá trị, **vẽ hoặc đọc đồ thị**, hai đường **cắt nhau**, bài thực tiễn chuyển động đều.
- Cần thêm câu "đồ thị nào là của y = 2x − 1" với hình vẽ.

**Toạ độ**
- Chỉ có `:1232` (hoành độ của M) và `:1233` (điểm trên trục hoành).
- Robot lớp 6–7 có chế độ 'plane', nhưng lớp 8 lại chuyển sang vectơ (`robot.js:24`). **Đúng lớp toạ độ lại không có bài toạ độ.**

**Phương trình** (`g8Eq`)
- Có: ax + b = cx + d, hình chữ nhật, chuyển động, tổng hai số, câu khái niệm.
- Thiếu: phương trình có ngoặc hoặc mẫu, bài nồng độ phần trăm (ví dụ liên môn chính thức), bài tuổi, bài năng suất.

**Pythagore**
- Chỉ có `:1190` (đường chéo hình chữ nhật 3t-4t-5t) và Pythagore đảo `:1239`.
- Thiếu: tính cạnh góc vuông, bộ ba khác 3-4-5, bài thang tựa tường, khoảng cách hai vị trí, **giải thích định lí**.

**Tứ giác** (`g8Quad`)
- Có: tổng góc, góc hình bình hành, diện tích hình thoi (nội dung ôn từ lớp 6), Pythagore, 6 câu thuộc lòng.
- Thiếu: góc kề đáy hình thang cân, dấu hiệu nhận biết dạng "tứ giác có … là hình gì" với hình vẽ.

**Thalès** (`g8Thales`)
- Có: Thalès, đường trung bình, phân giác (bị lỗi L1), lí thuyết.
- Thiếu: bài tính khoảng cách qua sông.

**Đồng dạng** (`g8Similar`)
- Có: tỉ lệ cạnh, tỉ số diện tích (ngoài yêu cầu cần đạt), Pythagore đảo, bóng cây, lí thuyết.
- Thiếu: các trường hợp đồng dạng của tam giác vuông, h² = b'c', hình đồng dạng phối cảnh.

**Thống kê và xác suất** (`g8Stat`)
- Chỉ có **1/21** suất trong MATH8 (`:1267`), tức khoảng 4,8% số câu, trong khi mỗi bộ sách dành cả một chương.
- Thiếu: câu "số liệu này có hợp lí không", đọc biểu đồ, chuyển dạng biểu diễn.

### Inferences
- Lệch tỉ trọng: đại số có 10/21 suất, thống kê và xác suất chỉ 1/21. Nên đưa thống kê và xác suất lên 3/21.
- Câu khái niệm có hình (đồ thị, tứ giác) là chỗ thiếu lớn nhất. Đây cũng là chỗ bằng chứng ủng hộ mạnh nhất (xem Câu 3).

### Gaps
- Chưa có danh mục dạng câu của sách bài tập để so độ khó. Mức "nhận biết" so với "vận dụng" ở trên chỉ là đánh giá của tôi.

---

## Câu 3 – Bằng chứng nghiên cứu và 5–8 thay đổi nên làm

### Takeaway
Bằng chứng ủng hộ các thay đổi sau:
1. **Ví dụ giải mẫu, có cả ví dụ sai để học sinh tìm lỗi**, áp dụng cho đại số.
2. **Hiểu dấu "=" là quan hệ hai vế** trước khi giải phương trình. Dùng mô hình cân có giới hạn và biết lúc nào thì rời mô hình.
3. **Nhiều cách biểu diễn hàm số được liên kết với nhau** (công thức – bảng – đồ thị), có kéo thả động.
4. **Tránh "ảo giác tuyến tính"** khi nói về diện tích hình đồng dạng.
5. **Phân loại tứ giác theo thứ bậc** (mức van Hiele 3).
6. **Luyện xen kẽ** các dạng bài.

Nghiên cứu luyện xen kẽ có hiệu ứng lớn nhất và được kiểm chứng tốt nhất: d = 0,83, thử nghiệm ngẫu nhiên đã đăng kí trước.

### Cited Findings
- **Luyện xen kẽ:**
  - Thử nghiệm ngẫu nhiên theo cụm, đăng kí trước, 54 lớp 7 (787 học sinh), 4 tháng. Nhóm luyện xen kẽ đạt 61% so với 38% của nhóm luyện theo khối trong bài kiểm tra không báo trước, d = 0,83. — [IES/WWC](https://ies.ed.gov/ncee/wwc/Study/88770); [Rohrer et al., bản PDF](https://Www.Gwern.net/doc/psychology/spaced-repetition/2019-rohrer.pdf)
  - Sách giáo khoa có trung bình khoảng 78% bài luyện theo khối và chỉ 11% bài xen kẽ. — [Rohrer et al.](https://Www.Gwern.net/doc/psychology/spaced-repetition/2019-rohrer.pdf)
- **Dấu "=" là quan hệ hai vế:** 177 học sinh lớp 6–8. Cách hiểu dấu "=" liên quan tới kết quả giải phương trình, kể cả khi đã kiểm soát năng lực toán. — [Knuth, Stephens, McNeil & Alibali 2006, JRME](https://alibali.psych.wisc.edu/wp-content/uploads/sites/371/2018/02/KnuthStephensMcNeilAlibali2006.pdf)
- **Ví dụ đúng và sai trong đại số:** hai thực nghiệm tại lớp học. Ví dụ sai (đứng riêng hoặc đi kèm ví dụ đúng) có lợi đặc biệt cho hiểu khái niệm. — [Booth, Lange, Koedinger & Newton 2013, Learning and Instruction 25:24–34](https://searchworks.jioinstitute.edu.in/articles/asx__85020312). Ví dụ giải mẫu cải thiện thành tích trong lớp Đại số so với chỉ làm bài tập — [Booth et al. 2015](https://www.academia.edu/15329025/Learning_Algebra_by_Example_in_Real_World_Classrooms)
- **Mô hình cân với số âm:**
  - Vlassis (2008) cho rằng khó khăn với số âm trong phương trình đến nhiều từ cách dùng dấu trừ bị hạn chế hơn là từ khái niệm số âm. Một mô hình hình ảnh triệt tiêu (khinh khí cầu với bao cát và bóng heli) tốt hơn mô hình kí hiệu. Đây là trích dẫn thứ cấp, bài gốc năm 2002 tôi chưa đọc. — [arXiv 2611.02294](https://arxiv.org/pdf/2611.02294)
  - Có khoảng cách nhận thức giữa số âm (−7) và hạng tử âm chứa ẩn (−7x). Có nghiên cứu so sánh phương pháp cân với phương pháp phép toán ngược. — [PMC8932579](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8932579/)
- **Hàm số và đồ thị:**
  - Bài tổng quan của Leinhardt, Zaslavsky & Stein (1990, Review of Educational Research 60(1)) bao gồm các nhiệm vụ diễn giải và dựng đồ thị qua công thức, bảng và đồ thị, cùng các quan niệm sai. — [bohrium listing](https://www.bohrium.com/paper-details/functions-graphs-and-graphing-tasks-learning-and-teaching/811933876954857473-12187)
  - Các nghiên cứu sau trích bài này cho lỗi "đọc đồ thị như hình ảnh" (ngọn đồi, con đường) — [par.nsf.gov](https://par.nsf.gov//servlets/purl/10169659) — và cho nhận xét rằng đồ thị thường khó tiếp cận hơn công thức — [Utrecht](https://dspace.library.uu.nl/bitstream/handle/1874/397212/Graphing_formulas_to_give_meaning_to_algebraic_formulas.pdf?sequence=2)
- **Ảo giác tuyến tính:**
  - Phần lớn học sinh 12–16 tuổi tin rằng phóng to k lần thì diện tích và thể tích cũng tăng k lần. Niềm tin này bền và khó sửa. — [De Bock et al., PME-28](https://emis.univie.ac.at/proceedings/PME28/SO/SO020_DeBock.pdf); [PME-28 PP011](https://emis.univie.ac.at/proceedings/PME28/PP/PP011_DeBock.pdf)
  - Gợi ý hình ảnh và siêu nhận thức giúp cải thiện. — [Pavlin-Bernardić & Mateša](https://www.bib.irb.hr/625192)
- **Phân loại tứ giác theo thứ bậc:**
  - Việc này khó với nhiều học sinh và gắn với mức van Hiele 3. Chương trình thường chọn cách phân loại thứ bậc (de Villiers 1994, qua Fujita & Jones). — [Fujita & Jones 2007](https://eprints.soton.ac.uk/49731/1/Fujita_Jones_RME_vol9_2007.pdf)
  - 24 học sinh lớp 8 nhận ra được mọi tứ giác, nhưng chỉ thấy quan hệ thứ bậc khi giáo viên hỏi gợi mở. — [Aktaş & Cansız Aktaş 2012](https://dergipark.org.tr/en/download/article-file/90562)
  - Hình học động giúp đạt mức van Hiele 3. — [Glasgow eprint](https://eprints.gla.ac.uk/297806/2/297806.pdf)

### Inferences — 5–8 thay đổi đề xuất
1. **Đồ thị y = ax + b kéo thả** (kĩ thuật ở Câu 4). Học sinh kéo hai điểm hoặc trượt a và b, và ba dạng biểu diễn (công thức – bảng – đồ thị) cập nhật cùng lúc.
   - Câu hỏi: "Kéo đường thẳng cho đi qua (0; −2) và có hệ số góc 3"; "Đồ thị nào của y = −x + 2?" (4 hình nhỏ); "Hai đường này cắt hay song song?".
   - Căn cứ: Leinhardt; lỗi đọc đồ thị như hình ảnh; đây cũng là chỗ thiếu lớn nhất.
2. **Robot lớp 8 = mặt phẳng toạ độ và đường thẳng**, thay cho vectơ.
   - Robot đi trên đường y = ax + b: "Robot đi từ (0; 1), mỗi bước sang phải 1 thì lên 2. Nó đi qua điểm nào?" Đây chính là hệ số góc dưới dạng "chạy và leo".
   - Bỏ vectơ (lớp 10). Tịnh tiến ở lớp 9 cũng nên bỏ.
3. **Cân lớp 8 làm cầu nối sang kí hiệu, rồi rời mô hình.**
   - Giữ chế độ bóng bay = −1 (căn cứ: khinh khí cầu của Vlassis).
   - Thêm màn "cân không vẽ được": nghiệm âm, hệ số âm của x, phương trình có ngoặc. Bạn đồng hành nói "cân không biểu diễn được x âm – giờ mình làm bằng kí hiệu".
   - Thêm câu "= là quan hệ": "Biến đổi nào giữ hai vế bằng nhau?" (căn cứ: Knuth 2006).
4. **Ví dụ giải mẫu có một bước sai** cho khai triển, phân tích nhân tử và phương trình.
   - Ví dụ: "(x − 3)² = x² − 9. Bạn Minh sai ở đâu?"; "2(x + 3) = 2x + 3"; "rút gọn (x + 3)/3 = x".
   - Căn cứ: Booth 2013; lỗi phân phối và rút gọn là quan niệm sai kinh điển. Các phương án nhiễu hiện có (`x² − a²` ở `:1172`) đã đúng tinh thần này. Thêm dạng "tìm bước sai" với lời `why` mô tả cách nghĩ.
5. **Hằng đẳng thức bằng mô hình diện tích.**
   - Một hình vuông cạnh a + b chia 4 mảnh. Học sinh kéo mảnh ghép để thấy (a + b)² = a² + 2ab + b², và cắt-ghép cho a² − b². Có thể làm với 6–8 cảnh soạn sẵn trong "Xưởng gạch hoa".
   - Phép chứng minh Pythagore bằng diện tích (4 tam giác vuông trong hình vuông) dùng chung bộ hình. Đây là yêu cầu "Giải thích được định lí Pythagore".
6. **Thứ bậc tứ giác có hình:** kéo đỉnh một tứ giác trong bảng hình học, nhãn tên đổi theo hình ("hình bình hành → hình chữ nhật khi có góc vuông"), kèm câu "Hình vuông có phải hình thoi không?". Sửa luôn lỗi L2. Căn cứ: Fujita & Jones; hình học động.
7. **Diện tích hình đồng dạng dạng khám phá** thay cho câu thuộc lòng r² (`:1237`). Phóng to tam giác gấp đôi trên lưới rồi đếm ô: diện tích ×4. Căn cứ: De Bock.
8. **Xen kẽ có chủ đích.** Khi chọn "tất cả", không để hai câu liền nhau cùng một dạng. Ôn lớp 7 (đa thức một biến, tỉ lệ) chiếm khoảng 20% số câu. Căn cứ: Rohrer d = 0,83.

### Gaps
- Tôi không tìm được bằng chứng định lượng riêng cho "kéo đồ thị động" so với đồ thị tĩnh ở lớp 8. Thay đổi 1 dựa trên tổng quan và lí thuyết biểu diễn, không dựa trên kích thước hiệu ứng.
- Chưa đọc trực tiếp bài Vlassis 2002 và Kaput. Kết luận về mô hình cân dựa trên nguồn thứ cấp.
- Không có nghiên cứu ở Việt Nam về các quan niệm sai này trong mẫu tôi tìm được.

---

## Câu 4 – Làm đồ thị y = ax + b tương tác trên canvas, chạy offline

### Takeaway
Hiện app **chưa có hình vẽ đồ thị nào**: không file Toán nào dùng canvas; danh sách các file dùng `getContext('2d')` không có math, robot hay balance. Có thể làm bằng một canvas 2D thuần, không cần thư viện, chạy offline, khoảng 150–200 dòng. Vẽ sắc nét theo DPR như QUY-TAC §3 yêu cầu.

### Cited Findings
- QUY-TAC yêu cầu: hình sắc nét theo DPR; nút chạm ≥ 48 px; chỉ dùng `transform/opacity` cho chuyển động; không dùng `??` hay `:has()`; giải phóng canvas cũ (§5). — `QUY-TAC.md` §3, §5 (repo)
- Mẫu xử lí DPR đã có trong repo (`paint.js`, `trace.js`, `numpaint.js` đều dùng canvas). — `js/*.js` (grep `getContext('2d')`)
- Chương trình khuyến khích phần mềm vẽ hình nhưng chỉ ở mức "nếu nhà trường có điều kiện". — [CT Toán 8](https://navi.edu.vn/thu-vien/wp-content/uploads/2024/08/chuong-trinh-moi-gdpt-2018-mon-toan-lop-8.pdf)

### Inferences — thiết kế đề xuất (tôi tự đề xuất, không lấy từ nguồn)
- **Lưới:** miền x, y ∈ [−6; 6], mỗi đơn vị bằng `cell` px. `canvas.width = cssW·dpr; ctx.setTransform(dpr,0,0,dpr,0,0)`. Chuyển toạ độ: `X = O.x + x·cell`, `Y = O.y − y·cell`.
  - Vẽ 3 lớp: lưới nhạt, trục có số (dùng dấu "−" qua hàm định dạng chung), rồi đường thẳng và điểm.
- **Cách tương tác, theo mức:**
  - (a) Chạm điểm trên lưới, tức "xác định điểm khi biết toạ độ". Bắt điểm vào giao điểm lưới gần nhất bằng `Math.round`.
  - (b) Kéo 2 điểm bắt lưới, đường thẳng vẽ lại. Hiện công thức y = ax + b với a = Δy/Δx, chỉ hiện khi a nguyên hoặc là phân số đơn giản.
  - (c) Thanh trượt a ∈ {−3…3}\{0} và b ∈ {−4…4}, hiện cả bảng giá trị x = −2…2.
  - (d) Hai đường thẳng cùng lúc để hỏi cắt nhau hay song song.
- **Sự kiện:** dùng `pointerdown/move/up` và `setPointerCapture`. Vùng chạm của điểm kéo có bán kính ≥ 24 px (đường kính 48 px). Vẽ lại bằng `requestAnimationFrame`, chỉ khi có thay đổi.
- **Chấm bài:** so sánh **số nguyên** (a, b sau khi bắt lưới), không so pixel. Kiểm tra bằng `(y2−y1) === a·(x2−x1)` để tránh lỗi số thực.
- **Bố cục:** dùng `Mini.fitStretch`. Điện thoại dọc thì lưới ở trên, thẻ câu hỏi ở dưới (như `robot.js:75–77`). Khi đổi kích thước thì đặt lại `width/height` và vẽ lại.
- **Câu chọn đáp án có hình** cho `gradeGame`: sinh 4 đồ thị nhỏ thành SVG chuỗi nhẹ (`<svg viewBox>` với `<line>`). Tiện cho `renderChoice` và không tốn bộ nhớ canvas trên iPad.
- **Giải phóng:** khi rời cảnh, đặt `canvas.width = canvas.height = 0` (QUY-TAC §5).
- **Chỗ đặt:** một module dùng chung, ví dụ `js/plane.js` (`Plane.make(el, {range, snap, onChange})`). Robot lớp 8, câu đồ thị MATH8, và chế độ "bể cá có toạ độ" đều dùng được.

### Gaps
- Chưa thử hiệu năng trên iPad cũ. Canvas vẽ lại theo `requestAnimationFrame` thường nhẹ, nhưng cần đo trong test `mini-*`.

---

## Câu 5 – Các sửa nhỏ cho L8-0

### Takeaway
L8-0 gồm khoảng 10 sửa nhỏ, không cần viết lại bộ sinh đề. Mọi sửa nằm trong `js/math.js:1162–1267`, `robot.js:24`, `aquarium.js:23` và `balance.js` (đổi lời).

### Cited Findings
Nguồn là mã trong repo và kết quả chạy ở Câu 1.
1. `math.js:1201`: buộc n < m, hoặc kiểm tra tam giác rồi `return null` (L1, 49,6%).
2. `math.js:1193`, `:1196` (và `:1194`): thay các phương án nhiễu đúng một phần (L2).
3. Thay mọi số âm trong MATH8 bằng hàm định dạng dấu trừ dùng chung từ L7-0, áp cho cả đề lẫn phương án (`:1214`, `:1224–1228`) (L3).
4. `:1214` và `:1167`: dùng hàm in hệ số (bỏ "1x", bỏ "+ 0") (L4, L5).
5. `:1247`: số lần ra mặt 6 h ≈ n/6, ví dụ `Math.round(n/6) + randInt(−3,3)`, chặn ≥ 1 (L6).
6. `:1229–1230`: bỏ câu đồng biến/nghịch biến (nội dung lớp 10). Thay bằng "Hai đường y = 2x + 1 và y = 2x − 3: cắt nhau hay song song?" và "Hai đường y = 2x + 1 và y = −x + 1 cắt nhau tại điểm nào trên trục tung?".
7. `math.js:1953` (`gradeGame` của Toán): bật `gentle:'teen'` cho lớp ≥ 4, giống kế hoạch L7-0, và viết `why` cho từng dạng câu. Ví dụ:
   - g8Eq k0: "Đưa các hạng tử có x về một vế – mỗi bước giữ hai vế bằng nhau."
   - g8Ident k0: "(A − B)² có ba hạng tử – đừng quên 2AB."
   - g8Thales k0: "Tỉ số trên cạnh AB bằng tỉ số trên cạnh AC."
   - g8Func k3: "Giao với trục tung khi x = 0."
   
   Không lộ đáp án.
8. `robot.js:24`: cho lớp 8 dùng 'plane' (đọc và đặt điểm), tạm bỏ 'trans'/vectơ. Thêm chế độ 'line' ở bản sau (Câu 4).
9. `aquarium.js:23`: sau khi `prob` dời xuống lớp 7, lớp 8 làm "xác suất thực nghiệm": bắt cá 20 lần có hoàn lại, ghi bảng tần số, so với tỉ số lí thuyết (đúng yêu cầu cần đạt thứ hai). Trước mắt có thể giữ `prob` cho lớp 8 đến khi chế độ mới xong.
10. Bỏ `sfx.bad` và chữ "bé" khi `Grown.on()` ở `robot.js:126/145/163/179/199/204`, `balance.js:134/153/159/206/211`, `aquarium.js:111/143`. Kế hoạch L7-0 đã nêu việc này; L8-0 chỉ kiểm lại.
11. Tuỳ chọn: tăng `g8Stat` từ 1 lên 3 suất trong `MATH8` (`:1267`). Đổi câu `:1237` (tỉ số diện tích) thành câu có lưới hoặc gắn nhãn "mở rộng".

### Inferences
- Các mục 1–5 và 7 sửa trong một tệp, test được bằng script node như ở Câu 1. Nên thêm kiểm tra tự động trong `tests/` cho:
  - không có `/(^|[^0-9])-\d/` trong đề hay phương án;
  - không có "1x";
  - tam giác hợp lệ.
- Mục 8–9 thay đổi giao diện Đóng vai, nên tách khỏi L8-0 nếu muốn giữ L8-0 thật nhỏ.

### Gaps
- Chưa kiểm tra MATH9 có dựa vào hàm `sg8`/`tx8` theo cách khiến việc sửa L3/L4 gây lỗi dây chuyền hay không. Hai hàm này được dùng tới MATH12 (`:1309`, `:1457`, `:1471`…). Đổi định dạng ở hàm chung phải chạy lại kiểm tra cho mọi lớp.
