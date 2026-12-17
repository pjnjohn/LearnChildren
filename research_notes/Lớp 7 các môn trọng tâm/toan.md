# Toán lớp 7 (12–13 tuổi): chương trình, bằng chứng, kiểm tra app Bé Học Vui

Phạm vi: Toán lớp 7 theo CT GDPT 2018. Gồm yêu cầu cần đạt, thứ tự HK1/HK2 của ba bộ sách, bằng chứng nghiên cứu, và kiểm tra mã `js/math.js` (MATH7), `balance.js`, `robot.js`, `aquarium.js`, `pizza.js`. Tôi đã chạy các bộ sinh đề bằng node. Script nằm trong `C:/Users/admin/AppData/Local/Temp/claude/s/078687912416/scratchpad/g7/` (`load.js`, `audit.js`, `t2.js`, `t3.js`), mỗi dạng sinh 20.000–300.000 lần. Ghi chú này không sửa gì trong repo.

## Câu 0 – Yêu cầu cần đạt Toán 7 (GDPT 2018), toạ độ và phương trình nằm ở lớp nào, thứ tự HK1/HK2

### Takeaway
Bảng lớp 7 gồm: số hữu tỉ, số thực (căn bậc hai số học, số vô tỉ, giá trị tuyệt đối, làm tròn và ước lượng), tỉ lệ thức và đại lượng tỉ lệ, biểu thức đại số, đa thức một biến (đủ bốn phép tính, **có phép chia**), hình khối (hộp chữ nhật, lập phương, lăng trụ đứng tam giác và tứ giác), góc và song song, tiên đề Euclid, **định lí và chứng minh**, tam giác (kể cả **trường hợp bằng nhau của tam giác vuông**), thống kê (biểu đồ quạt tròn, đoạn thẳng) và xác suất mở đầu. **Mặt phẳng toạ độ và phương trình bậc nhất một ẩn đều thuộc lớp 8, không thuộc lớp 7.** Cả ba bộ sách dạy số hữu tỉ, số thực, góc và song song ở HK1. Biểu thức đại số, quan hệ trong tam giác và xác suất ở HK2. Bốn khối còn lại đổi kì tuỳ bộ sách: tam giác bằng nhau, tỉ lệ thức, hình khối, thống kê.

### Cited Findings
**Yêu cầu cần đạt lớp 7, chép nguyên văn** ([CT GDPT 2018 môn Toán, bản đăng trên hoatieu.vn](https://hoatieu.vn/phap-luat/chuong-trinh-giao-duc-pho-thong-tong-the-mon-toan-161480)). Trang đặt tiêu đề "…2026" nhưng nội dung vẫn là TT 32/2018. Ghi chú lớp 6 đã xác nhận TT 101/2026 không sửa môn Toán.

*Số hữu tỉ*
- "Nhận biết được số hữu tỉ và lấy được ví dụ về số hữu tỉ." / "Nhận biết được tập hợp các số hữu tỉ." / "Biểu diễn được số hữu tỉ trên trục số." / "Nhận biết được số đối của một số hữu tỉ." / "Nhận biết được thứ tự trong tập hợp các số hữu tỉ. So sánh được hai số hữu tỉ." — [hoatieu](https://hoatieu.vn/phap-luat/chuong-trinh-giao-duc-pho-thong-tong-the-mon-toan-161480)
- "Thực hiện được các phép tính: cộng, trừ, nhân, chia trong tập hợp số hữu tỉ." / "Mô tả được phép tính luỹ thừa với số mũ tự nhiên của một số hữu tỉ và một số tính chất của phép tính đó (tích và thương của hai luỹ thừa cùng cơ số, luỹ thừa của luỹ thừa)." — [hoatieu](https://hoatieu.vn/phap-luat/chuong-trinh-giao-duc-pho-thong-tong-the-mon-toan-161480)
- "Mô tả được thứ tự thực hiện các phép tính, quy tắc dấu ngoặc, quy tắc chuyển vế trong tập hợp số hữu tỉ." / "Vận dụng được các tính chất giao hoán, kết hợp, phân phối của phép nhân đối với phép cộng, quy tắc dấu ngoặc với số hữu tỉ trong tính toán (tính viết và tính nhẩm, tính nhanh một cách hợp lí)." / "Giải quyết được một số vấn đề thực tiễn gắn với các phép tính về số hữu tỉ (ví dụ: các bài toán liên quan đến chuyển động trong Vật lí, trong đo đạc,...)." — [hoatieu](https://hoatieu.vn/phap-luat/chuong-trinh-giao-duc-pho-thong-tong-the-mon-toan-161480)

*Số thực*
- Căn bậc hai số học: "Nhận biết được khái niệm căn bậc hai số học của một số không âm." / "Tính được giá trị (đúng hoặc gần đúng) căn bậc hai số học của một số nguyên dương bằng máy tính cầm tay." — [hoatieu](https://hoatieu.vn/phap-luat/chuong-trinh-giao-duc-pho-thong-tong-the-mon-toan-161480)
- Số vô tỉ, số thực: "Nhận biết được số thập phân hữu hạn và số thập phân vô hạn tuần hoàn." / "Nhận biết được số vô tỉ, số thực, tập hợp các số thực." / "Nhận biết được trục số thực và biểu diễn được số thực trên trục số trong trường hợp thuận lợi." / "Nhận biết được số đối của một số thực." / "Nhận biết được thứ tự trong tập hợp các số thực." / "Nhận biết được giá trị tuyệt đối của một số thực." / "Thực hiện được ước lượng và làm tròn số căn cứ vào độ chính xác cho trước." — [hoatieu](https://hoatieu.vn/phap-luat/chuong-trinh-giao-duc-pho-thong-tong-the-mon-toan-161480)

*Tỉ lệ thức và đại lượng tỉ lệ*
- "Nhận biết được tỉ lệ thức và các tính chất của tỉ lệ thức." / "Vận dụng được tính chất của tỉ lệ thức trong giải toán." / "Nhận biết được dãy tỉ số bằng nhau." / "Vận dụng được tính chất của dãy tỉ số bằng nhau trong giải toán (ví dụ: chia một số thành các phần tỉ lệ với các số cho trước,...)." — [hoatieu](https://hoatieu.vn/phap-luat/chuong-trinh-giao-duc-pho-thong-tong-the-mon-toan-161480)
- "Giải được một số bài toán đơn giản về đại lượng tỉ lệ thuận (ví dụ: bài toán về tổng sản phẩm thu được và năng suất lao động,...)." / "Giải được một số bài toán đơn giản về đại lượng tỉ lệ nghịch (ví dụ: bài toán về thời gian hoàn thành kế hoạch và năng suất lao động,...)." — [hoatieu](https://hoatieu.vn/phap-luat/chuong-trinh-giao-duc-pho-thong-tong-the-mon-toan-161480)

*Biểu thức đại số, đa thức một biến*
- "Nhận biết được biểu thức số." / "Nhận biết được biểu thức đại số." / "Tính được giá trị của một biểu thức đại số." — [hoatieu](https://hoatieu.vn/phap-luat/chuong-trinh-giao-duc-pho-thong-tong-the-mon-toan-161480)
- "Nhận biết được định nghĩa đa thức một biến." / "Nhận biết được cách biểu diễn đa thức một biến; xác định được bậc của đa thức một biến." / "Tính được giá trị của đa thức khi biết giá trị của biến." / "Nhận biết được khái niệm nghiệm của đa thức một biến." / "Thực hiện được các phép tính: phép cộng, phép trừ, phép nhân, phép chia trong tập hợp các đa thức một biến; vận dụng được những tính chất của các phép tính đó trong tính toán." — [hoatieu](https://hoatieu.vn/phap-luat/chuong-trinh-giao-duc-pho-thong-tong-the-mon-toan-161480)

*Hình học trực quan.* Công cụ trích chỉ trả tối đa 125 ký tự mỗi dòng, nên dòng dài bị cắt ở "…".
- "Mô tả được một số yếu tố cơ bản (đỉnh, cạnh, góc, đường chéo) của hình hộp chữ nhật và hình lập phương." / "Giải quyết được một số vấn đề thực tiễn gắn với việc tính thể tích, diện tích xung quanh của hình hộp chữ nhật…" / "Mô tả được hình lăng trụ đứng tam giác, hình lăng trụ đứng tứ giác (ví dụ: hai mặt đáy là song song; …" / "Tính được diện tích xung quanh, thể tích của hình lăng trụ đứng tam giác, hình lăng trụ đứng tứ giác." — [hoatieu](https://hoatieu.vn/phap-luat/chuong-trinh-giao-duc-pho-thong-tong-the-mon-toan-161480)

*Hình học phẳng*
- "Nhận biết được các góc ở vị trí đặc biệt (hai góc kề bù, hai góc đối đỉnh)." / "Nhận biết được tia phân giác của một góc." / "Nhận biết được cách vẽ tia phân giác của một góc bằng dụng cụ học tập." — [hoatieu](https://hoatieu.vn/phap-luat/chuong-trinh-giao-duc-pho-thong-tong-the-mon-toan-161480)
- "Mô tả được một số tính chất của hai đường thẳng song song." / "Mô tả được dấu hiệu song song của hai đường thẳng thông qua cặp góc đồng vị, cặp góc so le trong." / "Nhận biết được tiên đề Euclid về đường thẳng song song." — [hoatieu](https://hoatieu.vn/phap-luat/chuong-trinh-giao-duc-pho-thong-tong-the-mon-toan-161480)
- "Nhận biết được thế nào là một định lí, chứng minh một định lí." / "Giải thích được định lí về tổng các góc trong một tam giác bằng 180°." / "Nhận biết được liên hệ về độ dài của ba cạnh trong một tam giác." / "Nhận biết được khái niệm hai tam giác bằng nhau." / "Giải thích được các trường hợp bằng nhau của hai tam giác, của hai tam giác vuông." / "Mô tả được tam giác cân và giải thích được tính chất của tam giác cân (ví dụ: hai cạnh bên bằng nhau;…" — [hoatieu](https://hoatieu.vn/phap-luat/chuong-trinh-giao-duc-pho-thong-tong-the-mon-toan-161480)
- "Nhận biết được khái niệm: đường vuông góc và đường xiên; khoảng cách từ một điểm đến một đường thẳng." / "Giải thích được quan hệ giữa đường vuông góc và đường xiên dựa trên mối quan hệ giữa cạnh và góc đối…" / "Nhận biết được đường trung trực của một đoạn thẳng và tính chất cơ bản của đường trung trực." / "Nhận biết được: các đường đặc biệt trong tam giác (đường trung tuyến, đường cao, đường phân giác, đường…" / "Diễn đạt được lập luận và chứng minh hình học trong những trường hợp đơn giản (ví dụ: lập luận và…" / "Giải quyết được một số vấn đề thực tiễn liên quan đến ứng dụng của hình học như: đo, vẽ, tạo dựng các hình đã học." — [hoatieu](https://hoatieu.vn/phap-luat/chuong-trinh-giao-duc-pho-thong-tong-the-mon-toan-161480)

*Thống kê và xác suất*
- "Thực hiện và lí giải được việc thu thập, phân loại dữ liệu theo các tiêu chí cho trước từ những nguồn: văn bản…" / "Giải thích được tính hợp lí của dữ liệu theo các tiêu chí toán học đơn giản (ví dụ: tính hợp lí, tính đại diện…" / "Đọc và mô tả thành thạo các dữ liệu ở dạng biểu đồ thống kê: biểu đồ hình quạt tròn (pie chart); biểu đồ…" / "Nhận biết được những dạng biểu diễn khác nhau cho một tập dữ liệu." / "Nhận ra được vấn đề hoặc quy luật đơn giản dựa trên phân tích các số liệu thu được ở dạng: biểu đồ hình quạt tròn…" / "Giải quyết được những vấn đề đơn giản liên quan đến các số liệu thu được ở dạng: biểu đồ hình quạt tròn…" / "Nhận biết được mối liên hệ giữa thống kê với những kiến thức trong các môn học khác trong Chương trình lớp 7 (…" — [hoatieu](https://hoatieu.vn/phap-luat/chuong-trinh-giao-duc-pho-thong-tong-the-mon-toan-161480)
- "Làm quen với các khái niệm mở đầu về biến cố ngẫu nhiên và xác suất của biến cố ngẫu nhiên trong các ví dụ đơn giản." / "Nhận biết được xác suất của một biến cố ngẫu nhiên trong một số ví dụ đơn giản (ví dụ: lấy bóng trong túi…" — [hoatieu](https://hoatieu.vn/phap-luat/chuong-trinh-giao-duc-pho-thong-tong-the-mon-toan-161480)

**Toạ độ và phương trình (đã kiểm, chốt câu hỏi còn mở ở lớp 6)**
- Lớp 7 không có "mặt phẳng toạ độ" và không có "phương trình bậc nhất một ẩn". Cả hai ở **lớp 8**. Dòng lớp 8 về toạ độ: "Xác định được toạ độ của một điểm trên mặt phẳng toạ độ;" (mục Hàm số và đồ thị). Dòng về phương trình: "Hiểu được khái niệm phương trình bậc nhất một ẩn và cách giải." — [hoatieu](https://hoatieu.vn/phap-luat/chuong-trinh-giao-duc-pho-thong-tong-the-mon-toan-161480)
- Lớp 7 chỉ có **"quy tắc chuyển vế trong tập hợp số hữu tỉ"** (tìm x đơn giản) và **"nghiệm của đa thức một biến"**. Đây là bậc thang ngay trước phương trình. — [hoatieu](https://hoatieu.vn/phap-luat/chuong-trinh-giao-duc-pho-thong-tong-the-mon-toan-161480)
- Về tam giác đều 60°: bảng chỉ yêu cầu tam giác cân ("hai cạnh bên bằng nhau;…"). Số đo 60° là hệ quả của tổng ba góc và tam giác cân. Bài "Tam giác cân" nằm ở lớp 7 trong cả ba bộ sách (KNTT Bài 16, CD Ch.7 §7, CTST Ch.8 Bài 3), xem các link bên dưới. Vì vậy quyết định lớp 6 dời 60° sang lớp 7 khớp với chỗ dạy tam giác cân.

**Thứ tự học kì**
- **KNTT** ([VietJack – Toán 7 KNTT](https://vietjack.com/toan-7-kn/index.jsp)). Tập 1 (HK1): Ch.1 Số hữu tỉ (B1–4, có "Quy tắc chuyển vế") → Ch.2 Số thực (B5 số thập phân vô hạn tuần hoàn, B6 số vô tỉ và căn bậc hai số học, B7 tập hợp số thực) → Ch.3 Góc và đường thẳng song song (B8–11, **B11 "Định lí và chứng minh định lí"**) → Ch.4 Tam giác bằng nhau (B12–16, **B15 các trường hợp bằng nhau của tam giác vuông**, B16 tam giác cân và đường trung trực) → Ch.5 Thu thập và biểu diễn dữ liệu (B17–19, quạt tròn, đoạn thẳng) → hoạt động trải nghiệm "Vẽ hình đơn giản với phần mềm GeoGebra". Tập 2 (HK2): Ch.6 Tỉ lệ thức và đại lượng tỉ lệ (B20–23) → Ch.7 Biểu thức đại số và đa thức một biến (B24–28, **B28 phép chia đa thức**) → Ch.8 Biến cố và xác suất (B29–30) → Ch.9 Quan hệ giữa các yếu tố trong tam giác (B31–35) → Ch.10 Hình khối trong thực tiễn (B36–37).
- **Cánh Diều** ([VietJack – Toán 7 CD](https://vietjack.com/toan-7-cd/index.jsp)). Tập 1: Ch.1 Số hữu tỉ (gồm §5 Biểu diễn thập phân) → Ch.2 Số thực (căn bậc hai, ℝ, giá trị tuyệt đối, **làm tròn và ước lượng**, rồi **tỉ lệ thức, dãy tỉ số bằng nhau, tỉ lệ thuận, tỉ lệ nghịch** cũng ở đây) → Ch.3 Hình học trực quan (hộp, lăng trụ) → Ch.4 Góc và đường thẳng song song (§4 Định lí). Tập 2: Ch.5 Thống kê và xác suất (trò chơi đơn giản) → Ch.6 Biểu thức đại số (đến phép chia) → Ch.7 Tam giác (13 bài: tổng góc, quan hệ góc–cạnh, bất đẳng thức tam giác, c.c.c, c.g.c, g.c.g, cân, vuông góc–xiên, trung trực, bốn đường đồng quy).
- **CTST** ([VietJack – Toán 7 CTST](https://vietjack.com/toan-7-ct/index.jsp)). Tập 1: Ch.1 Số hữu tỉ (có Bài 5 "Thực hành tính tiền điện") → Ch.2 Số thực (Bài 4 "Tính chỉ số BMI") → Ch.3 Hình khối → Ch.4 Góc và song song (Bài 4 Định lí và chứng minh, Bài 5 GeoGebra) → Ch.5 Thống kê. Tập 2: Ch.6 Đại lượng tỉ lệ → Ch.7 Biểu thức đại số → Ch.8 Tam giác (10 bài) → Ch.9 Xác suất ("Nhảy theo xúc xắc").

### Inferences
- Ba bộ đều đặt ở **HK1**: số hữu tỉ, số thực, góc và song song, định lí. Ba bộ đều đặt ở **HK2**: biểu thức đại số và đa thức, quan hệ trong tam giác và đường đồng quy, xác suất. Bốn khối đổi kì:
  - tam giác bằng nhau: KNTT ở HK1, CD và CTST ở HK2;
  - tỉ lệ thức: CD ở HK1, KNTT và CTST ở HK2;
  - hình khối: CD và CTST ở HK1, KNTT ở HK2;
  - thống kê: KNTT và CTST ở HK1, CD ở HK2.
- Đề xuất cho app: lấy KNTT làm trục (giống quyết định ở lớp 6) và gắn `term`. Bốn khối đổi kì cho mở ở cả hai kì, chỉ đổi thứ tự gợi ý, để con học bộ nào cũng không bị khoá.
- Rô-bốt lớp 6–7 ở chế độ toạ độ có số âm là **sai lớp**: toạ độ thuộc lớp 8. Cân ⚖️ `eq2` (ax + b = cx + d) đúng ra là phương trình lớp 8. Ở lớp 7 nên trình bày nó như **"quy tắc chuyển vế / tìm x"**, với hệ số nguyên nhỏ, chưa dùng chữ "phương trình". Phương án khác là dời `eq2` lên lớp 8 và cho lớp 7 làm "chuyển vế với số hữu tỉ".

### Gaps
- Công cụ trích cắt những dòng dài hơn 125 ký tự, nên phần sau dấu "…" của vài dòng (hình khối, tam giác cân, đường đồng quy, thống kê) chưa chép đủ. Nên mở PDF TT 32/2018 để chép trọn.
- Tôi chưa mở sách để xem "tam giác đều có mỗi góc 60°" nằm ở đúng bài nào (KNTT B16 hay B12). Mới biết chắc nó thuộc khối tam giác cân lớp 7.
- Tôi chưa kiểm thứ tự tiết theo tuần (kế hoạch dạy học). VietJack chỉ cho mục lục theo tập.

## Câu 1 – Bằng chứng: số hữu tỉ và vô tỉ, suy luận tỉ lệ, chuyển sang đại số, chứng minh tuổi 12–13, tam giác bằng nhau, xác suất, luyện xen kẽ

### Takeaway
Có ba bằng chứng mạnh, áp dụng được ngay:
- **Luyện xen kẽ** ở chính lớp 7 (d = 0,83).
- **Hiểu dấu "=" như quan hệ** dự báo khả năng giải phương trình (lớp 6–8). Hiểu theo cách này chỉ tăng từ 29% lên 46% qua ba năm.
- **Ảo tưởng tuyến tính** rất bền: học sinh đem lối nghĩ "tỉ lệ thuận" áp vào bài tỉ lệ nghịch và bài diện tích, thể tích.

Về chứng minh, Healy & Hoyles cho thấy học sinh thấy **ví dụ cụ thể thuyết phục hơn** chứng minh hình thức. Em giỏi nhất viết chứng minh **bằng lời thường**. Phần mềm hình học động có tác dụng dương, mức vừa đến lớn, trên thành tích chung. Ví dụ giải sẵn bỏ dần từng bước có hiệu quả ở bài hình lớp 6. Bằng chứng cho bài trực giác số vô tỉ và xác suất ở tuổi này mỏng hơn, chủ yếu là mô tả lỗi.

### Cited Findings
**Luyện xen kẽ, truy hồi**
- Thử nghiệm ngẫu nhiên theo lớp với 787 học sinh lớp 7: luyện xen kẽ đạt 61% so với 38% ở bài kiểm tra bất ngờ sau ít nhất một tháng, d = 0,83. WWC xếp là hiệu quả dương có ý nghĩa. Dẫn lại từ báo cáo lớp 6 — [WWC Study 88770](https://ies.ed.gov/ncee/wwc/Study/88770)

**Dấu "=" và chuyển sang đại số**
- 177 học sinh lớp 6–8 (47, 72, 58 em). Em nào định nghĩa dấu "=" theo nghĩa quan hệ thì giải phương trình kiểu 3x + 7 = 25 tốt hơn, kể cả sau khi đã kiểm soát điểm thi chuẩn hoá — [Knuth, Stephens, McNeil & Alibali 2006, JRME 37(4)](https://labweb.education.wisc.edu/knuth/taar/papers_rep_pub/JRME2006.pdf)
- Một bài khác của cùng nhóm cho thấy tỉ lệ định nghĩa theo quan hệ chỉ tăng từ 29% (lớp 6) lên 46% (lớp 8). Con số này tôi lấy qua bản tóm tắt của công cụ tìm kiếm — [Knuth et al. 2008](https://alibalilab.wiscweb.wisc.edu/wp-content/uploads/sites/371/2018/02/KnuthAlibaliHattikudurMcNeilStephens2008.pdf)
- Küchemann/CSMS (chữ là vật, là ẩn cụ thể, là số tổng quát): tìm kiếm **không ra nguồn gốc** có thể dẫn, xem Gaps.

**Suy luận tỉ lệ**
- "Ảo tưởng tuyến tính" là xu hướng dùng suy luận tuyến tính ở chỗ không tuyến tính, và vẽ quan hệ hàm thành đường thẳng — [De Bock, Van Dooren, Janssens & Verschaffel, PME28](https://emis.univie.ac.at/proceedings/PME28/PP/PP011_DeBock.pdf)
- Nghiên cứu năm 2013 so sánh cách học sinh hiểu hàm tỉ lệ thuận, tỉ lệ nghịch và hàm bậc nhất có hằng số. Lỗi nhiều nhất phụ thuộc vào dạng biểu diễn — [KU Leuven Lirias](https://lirias.kuleuven.be/retrieve/250599)
- Thử gỡ lối nghĩ quá dựa vào tuyến tính — [Van Dooren et al. PME29](https://www.maths.tcd.ie/EMIS/proceedings/PME29/PME29RRPapers/PME29Vol4VanDoorenEtAl.pdf). Có báo cáo rằng bỏ lựa chọn "tuyến tính" khỏi câu nhiều lựa chọn giúp tránh lỗi này. Thông tin này lấy qua tóm tắt tìm kiếm, nguồn [hrcak](https://hrcak.srce.hr/file/116280).

**Chứng minh ở tuổi 12–15**
- Healy & Hoyles (2000), JRME 31(4), 396–428, khảo sát học sinh 14–15 tuổi khá giỏi. Các em có **hai quan niệm về chứng minh** cùng lúc. Lập luận đại số được chọn khi muốn "được điểm cao". Lập luận các em thấy thuyết phục và giải thích được thì loại đại số ra. **Lập luận bằng ví dụ chiếm phần lớn** trong chứng minh các em tự viết, dù phần đông biết giới hạn của nó. **Em giỏi nhất viết chứng minh bằng lời thường**, không dùng đại số — [NCTM JRME](https://nctm.org/Publications/Journal-for-Research-in-Mathematics-Education/2000/Vol31/Issue4/A-Study-of-Proof-Conceptions-in-Algebra)
- Phần mềm hình học động: tổng quan hệ thống của Chan & Leung (2014, JECR 51(3)) được mô tả là có tác dụng dương, lớn trên thành tích (nguồn thứ cấp). Phân tích gộp ba tầng của Ji, Guo & Song (107 nghiên cứu) cho d = 0,632 và nêu khả năng có hiệu ứng mới lạ — [tổng hợp trích dẫn, BNU PDF](https://guok.bnu.edu.cn/docs/2024-09/34f51d33fa7f46179225c99e73894b7e.pdf)
- Kéo điểm mà giữ bất biến (maintaining dragging) có thể là cầu nối, nhưng cũng có thể là khoảng hở, giữa phỏng đoán và chứng minh. Đây là nghiên cứu định tính — [Baccaglini-Frank & Antonini, arXiv](https://arxiv.org/pdf/1605.02583)
- Ví dụ giải sẵn bỏ dần bước, bài hình lớp 6, N = 114, chia ngẫu nhiên, chạy trên ASSISTments: nhóm bỏ dần bước có mức tiến bộ lớn nhất. Chỉ kiến thức nền làm thay đổi tác dụng — [eScholarship](https://escholarship.org/uc/item/2854h4v0)

**Số vô tỉ**
- 46 giáo viên Toán THCS–THPT tương lai: trực giác về số vô tỉ mâu thuẫn với kiến thức hình thức. Các vấn đề là mật độ số, vị trí trên trục số, phép tính giữa hữu tỉ và vô tỉ. Lỗi được báo cáo: đồng nhất số vô tỉ với "căn", nghĩ tổng hay tích hai số vô tỉ luôn vô tỉ — [Sirotic & Zazkis 2007, ESM 65](https://link.springer.com/doi/10.1007/s10649-006-9041-5)
- Cùng tác giả có bài "Irrational numbers on the number line—Where are they?" (IJMEST 38(4)) — [core.ac.uk](https://core.ac.uk/download/56372005.pdf)

**Xác suất**
- Thiên kiến đồng khả năng (Lecoutre 1992) là tin rằng biến ngẫu nhiên nào cũng chia đều. Đã thấy ở hơn 1.000 sinh viên. Thiên kiến này **có vẻ tăng theo số năm học xác suất**. Ví dụ kinh điển: tổng 11 có khả năng gấp đôi tổng 12 khi gieo hai xúc xắc — [Gauvrit & Morsanyi, PMC4310748](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4310748/)

### Inferences
- **Số vô tỉ:** chỉ nhận dạng "√ là vô tỉ" sẽ nuôi đúng lỗi "vô tỉ = căn". Cần câu có √4, √9 (căn mà hữu tỉ) và π (vô tỉ không có căn). App đã có cả hai loại (`math.js:1049`), nên giữ lại. Nên thêm việc đặt √2 trên trục số giữa 1,4 và 1,5, và so sánh √2 với 1,41.
- **Tỉ lệ:** mỗi bài tỉ lệ nghịch nên có một câu nhiễu "đáp án tuyến tính" (cộng thêm hoặc nhân thuận). Gợi ý `why` hỏi lại: "Hai đại lượng cùng tăng hay một tăng một giảm?" App đã có câu nhiễu kiểu `y1` và `d1+w2-w1` (`math.js:1093,1095`).
- **Đại số:** cân ⚖️ là hình ảnh trực tiếp của dấu "=" như quan hệ. Ở lớp 7 nên nối cân với "quy tắc chuyển vế", đúng chương trình.
- **Chứng minh:** đi theo ba bước.
  1. Kéo hình để thấy tính chất luôn đúng (thuyết phục bằng ví dụ, đúng điều Healy & Hoyles thấy học sinh chấp nhận).
  2. Hỏi "vì sao luôn đúng?" và xếp thẻ lí do bằng lời thường.
  3. Ví dụ giải sẵn bỏ dần từng bước (GT/KL rồi các bước lập luận).
  Cách này hợp với YCCĐ "Diễn đạt được lập luận và chứng minh hình học trong những trường hợp đơn giản".
- **Xác suất:** cho gieo hay rút ảo nhiều lần rồi so với phân số. Thêm một câu hỏi về hai khả năng không đều nhau (ví dụ túi 3 đỏ 1 xanh: "đỏ và xanh có cùng khả năng không?"). Đây là cách chặn thiên kiến đồng khả năng.

### Gaps
- Chưa tìm được bản gốc Küchemann (1978/1981, CSMS) có tỉ lệ từng mức hiểu chữ. Tìm kiếm trả về kết quả không liên quan. Không dẫn số liệu nào của Küchemann.
- Chưa có cỡ tác dụng gốc của Chan & Leung (chỉ có mô tả thứ cấp). Chưa có nghiên cứu ngẫu nhiên riêng về **dạy tam giác bằng nhau** ở tuổi 12–13.
- Chưa có thử nghiệm ngẫu nhiên về dạy trực giác số vô tỉ cho học sinh 12–13 tuổi. Sirotic & Zazkis khảo sát người lớn.

## Câu 2 – App đang có gì cho Toán lớp 7: lỗi, thiếu, sai lớp, phạt và chữ "Bé" (đã đọc mã và chạy node)

### Takeaway
`MATH7` có 12 hàm, 25 ô (`math.js:1031-1158`), cộng thêm 5 hàm viết thẳng trong `MATH[7]` (`math.js:1824-1830`). Phủ tên chủ đề khá rộng, đáp án gần như đúng hết. Nhưng có các vấn đề sau:
- Một hàm có **30,5% câu viết hỏng** ("7/1", "9/3", "6/6").
- Bài làm tròn chấm **sai 5,6% số câu có chữ số 5 ở hàng quyết định** (hàng phần trăm).
- 3,2% câu trộn hai loại dấu trừ "−" và "-".
- Không có gợi ý `why`, không có `term`. Sai thì vẫn kêu `sfx.bad`, gấu buồn, và hiện "Chưa đúng, **bé** thử lại nhé!".
- **Không có một hình vẽ nào**, kể cả bài hình học, biểu đồ quạt tròn, biểu đồ đoạn thẳng.
- Không có `MATH_TASKS[7]`, nên toàn bộ là câu trắc nghiệm.
- Thiếu phép chia đa thức, tam giác vuông bằng nhau, định lí GT/KL, lăng trụ tứ giác, trục số, ước lượng.
- Trò Đóng vai lớp 7: rô-bốt toạ độ và cân phương trình là sai lớp (đều thuộc lớp 8). Bể cá và bánh pizza lớp 7 chỉ có nội dung lớp 5–6. Cả bốn trò vẫn gọi "bé" và kêu `sfx.bad`.

### Cited Findings (mã nguồn của app; số liệu từ script node trong scratchpad)
**Chạy tự động.** Mỗi hàm 20.000 lần, chế độ tiếng Việt. Không có lỗi chạy, không có câu mà đáp án nằm ngoài các lựa chọn, không có câu dưới 4 lựa chọn, không có câu có hai lựa chọn cùng giá trị (sau khi quy phân số về số).

| Mục | Vị trí | Phát hiện |
|---|---|---|
| **Cộng số hữu tỉ (hàm thêm)** | `js/math.js:1829` | `b,d = randInt(1,6)` và không rút gọn, nên **6.108/20.000 câu (30,5%)** có "x/1" hoặc phân số chưa tối giản: "7/1 + 9/3 = ?", "3/1 + 4/1", "-6/6 + (-3/1)". Lớp 6 đã chê đúng lỗi này ("8/2"). |
| **Làm tròn** | `js/math.js:1051-1054` (`g7Real` k=2) | `Math.round(x*f)/f` tính bằng số máy. Ở hàng phần trăm khi chữ số thứ ba là 5: **116/2.077 câu sai (5,6%)**, ví dụ 72,835 → app chấm 72,83 (đúng là 72,84), 9,825 → 9,82 (đúng là 9,83). Hàng phần mười: 0/2.628 sai. Cùng lỗi với lớp 5 và 6. Tính trên mọi câu làm tròn: 100/28.752 = 0,35%. |
| Dấu trừ trộn | toàn `MATH7` | **1.940/60.000 câu (3,2%)** có "−" (U+2212) ở đề nhưng "-" ở đáp án, ví dụ "(−3)³ = ?" có đáp án "-27" (`math.js:1045`), "x = -7" (`math.js:1104`). Lớp 8 đã sửa bằng `.replace('-','−')` (`math.js:1302`). |
| (−2)² không bao giờ ra | `math.js:1045` | 0/100.000. Lí do: a·e = r làm câu nhiễu trùng đáp án, `o7` trả null và bỏ câu. Đây lại là bẫy dấu điển hình nhất (−2² và (−2)²). Tương tự: (±1/b)ᵉ hiếm, đối đỉnh 90° và tam giác cân có Â = 60° không bao giờ ra. Không sai, nhưng hụt đúng những câu hay. |
| Cạnh lớn nhất lệch đáp án | `math.js:1134-1137` | Đáp án "AB" chiếm 54% (AC 23%, BC 23%), vì Ĉ = 180 − Â − B̂ với Â, B̂ trong 30–80 nên Ĉ hay lớn nhất. Con đoán "AB" thì đúng hơn một nửa. Câu "góc lớn nhất" thì đều (33/33/33). |
| Hộp chữ nhật "dài < rộng" | `math.js:1145-1146` | a, b độc lập trong 2–9, nên khoảng 44% câu có chiều dài < chiều rộng ("dài 2 cm, rộng 8 cm"). Sai quy ước cách gọi. |
| Phân bố đáp án | — | Xúc xắc: 1/3 26%, 1/2 24%, các đáp án khác khoảng 12%. Số vô tỉ đều 20% (√2, √3, √5, √7, π). Quý cao/thấp nhất đều khoảng 25%. Không có câu "luôn cùng đáp án". |
| Chia ba phần | `math.js:1089-1090` | Khi (p+q+r)·t chia hết cho 3 thì `S/3` trùng `q*t` và bị lọc. Vẫn đủ 4 lựa chọn. Không lỗi. |

**Đúng nội dung (đã đọc từng nhánh):** tỉ lệ nghịch giữ x·y không đổi (`:1093`). Bài công nhân tính tot, d1, ans đều nguyên (`:1095`). Góc ngoài, tam giác cân, bất đẳng thức tam giác có câu nhiễu suy biến p, q, p+q (`:1130-1131`), AG = 2/3 AM (`:1133`). Lăng trụ tam giác vuông p chẵn nên thể tích nguyên (`:1150`). Xúc xắc: số nguyên tố 1/2, lớn hơn 4 là 1/3, lớn hơn 1 là 5/6, đều đúng (`:1121`).

**Phạt, chữ "Bé", gợi ý**
- `startMath` (`js/math.js:1952-1957`) **không truyền `gentle`**, nên lớp 7 rơi vào `else { sfx.bad(); Mascot.oops(); }` (`js/core.js:881`). Lời sai mặc định là "Chưa đúng, bé thử lại nhé!" (`js/grade.js:76`). Nhánh `'teen'` đã viết sẵn ở `core.js:878-879` và đọc `target.why`, nhưng **không hàm g7 nào có `why`**. Các `ex` chỉ hiện khi đúng (`grade.js:68`).
- Không có `term`/`order`, nên con lớp 7 gặp đa thức hay đường đồng quy (HK2) ngay từ tuần đầu.

**Hình vẽ:** `js/math.js` không có `svg` hay `<canvas>` (grep đếm ra 0). Mọi câu góc, song song, tam giác, quạt tròn, đoạn thẳng, hình khối đều chỉ có chữ. Câu "biểu đồ đoạn thẳng" (`:1110-1111`) thực ra là tìm số lớn nhất trong một dãy số.

**Thiếu so với YCCĐ** (đối chiếu bảng ở Câu 0):
- *Số:* biểu diễn số hữu tỉ và số thực trên trục số; nhận biết số thập phân hữu hạn và vô hạn tuần hoàn (chỉ có một câu 1/3); quy tắc dấu ngoặc, thứ tự phép tính và tính nhanh với số hữu tỉ; **ước lượng**; làm tròn "theo độ chính xác cho trước" (ví dụ d = 0,05); so sánh số thực (√2 và 1,41); căn bậc hai gần đúng.
- *Đại số:* biểu thức số so với biểu thức đại số; viết biểu thức từ lời. Đa thức: sắp xếp, hệ số cao nhất, hệ số tự do, **trừ đa thức**, **nhân đa thức với đa thức** (chỉ có đơn thức × nhị thức, `:1103`), **chia đa thức** (không có).
- *Hình:* lăng trụ đứng **tứ giác**, diện tích xung quanh lăng trụ, đường chéo hình hộp; vẽ tia phân giác; **định lí: giả thiết và kết luận**, chứng minh; **trường hợp bằng nhau của tam giác vuông** (cạnh huyền – góc nhọn, cạnh huyền – cạnh góc vuông); nhận ra cặp tam giác bằng nhau trên hình; khoảng cách từ điểm đến đường thẳng.
- *Thống kê:* đọc biểu đồ thật, phân loại dữ liệu theo tiêu chí, tính đại diện.
- *Xác suất:* thí nghiệm, khái niệm đồng khả năng.

**Trò Đóng vai ở lớp 7**
- ⚖️ `js/balance.js:25` → `eq2` (hộp x ở cả hai đĩa, ax + b = cx + d, `:11,40-41`). Đây là phương trình bậc nhất, **lớp 8**. Có `sfx.bad()` ở `:134,206`. Lời có "Bé" ở `:83,89,94,107,134,154,159,169-175,206,211`.
- 🤖 `js/robot.js:24` → `lv<=7 ? 'plane'`, mặt phẳng toạ độ có số âm (`:9,57`). Đây là **lớp 8**. Kế hoạch L6-0 đã ghi tạm tắt màn này ở lớp 6–7. Có `sfx.bad()` ở `:145,163,179,199`, và "bé" trong lời gợi ý (`:183-185`).
- 🐠 `js/aquarium.js:23,32` → lớp 6–7 'ratio', lớp 7 thêm phần trăm. Đây là nội dung **lớp 6** ("tỉ số và tỉ số phần trăm"). Chế độ 'prob' (phân số khả năng) chỉ có từ lớp 8 (`:23`), trong khi xác suất mở đầu là bài lớp 7. Có `sfx.bad()` ở `:111`, "bé" ở `:74,133,143`.
- 🍕 `js/pizza.js:21` → lớp ≥ 6 là 'pct' (phần trăm hoặc phân số của cái bánh), nội dung lớp 5–6. Có `sfx.bad()` ở `:83,92,107,119`, "cảm ơn bé" ở `:124`.

### Inferences
- Lớp 7 trên app chạy đúng về số học. Chỗ yếu là **cách nói chuyện** (phạt, "bé") và **hình học không có hình**. Đây là hai chỗ báo cáo lớp 6 đã chỉ ra, nay lặp lại ở lớp 7.
- Chương trình lớp 7 có nhiều hình học phẳng nhất cấp hai. Không có hình thì con không thể "nhận biết cặp góc so le trong" hay "nhận ra hai tam giác bằng nhau" như sách dạy. Câu chữ hiện tại chỉ kiểm việc nhớ tên.

### Gaps
- Tôi chưa chạy test giao diện hay chụp màn hình (đã giữ đúng phạm vi chỉ đọc). Chưa kiểm câu dài như bài công nhân có tràn khung trên điện thoại dọc không.
- Chưa kiểm bản tiếng Anh (`__LANG='en'`) của MATH7. Script chỉ chạy tiếng Việt.

## Câu 3 – 5–8 thay đổi giá trị nhất, thứ tự HK1/HK2, cách trình bày chứng minh hình học trên iPad, đợt sửa nhỏ L7-0

### Takeaway
Ưu tiên theo thứ tự:
1. Đợt **L7-0**: `'teen'` và `why`, rút gọn phân số, hàm làm tròn chung, dấu "−", câu lệch đáp án, tắt rô-bốt toạ độ ở lớp 7.
2. Gắn **term/order theo KNTT**.
3. Một **bảng hình học kéo thả trên canvas** dùng chung cho góc, song song, tam giác, tam giác bằng nhau.
4. **Thẻ xếp bước chứng minh** (GT/KL rồi lí do), bỏ dần từng bước.
5. Đủ bốn phép tính đa thức, kể cả chia.
6. Biểu đồ quạt tròn và đoạn thẳng vẽ thật, có câu dữ liệu vô lí.
7. Đưa xác suất (gieo, rút ảo) xuống lớp 7 trong Bể cá.
8. Cân ⚖️ lớp 7 đổi thành "chuyển vế", phương trình để lớp 8.

### Cited Findings
- Các yêu cầu đích danh là căn cứ cho mục 3, 4, 5, 7: "Diễn đạt được lập luận và chứng minh hình học trong những trường hợp đơn giản", "Nhận biết được thế nào là một định lí, chứng minh một định lí", "Giải thích được các trường hợp bằng nhau của hai tam giác, của hai tam giác vuông", "phép chia trong tập hợp các đa thức một biến", "quy tắc chuyển vế trong tập hợp số hữu tỉ" — [CT 2018, hoatieu](https://hoatieu.vn/phap-luat/chuong-trinh-giao-duc-pho-thong-tong-the-mon-toan-161480)
- KNTT và CTST đều có bài làm hình bằng GeoGebra ở HK1 ("Vẽ hình đơn giản với phần mềm GeoGebra"; "Vẽ hai đường thẳng song song và đo góc bằng GeoGebra"). Như vậy hình học động đã có sẵn trong chương trình — [KNTT](https://vietjack.com/toan-7-kn/index.jsp), [CTST](https://vietjack.com/toan-7-ct/index.jsp)
- Phần mềm hình học động: tác dụng dương, d = 0,632 (107 nghiên cứu, có nêu hiệu ứng mới lạ) — [BNU PDF](https://guok.bnu.edu.cn/docs/2024-09/34f51d33fa7f46179225c99e73894b7e.pdf). Ví dụ giải sẵn bỏ dần bước có hiệu quả ở bài hình lớp 6 — [eScholarship](https://escholarship.org/uc/item/2854h4v0). Học sinh tin ví dụ cụ thể và em giỏi viết chứng minh bằng lời thường — [Healy & Hoyles 2000](https://nctm.org/Publications/Journal-for-Research-in-Mathematics-Education/2000/Vol31/Issue4/A-Study-of-Proof-Conceptions-in-Algebra)
- Luyện xen kẽ ở lớp 7, d = 0,83 — [WWC 88770](https://ies.ed.gov/ncee/wwc/Study/88770). Hiểu dấu "=" theo quan hệ dự báo khả năng giải phương trình — [Knuth et al. 2006](https://labweb.education.wisc.edu/knuth/taar/papers_rep_pub/JRME2006.pdf)

### Inferences
**Năm đến tám thay đổi (mức bằng chứng ghi trong ngoặc)**
1. **L7-0: lời nhẹ cho tuổi teen và gợi ý `why`** (mạnh về chương trình và quy tắc dự án; bằng chứng SDT/Yeager đã dẫn ở lớp 6). Đây là việc chung với L6-0: `startMath` truyền `gentle: g => g>=4 ? 'teen' : …`. Soạn một `why` cho mỗi nhánh g7, không chứa đáp án. Ví dụ:
   - `g7Rat` chia: "Chia cho một phân số là nhân với số nghịch đảo của nó."
   - `g7Real` làm tròn: "Nhìn chữ số ngay sau hàng cần làm tròn."
   - `g7Angle` so le trong: "Hai đường thẳng song song: cặp so le trong thì thế nào với nhau?"
   - `g7Prop` nghịch: "Một đại lượng tăng thì đại lượng kia tăng hay giảm? Cái gì giữ không đổi?"
   - `g7TriRel` cạnh và góc: "Góc lớn hơn thì đối diện với cạnh thế nào?"
   - `g7Expr` bậc: "Tìm số mũ lớn nhất của x."
   - `g7Solid` thể tích lăng trụ: "Diện tích đáy nhân với gì?"
   - `g7Prob`: "Đếm số kết quả thuận lợi, rồi chia cho tổng số kết quả."
2. **Gắn term/order theo KNTT** (mạnh: luyện xen kẽ d = 0,83 chỉ trộn trong các chủ đề đã mở).
   - HK1 = `g7Rat`, `g7Pow`, `g7Real`, `g7Angle`, `g7Tri` (tổng góc, bằng nhau, cân), `g7Stat`.
   - HK2 = `g7Ratio`, `g7Prop`, `g7Expr`, `g7Prob`, `g7TriRel`, `g7Solid`.
   - Bốn khối đổi kì (tam giác bằng nhau, tỉ lệ thức, hình khối, thống kê) cho mở ở cả hai kì. Như vậy con học CD hay CTST cũng không bị khoá.
3. **Bảng hình học kéo thả trên canvas** (vừa: phân tích gộp phần mềm hình học động; GeoGebra đã có trong SGK). Một màn dùng chung, canvas vẽ theo DPR, chạm kéo đỉnh, điểm chạm ≥ 48 px:
   - (a) kéo đỉnh tam giác, ba số đo góc cập nhật, tổng luôn 180°;
   - (b) kéo cát tuyến qua hai đường song song, cặp so le trong và đồng vị cùng sáng màu, luôn bằng nhau; rồi kéo một đường lệch đi để thấy dấu hiệu song song mất;
   - (c) tam giác cân: kéo đỉnh trên đường trung trực, hai góc đáy luôn bằng nhau;
   - (d) đồng quy: kéo đỉnh, ba trung tuyến (hoặc ba trung trực) luôn qua một điểm.
   Chỉ dùng `transform`/`opacity` cho hiệu ứng ngoài canvas. Không đứng hình: vẽ lại theo `requestAnimationFrame`. Giải phóng canvas cũ (quy tắc §3, §5).
4. **Thẻ chứng minh** (vừa: Healy & Hoyles, ví dụ giải sẵn bỏ dần bước). Đi theo ba nấc.
   - Nấc 1: tách **GT/KL** của một định lí ("Nếu hai góc đối đỉnh thì bằng nhau": chạm phần nào là giả thiết).
   - Nấc 2: chứng minh mẫu có đủ bước, con chọn **lí do** cho từng bước: "kề bù", "c.g.c", "tổng ba góc", "hai góc tương ứng".
   - Nấc 3: bỏ dần từng bước, con xếp thẻ bước theo thứ tự.
   Lí do viết bằng lời thường. Hình nằm ngay trên thẻ (dùng lại bảng ở mục 3, khoá kéo). Thêm loại câu "cặp tam giác này bằng nhau theo trường hợp nào?" có hình đánh dấu cạnh và góc bằng nhau, gồm cả hai trường hợp tam giác vuông. Không đúng/sai ồn ào: chọn lí do sai thì hiện `why`.
5. **Đủ phép tính đa thức** (mạnh về chương trình). Thêm vào `g7Expr`: trừ đa thức có dấu ngoặc (bẫy đổi dấu); (x + a)(x + b) theo mô hình diện tích hình chữ nhật; chia đa thức cho (x − a) chia hết, rồi có dư; sắp xếp và hệ số. Thêm một câu nhận ra "biểu thức số hay đại số".
6. **Biểu đồ thật** (vừa: YCCĐ "đọc và mô tả thành thạo"). Vẽ quạt tròn và đoạn thẳng bằng canvas. Câu hỏi: đọc phần trăm, xu hướng tăng hay giảm, chọn biểu đồ phù hợp, và **phát hiện dữ liệu vô lí** (tổng khác 100%, trục bị cắt). Bỏ dạng "liệt kê số rồi gọi là biểu đồ" (`math.js:1110-1111`).
7. **Xác suất lớp 7 trong 🐠 Bể cá** (yếu–vừa: thiên kiến đồng khả năng). `aqMode` cho 'prob' từ lớp 7, thay cho phần trăm lớp 6. Con vớt ngẫu nhiên nhiều lần, đếm, rồi so với tỉ số. Thêm câu "hai khả năng này có bằng nhau không?".
8. **Đổi trò Đóng vai cho đúng lớp** (mạnh: chương trình).
   - 🤖 lớp 7 bỏ 'plane', dùng sơ đồ khối như lớp 6. 'plane' chuyển lên lớp 8.
   - ⚖️ lớp 7 giữ `eq2` nhưng gọi là "chuyển vế: bỏ cùng một thứ ở hai đĩa". Lời và câu ký hiệu không dùng chữ "phương trình".
   - Chế độ 'neg' và 'sys' giữ cho lớp 8–9. Nên xem lại 'sys' vì hệ phương trình thuộc lớp 9, nhưng việc này ngoài phạm vi ghi chú này.
   - 🍕 lớp 7 có thể làm tỉ lệ thức ("3 bánh cho 4 bạn thì 9 bánh cho mấy bạn?") thay vì phần trăm lớp 5–6.

**Thứ tự HK1/HK2 đề xuất** (theo KNTT, mỗi chặng có cầu nối):
- **HK1:** cầu nối ôn phân số, số âm, luỹ thừa lớp 6 → số hữu tỉ (trục số, so sánh, bốn phép tính, luỹ thừa, dấu ngoặc, chuyển vế) → số thực (thập phân tuần hoàn, √, vô tỉ, |x|, làm tròn và ước lượng) → góc kề bù, đối đỉnh, phân giác → song song, Euclid → **định lí, GT/KL** → tổng ba góc → tam giác bằng nhau (c.c.c, c.g.c, g.c.g, tam giác vuông) → tam giác cân và trung trực → thống kê.
- **HK2:** tỉ lệ thức, dãy tỉ số → tỉ lệ thuận, nghịch → biểu thức đại số → đa thức (cộng, trừ, nhân, chia) → biến cố, xác suất → quan hệ cạnh–góc, vuông góc–xiên, bất đẳng thức tam giác → đường đồng quy → hình khối.
- Trộn câu chỉ lấy từ các chủ đề đã mở. `Review` 1/3/7 giữ nguyên. Phần "🔁 Ôn lớp 6" (1/6 số câu, `grade.js:48`) giữ nguyên.

**Trình bày chứng minh trên iPad:** có, nên dùng **canvas kéo thả**. Lí do:
- (1) GeoGebra đã là hoạt động trong SGK lớp 7;
- (2) học sinh tin ví dụ, nên kéo hình cho ra "rất nhiều ví dụ", rồi dùng thẻ lí do để chuyển sang "vì sao";
- (3) chạm kéo hợp với iPad hơn gõ chữ.
Giới hạn: không làm trình dựng hình tự do (nặng, khó kiểm test). Chỉ làm 6–8 cảnh soạn sẵn, mỗi cảnh có một bất biến (tổng góc, so le, góc đáy cân, đồng quy, bất đẳng thức tam giác). Test cần kiểm: bất biến đúng sau 100 lần kéo ngẫu nhiên, vừa màn iPad, điện thoại dọc và ngang (`fitR` 'tall'), DPR sắc nét.

**Đợt sửa nhỏ L7-0** (gộp vào V0/L6-0, mỗi mục một vài dòng):
1. `math.js:1952` truyền `gentle` (lớp ≥ 4 là `'teen'`). Soạn `why` cho 12 hàm g7 và 5 hàm thêm (`:1825-1829`). Đổi `grade.js:76` để lớp ≥ 4 không có chữ "bé".
2. `math.js:1829`: b, d ≥ 2 và chỉ dùng phân số tối giản (giống `g7Rat`, `:1036`). Hết 30,5% câu "x/1, 9/3".
3. `math.js:1051-1054`: dùng **hàm làm tròn chung bằng số nguyên** đã đề xuất ở L5/L6. Hết 5,6% câu sai khi chữ số quyết định là 5.
4. Đổi "-" thành "−" cho đáp án và lựa chọn lớp 7, như `math.js:1302` đã làm ở lớp 8 (3,2% câu).
5. `math.js:1145-1146`: đổi chỗ để chiều dài ≥ chiều rộng (44% câu đang gọi sai).
6. `math.js:1134-1137`: cân bằng đáp án cạnh lớn nhất (đang có 54% "AB"), ví dụ đảo ngẫu nhiên tên đỉnh.
7. `math.js:1045`: thêm câu "−2² và (−2)²" bằng một câu nhiễu khác a·e để (−2)² được sinh ra.
8. `robot.js:24`: lớp 7 không vào 'plane'. `aquarium.js:23`: 'prob' từ lớp 7. Lời ở bốn trò cho lớp ≥ 6: bỏ "bé", bỏ `sfx.bad` khi `Grown.on()`.
9. Test: mỗi câu lớp 7 có `why` và `why` không chứa `q.a`. Không phân số "/1" hay chưa tối giản. Làm tròn khớp với hàm số nguyên trên 10.000 mẫu. Không trộn "−" và "-".

### Gaps
- Cỡ tác dụng của canvas kéo thả **riêng cho bài chứng minh tam giác bằng nhau** chưa có nguồn. Đề xuất 3–4 dựa trên bằng chứng gián tiếp (thành tích chung, ví dụ giải sẵn ở lớp 6, mô tả quan niệm chứng minh ở tuổi 14–15).
- Chưa đo thời gian vẽ canvas trên iPad cũ. Cần đo khi làm.
- Vỏ "Phố chợ thị trấn" cho Toán cấp hai đã chốt ở lớp 6 (chủ dự án duyệt hình). Ghi chú này không đề xuất nơi mới. Bảng hình học và thẻ chứng minh có thể đặt là "bàn thiết kế" của một cửa hàng trong Phố chợ, nhưng việc đó cần chủ dự án quyết.
