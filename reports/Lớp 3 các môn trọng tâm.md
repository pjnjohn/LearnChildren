# Lớp 3 chuyển từ học thuộc sang tự làm

Lớp 3 vẫn theo chương trình 2018. Thông tư 101/2026 chỉ sửa kế hoạch giáo dục cấp tiểu học và môn Ngoại ngữ ([hethongphapluat – TT 101/2026](https://hethongphapluat.com/thong-tu-101-2026-tt-bgddt-75ec05f45dc8e966158049ce4fb76746.html)). Lớp 3 khác lớp 2 ở ba điểm. Thứ nhất, Toán lên số đến 100 000, có bảng nhân chia 2–9, **một phần mấy bằng hình**, diện tích, đồng hồ đến **từng phút**. Thứ hai, Tiếng Việt chuyển từ đọc trơn sang **đọc để hiểu**: bài đọc dài 200–250 chữ, phải tìm ý chính từng đoạn, suy luận đơn giản, thuộc 8 đoạn thơ hoặc văn, và lần đầu viết **đoạn nêu lí do thích hay không thích một nhân vật**. Thứ ba, có **hai môn mới là Tin học 3 và Công nghệ 3**, cộng thêm khung năng lực số (TT 02/2025) và khung thí điểm giáo dục AI (QĐ 3439). App Bé Học Vui đã có tên gần đủ chủ đề lớp 3, nhưng vẫn lặp các bệnh đã thấy ở lớp 1 và lớp 2. Bài trộn cả năm học. Có câu sai cấp: hỏi giây, so sánh khả năng cao thấp. Phép tính không giới hạn số lần nhớ. Toán gần như chỉ có chữ. Tiếng Việt không có bài đọc dài, không có thơ, không có viết đoạn. Vẫn còn âm báo sai và sao. Riêng Tin học và Công nghệ chỉ có **18 câu trắc nghiệm lẫn trong màn đố Khoa học**, không có thao tác nào. Bằng chứng mạnh nhất cho tuổi 8–9 là: dạy chiến lược đọc hiểu một cách tường minh (IES xếp "Strong"), viết theo SRSD, sơ đồ đoạn thẳng cho toán lời văn, diện tích bằng lát ô, bảng nhân theo họ chiến lược không bấm giờ, và tư duy máy tính kiểu không cắm máy (g ≈ 1,03). Tôi đề xuất tám đợt **L3-0 → L3-7**. L3-0 (sửa nhỏ) gộp vào V0 như L2-0. Bảy đợt còn lại làm sau L2-5. Tin học và Công nghệ có chỗ riêng là **"Xưởng của bé"** trong 🌾 Ruộng lúa. Trò AI "dạy rô-bốt phân loại" để làm cuối cùng, chạy hoàn toàn trong máy.

## Phần dành cho chủ dự án: chín điều cần biết

Phần này viết ngắn, không dùng thuật ngữ. Chi tiết, nguồn và dòng mã ở các phần sau.

**Một: chương trình lớp 3 có vài giới hạn mà app đang vượt.** Phép cộng, trừ, nhân chỉ **nhớ tối đa hai lần, và hai lần nhớ không được đứng liền nhau**. App đang ra phép tính có thể nhớ bốn lần liên tiếp. Đồng hồ phải đọc được **đến từng phút**, nhưng lớp 3 **chưa học giây**. App lại có câu "1 phút có bao nhiêu giây?", và trò đồng hồ chỉ có bước 5 phút. Phần xác suất chỉ yêu cầu bé **kể ra các khả năng có thể xảy ra khi thử một lần** (tung đồng xu thì ra sấp hoặc ngửa). App lại hỏi "khả năng nào cao hơn", vốn là nội dung lớp trên ([CT 2018 Toán lớp 3 – navi.edu.vn](https://navi.edu.vn/thu-vien/wp-content/uploads/2024/08/chuong-trinh-moi-gdpt-2018-mon-toan-lop-3.pdf)).

**Hai: "một phần mấy" bắt buộc phải có hình.** Văn bản ghi rõ bé nhận biết 1/2 đến 1/9 **"thông qua các hình ảnh trực quan"** và tìm 1/3 **"của một nhóm đồ vật"**. App chỉ có câu chữ "chia cái bánh thành 4 phần". Vẽ hình vuông, hình chữ nhật **trên lưới ô vuông**, dùng ê-ke và com-pa cũng là yêu cầu bắt buộc, và app chưa có.

**Ba: Tiếng Việt lớp 3 là năm "đọc để hiểu".** Tốc độ chỉ tăng nhẹ (70–80 tiếng/phút), nhưng bài đọc dài gấp mấy lần lớp 2 và câu hỏi chuyển sang "đoạn này nói gì", "vì sao em đoán thế", "câu chuyện dạy em điều gì". Bài đọc lớp 3 trong app chỉ dài 28–38 tiếng, mỗi bài một câu hỏi tìm chi tiết. Chương trình **không có "viết đơn"**. Chương trình có thông báo, tờ khai, thư, và đoạn nêu lí do thích một nhân vật.

**Bốn: Tin học 3 chưa có lập trình kéo khối.** Tin học 3 dạy máy tính, chuột, bàn phím, sắp xếp đồ cho dễ tìm, thư mục, giữ bí mật thông tin, và cuối năm là **làm việc theo các bước và "nếu… thì…"**. Lập trình kéo khối bắt đầu ở lớp 4. Trò Rô-bốt giao hàng của app có lệnh lặp nhưng **chưa có "nếu… thì…"**, và đến lớp 4 lại chuyển sang toạ độ, đúng lúc trường bắt đầu dạy lập trình. Mạch này bị đứt ở lớp 4.

**Năm: Công nghệ 3 là đồ dùng điện trong nhà và tự làm đồ.** Bé học đèn học, quạt, radio, ti vi, an toàn điện trong nhà, rồi làm ống bút, **biển báo giao thông** và đồ chơi. App chỉ có 8 câu hỏi.

**Sáu: tôi đề xuất "Xưởng của bé" trong Ruộng lúa, không thêm nơi mới.** Đây là một gian xưởng ở đầu làng của bạn Trâu, có hai bàn: 🖥️ **Bàn máy tính** (Tin học) và 🔧 **Bàn sửa chữa** (Công nghệ). Rô-bốt giao hàng chuyển vào đây làm "rô-bốt của xưởng". Rô-bốt cố tình làm sai để bé sửa, chứ bé không bao giờ "thua".

**Bảy: an toàn lớp 3 có hai bài cần làm sớm.** Bài đầu là **phòng cháy trong nhà**: nguyên nhân cháy, cúi thấp ra ngoài, không trốn trong tủ. App hiện chỉ hỏi số 114. Bài thứ hai là **thông tin riêng của con** (tên đầy đủ, địa chỉ, trường, số điện thoại, ảnh). Ở Việt Nam, chỉ 36% trẻ 12–17 tuổi từng được dạy cách an toàn trên mạng, và 58,6% trẻ bị hại trên mạng không kể với ai ([ECPAT, INTERPOL, UNICEF – Disrupting Harm Việt Nam](https://ecpat.org/wp-content/uploads/2022/08/DH_Viet-Nam_ENG_ONLINE.pdf)). Vì vậy lời dạy chính là "chuyện gì cũng kể với bố mẹ".

**Tám: vẫn không cần thêm tệp âm thanh nào.** Giọng máy đọc được bài dài, bài thơ, và lời nhân vật. Tiếng maracas, thanh phách, trống dân tộc thì tổng hợp ngay trong máy.

**Chín: tôi đã tự chốt các điểm còn mở**, gồm chỗ đặt Xưởng, việc mở hình học và chu vi ở cả hai kì, và trò AI (xem mục "Quyết định phiên nghiên cứu đã chốt"). Trước khi làm, anh/chị chỉ cần duyệt bằng mắt các bài thơ tự viết và mẫu chữ hoa viết tay.

## Văn bản chương trình sửa năm chỗ hay hiểu sai

### Toán: nhớ tối đa hai lượt, đồng hồ đến từng phút, phân số chỉ là "một phần mấy"

Yêu cầu cần đạt Toán lớp 3 trong chương trình 2018 có bốn mạch ([CT 2018 Toán lớp 3, tr. 10–15](https://navi.edu.vn/thu-vien/wp-content/uploads/2024/08/chuong-trinh-moi-gdpt-2018-mon-toan-lop-3.pdf)). **Số và phép tính** gồm: số đến 10 000 rồi 100 000; số tròn nghìn, tròn mười nghìn; chữ số La Mã đến 20; làm tròn đến chục, trăm, nghìn, mười nghìn; cộng trừ số có đến 5 chữ số và nhân với số có một chữ số, cả hai đều **"có nhớ không quá hai lượt và không liên tiếp"**; tính chất giao hoán, kết hợp của phép cộng và phép nhân; chia hết, chia có dư; biểu thức có đến hai dấu phép tính, có và không có ngoặc; bài toán hai bước gồm gấp lên, giảm đi, so sánh số lớn gấp mấy lần số bé. Phân số chỉ gồm **1/2 đến 1/9 "thông qua các hình ảnh trực quan"** và **"của một nhóm đồ vật"**. **Hình học** có trung điểm, góc vuông, tam giác, tứ giác, tâm – bán kính – đường kính, khối hộp – khối lập phương, **"vẽ hình vuông, hình chữ nhật bằng lưới ô vuông"**, dùng ê-ke kiểm tra góc vuông, dùng com-pa vẽ đường tròn. **Đo lường** có mm, g, ml, °C, diện tích và cm², chu vi tam giác, **tứ giác**, hình chữ nhật, hình vuông, tiền đến 100 000 đồng (tờ 200 000 và 500 000 chỉ nhận biết), tháng trong năm, đọc giờ **"chính xác đến 5 phút và từng phút"**. Thời gian chỉ gồm phút, giờ, ngày, tuần, tháng, năm, tức là **không có giây**. **Thống kê – xác suất** có thu thập, ghi chép số liệu, đọc bảng, và nhận biết **"các khả năng xảy ra… khi thực hiện (1 lần) thí nghiệm đơn giản"** (cùng nguồn).

| Hay nghĩ | Văn bản thật | Trong app |
|---|---|---|
| Cộng trừ nhân 5 chữ số tự do | Nhớ **≤ 2 lượt, không liên tiếp** | `g3AddSub`, `g3Mul` (`math.js:482-485`, `:492-493`) sinh số ngẫu nhiên, không kiểm số lượt nhớ |
| Đồng hồ bước 5 phút là đủ | **Từng phút** | `g3Time` và trò 🕐 lớp ≥ 3 chỉ có `FIVES` (`clockmoney.js:80-86`); kim bắt bước 5 phút (`clockmoney.js:155`) |
| Lớp 3 học giây | **Không có giây** | `math.js:616` hỏi "1 phút có bao nhiêu giây?"; header lớp 4 của app cũng ghi "giây – thế kỉ" (`math.js:650-654`) |
| So sánh khả năng cao, thấp | Chỉ **kể các khả năng** của 1 lần thử | `G3_CHANCE` (`math.js:634-642`): 5/8 câu hỏi "dễ dừng ở màu nào hơn"; không có câu "tung đồng xu 1 lần có những khả năng nào?" |
| Phân số trên tia số | Chỉ **một phần mấy**, qua hình và qua nhóm | `g3Frac` (`math.js:510-511`) toàn chữ |

Về thứ tự trong năm, ba bộ sách cùng một trục ([VietJack – Toán 3 KNTT](https://vietjack.com/toan-3-kn/ly-thuyet-toan-lop-3.jsp); [VietJack – Toán 3 Cánh Diều](https://vietjack.com/toan-3-cd/index.jsp)). **HK1** gồm bảng nhân chia 2–9, một phần mấy, nhân chia số có 2–3 chữ số, chia có dư, gấp lên – giảm đi, biểu thức, bài toán hai bước, và mm, g, ml, °C. **HK2** gồm số đến 10 000 và 100 000, La Mã, làm tròn, cộng trừ nhân chia trong 100 000, diện tích, đồng hồ, lịch, tiền, thống kê – xác suất. Hai chủ đề bị đặt lệch giữa các bộ. Hình học trực quan (trung điểm, hình tròn, khối) nằm ở HK1 theo KNTT nhưng ở HK2 theo Cánh Diều. Chu vi thì ngược lại: HK2 theo KNTT, HK1 theo Cánh Diều. KNTT có 16 chủ đề: HK1 90 tiết, HK2 85 tiết ([Hoatieu – PPCT lớp 3 KNTT](https://hoatieu.vn/phan-phoi-chuong-trinh-cac-mon-hoc-lop-3-sach-ket-noi-tri-thuc-215031)).

### Tiếng Việt: bài dài, ý chính đoạn, đoạn ý kiến; không có "viết đơn"

Chuẩn đọc lớp 3 là **70–80 tiếng/phút**, bước đầu đọc diễn cảm, đọc theo vai trong đoạn đối thoại có 2–3 nhân vật. Đọc hiểu văn học yêu cầu **ý chính từng đoạn**, **hiểu nội dung hàm ẩn bằng suy luận đơn giản**, trình tự sự việc, **vần và so sánh trong thơ**, và bài học rút ra. Mỗi năm bé đọc mở rộng ít nhất 35 văn bản văn học và 18 văn bản thông tin, và **thuộc lòng ít nhất 8 đoạn thơ hoặc văn, mỗi đoạn khoảng 60 chữ**. Văn bản thông tin gồm văn bản thuật một hiện tượng 2–3 bước, giới thiệu đồ vật, **thông báo ngắn, tờ khai đơn giản**, và thông tin qua hình ảnh, số liệu. Độ dài ngữ liệu: truyện **200–250 chữ**, bài miêu tả 180–200 chữ, thơ 80–100 chữ, văn bản thông tin 120–150 chữ. Chính tả nghe – viết hoặc nhớ – viết **65–70 chữ trong 15 phút**, viết đúng tên riêng Việt Nam và một số tên nước ngoài đã học. Phần viết có năm kiểu đoạn: thuật việc, tả đồ vật, nêu cảm xúc, **nêu lí do thích hoặc không thích một nhân vật**, giới thiệu bản thân. Ngoài ra có thông báo hoặc bản tin ngắn, điền tờ khai, viết thư tay hoặc thư điện tử. Quy trình viết thêm bước **"hình thành một vài ý lớn"**. Phần kiến thức gồm đồng nghĩa – trái nghĩa, câu kể – hỏi – khiến – cảm, dấu hai chấm, ngoặc kép, gạch ngang, **biện pháp so sánh: đặc điểm và tác dụng**, và sơ giản về đoạn văn ([Hoatieu – CT GDPT môn Ngữ văn](https://hoatieu.vn/chuong-trinh-giao-duc-pho-thong-tong-the-mon-ngu-van-161474)).

Văn bản **không có "viết đơn"**. Phần kiến thức cũng **không có mục "từ địa phương"**, chỉ yêu cầu viết đúng những từ dễ sai do phát âm địa phương (cùng nguồn). KNTT lớp 3 có 8 chủ điểm, mỗi tuần một bài ôn chữ hoa theo thứ tự A Ă Â → B C → D Đ… ([Loigiaihay – TV3 KNTT tập 1](https://loigiaihay.com/tieng-viet-3-tap-1-ket-noi-tri-thuc-e24962.html)). Cánh Diều có các chủ điểm Măng non, Đất nước, Cộng đồng, Ngôi nhà chung ([VJOL](https://vjol.info.vn/otn/article/download/77914/66380/)). App nên dùng 8 chủ điểm chung tự đặt tên: **Trải nghiệm mùa hè · Trường lớp và Đội · Gia đình · Cộng đồng** ở HK1, và **Thiên nhiên · Bài học cuộc sống · Đất nước · Trái Đất** ở HK2.

### Tin học 3 và Công nghệ 3: hai môn mới, mỗi môn 35 tiết

**Tin học 3** (KNTT) có 6 chủ đề, 16 bài: thông tin và quyết định; máy tính, **sử dụng bàn phím**; khám phá Internet; **sắp xếp để dễ tìm, sơ đồ hình cây, tệp và thư mục**; **bảo vệ thông tin khi dùng máy tính**; bài trình chiếu, **luyện tập sử dụng chuột**. Chủ đề cuối là **"Em thực hiện công việc như thế nào?"** và **"Công việc được thực hiện theo điều kiện"** ([Hoatieu – Kế hoạch dạy học Tin học 3 KNTT](https://hoatieu.vn/ke-hoach-day-hoc-tin-hoc-3-257129)). Tức là Tin học 3 dạy **thuật toán không cắm máy** (các bước, "nếu… thì…") và **chưa có lập trình kéo khối**. Chính app cũng ghi Tin học lớp 4 mới có "lập trình trực quan" (`science.js:1126`).

**Công nghệ 3** (KNTT) có 10 bài: tự nhiên và công nghệ; sử dụng đèn học, quạt điện, **máy thu thanh (4 tiết), máy thu hình (4 tiết)**; **an toàn với môi trường công nghệ trong gia đình** (4 tiết); dụng cụ và vật liệu thủ công; làm đồ dùng học tập; **làm biển báo giao thông**; **làm đồ chơi** ([Hoatieu – Kế hoạch dạy học Công nghệ 3](https://hoatieu.vn/ke-hoach-day-hoc-cong-nghe-3-257844)).

Từ năm học 2025–2026 có thêm hai khung áp lên mọi môn. **Khung năng lực số** (TT 02/2025, hiệu lực 11/3/2025) có 6 miền, trong đó có miền "an toàn" và miền "ứng dụng AI" ([thuvienphapluat – TT 02/2025](https://thuvienphapluat.vn/van-ban/Giao-duc/Circular-02-2025-TT-BGDDT-Digital-Competence-Framework-646278.aspx)). Hướng dẫn thực hiện cho học sinh là Công văn 3456/BGDĐT-GDPT ([thuvienphapluat – CV 3456](https://thuvienphapluat.vn/cong-van/Giao-duc/Cong-van-3456-BGDDT-GDPT-2025-huong-dan-thuc-hien-khung-nang-luc-so-cho-hoc-sinh-pho-thong-668223.aspx)). **QĐ 3439/QĐ-BGDĐT** (15/12/2025) ban hành khung nội dung **thí điểm** giáo dục AI từ tiểu học, gồm bốn mạch: con người làm trung tâm, đạo đức AI, kĩ thuật và ứng dụng AI (có "dữ liệu trong AI"), thiết kế hệ thống AI ([luatvietnam – QĐ 3439](https://luatvietnam.vn/giao-duc/quyet-dinh-3439-qd-bgddt-2025-ban-hanh-khung-noi-dung-thi-diem-giao-duc-tri-tue-nhan-tao-421474-d1.html); [Hoatieu – khung AI tiểu học](https://hoatieu.vn/bieu-mau/khung-noi-dung-giao-duc-nhan-tao-ai-cap-tieu-hoc-246310)). Ở tiểu học, trọng tâm là trải nghiệm AI đơn giản, trực quan, bảo vệ dữ liệu cá nhân và tôn trọng bản quyền ([pbgdpl Cần Thơ](https://pbgdpl.cantho.gov.vn/bo-giao-duc-va-dao-tao-ban-hanh-khung-noi-dung-thi-diem-giao-duc-tri-tue-nhan-tao-cho-hoc-sinh-pho-thong)). Giáo án Công nghệ 3 năm nay đã gắn mã khung AI, ví dụ ý tưởng "đèn học thông minh dùng cảm biến ánh sáng" ([Hoatieu – KHDH Công nghệ 3](https://hoatieu.vn/ke-hoach-day-hoc-cong-nghe-3-257844)). Với một app offline cho bé 8–9 tuổi, phần hợp nhất là thông điệp **"máy học từ ví dụ, người kiểm lại"** ở mức đồ chơi, cộng các quy tắc riêng tư. Không cần chatbot.

### Các môn khác: hệ cơ quan, hoả hoạn, phương hướng, giữ lời hứa

**TNXH 3** (KNTT, 30 bài, 70 tiết) có các bài mới: họ hàng và ngày kỉ niệm gia đình, **phòng tránh hoả hoạn khi ở nhà**, sản xuất nông nghiệp, **thủ công và công nghiệp**, di tích, chức năng bộ phận cây và con vật, ba cơ quan **tiêu hoá, tuần hoàn, thần kinh**, chất có hại, **xác định các phương**, đới khí hậu, bề mặt Trái Đất, Mặt Trời – Trái Đất – Mặt Trăng ([Hoatieu – KHDH TNXH 3 KNTT](https://hoatieu.vn/tai-lieu/ke-hoach-day-hoc-mon-tu-nhien-xa-hoi-lop-3-ket-noi-tri-thuc-voi-cuoc-song-214888)). **Đạo đức 3** có 8 chủ đề: Tổ quốc, hàng xóm, ham học hỏi, **giữ lời hứa**, hoàn thành nhiệm vụ, khám phá bản thân, **xử lí bất hoà với bạn**, an toàn giao thông ([Loigiaihay – Đạo đức 3 KNTT](https://loigiaihay.com/sgk-dao-duc-3-ket-noi-tri-thuc-c2214.html)). **HĐTN 3** (105 tiết) thêm **thời gian biểu và sổ nhắc việc**, **người tiêu dùng thông minh, mua sắm tiết kiệm**, **tiết kiệm điện, nước**, ăn uống an toàn ([Hoatieu – KHDH HĐTN 3](https://hoatieu.vn/ke-hoach-day-hoc-mon-hoat-dong-trai-nghiem-lop-3-ket-noi-tri-thuc-voi-cuoc-song-214885)). **Âm nhạc 3** có hát Quốc ca, thường thức **dàn trống dân tộc**, nhạc cụ **maracas** ([Loigiaihay – Âm nhạc 3 KNTT](https://loigiaihay.com/sgk-am-nhac-3-ket-noi-tri-thuc-c935.html)). Với Mĩ thuật 3 và GDTC 3, trang tổng hợp tìm được liệt kê tên bài **trùng từng chữ với lớp 2**, nhiều khả năng là chép nhầm, nên báo cáo này không dựa vào trang đó ([Hoatieu – KHDH lớp 3 các môn](https://hoatieu.vn/tai-lieu/ke-hoach-day-hoc-mon-lop-3-ket-noi-tri-thuc-voi-cuoc-song-tat-ca-cac-mon-214902)).

Ba cụm nội dung lặp qua nhiều môn: **thiết bị điện an toàn** (Công nghệ Bài 2–6, HĐTN tiết kiệm điện), **biển báo giao thông** (Công nghệ Bài 9, Đạo đức CĐ8), và **thông tin cá nhân** (Tin học Bài 10, HĐTN CĐ1). Mỗi cụm chỉ cần làm một hoạt động dùng chung.

## Bé 8–9 tuổi học tốt nhất khi được dạy cách nghĩ, rồi tự làm

### Đọc hiểu: dạy chiến lược tường minh có bằng chứng mạnh nhất

Hướng dẫn K–3 của IES về đọc hiểu có năm khuyến nghị. Chỉ khuyến nghị 1, **dạy chiến lược đọc hiểu**, đạt mức **"Strong Evidence"**, dựa trên 10 nghiên cứu. Thảo luận về văn bản và chọn văn bản có chủ đích chỉ ở mức **minimal** ([IES – Improving Reading Comprehension in K–3, tr. 9–13](https://www.shanahanonliteracy.com/upload/publications/44/pdf/readingcomp_pg_092810.pdf)). Sáu chiến lược chính là: kích hoạt hiểu biết và dự đoán, đặt câu hỏi, hình dung, theo dõi việc hiểu, **suy luận từ từ khoá**, **tóm tắt hoặc kể lại**. Cách dạy là **người lớn làm mẫu → làm cùng → bé tự làm** (cùng nguồn). EEF ước tính dạy chiến lược đọc hiểu đem lại trung bình **+7 tháng** tiến bộ với chi phí thấp ([EEF – Reading comprehension strategies](https://educationendowmentfoundation.org.uk/education-evidence/teaching-learning-toolkit/reading-comprehension-strategies)). Đọc đối ứng (reciprocal reading) thì khác: bản nhóm nhỏ có mục tiêu tăng **+2 tháng**, còn bản dạy cả lớp **không có tác động** ([EEF – Reciprocal Reading trial](https://educationendowmentfoundation.org.uk/projects-and-evaluation/projects/reciprocal-reading/)). Từ đó, cái app cần nhất ở lớp 3 không phải thêm câu hỏi, mà là **Sáo nói to suy nghĩ của mình rồi trao dần việc cho bé**. Dạng "bé và Sáo luân phiên vai" là suy luận từ bằng chứng trên lớp học, chưa có nghiên cứu cho app.

### Viết: SRSD hiệu quả lớn, và chuyển được sang đoạn ý kiến

SRSD (viết theo chiến lược có tự điều chỉnh) có hiệu quả **0,89–1,65** ở lớp 2–3 ([Reading Rockets – SRSD lớp 2](https://www.readingrockets.org/resources/resource-library/effects-self-regulated-strategy-development-writing-performance-second-0)). Trong thử nghiệm "SRSD Plus" lớp 1–2, kĩ năng viết thể loại ý kiến, dù không được dạy trực tiếp, vẫn tăng với ES **0,22–0,34** ([Kim 2024 – ACU research bank](https://acuresearchbank.acu.edu.au/download/062d86e52979413a2162880e19aaf86024109be59dfb8a2f990fd686adc1b2f6/661506/OA_Kim_2024_The_science_of_teaching_reading_is.pdf)). Bản thinkSRSD 2025 dùng POW cho g tổng **0,34** ([Springer 2025](https://link.springer.com/article/10.1007/s44217-025-00994-6)). Vì vậy khung "Ý em → Lí do 1 → Lí do 2 → Ví dụ trong truyện → Câu kết" là cách hợp lí để dạy đoạn nêu lí do thích nhân vật. Bằng chứng riêng cho thể loại ý kiến ở lớp 3 chỉ ở mức vừa và gián tiếp. Với thơ và đọc diễn cảm, nghiên cứu nhỏ và kết quả lẫn lộn ([ASCD – Tapping the power of poetry](https://ascd.org/el/articles/tapping-the-power-of-poetry)). Thơ vẫn phải làm vì chương trình đòi thuộc 8 đoạn, nhưng không chấm ngữ điệu.

### Toán: mảng, băng giấy, lát ô, sơ đồ; không đồng hồ đếm ngược

**Bảng nhân** nên học theo ba pha của Baroody: đếm → suy từ phép đã thuộc → nhớ tự động. Thứ tự là phép nền 2, 5, 10, rồi bình phương, rồi suy ra bằng cách gấp đôi hoặc thêm, bớt một nhóm ([NCTM 2014 – Multiplication Fact Strategy](https://nctm.confex.com/nctm/2014AM/webprogram/Handout/Session21861/NCTM_Mult%20Fact%20Strategy%20Handout_617.pdf)). Học "theo họ" như vậy có nghĩa là ×2 → ×4 → ×8, ×5 → ×10, ×9 = ×10 bớt một nhóm, ×6 = ×5 thêm một nhóm. Lo âu toán làm giảm trí nhớ làm việc ngay từ lớp 1, và hại nhất ở bé giỏi ([UChicago News](https://news.uchicago.edu/story/math-anxiety-causes-trouble-students-early-first-grade)). Nhưng nói "bài tính giờ gây ra lo âu" là quá lời, vì dữ liệu chỉ là tương quan ([EdWeek 2012](https://www.edweek.org/teaching-learning/opinion-timed-tests-and-the-development-of-math-anxiety/2012/07)). Kết luận thực dụng là: **không hiện đồng hồ**, chỉ đo tốc độ ngầm để xếp lịch ôn. Luyện xen kẽ giúp nhớ phép tính một chữ số ở lớp 3–4 ([NSF PAR 10518320](https://par.nsf.gov/servlets/purl/10518320)).

**Phân số.** Hiểu độ lớn của phân số lúc khoảng 10 tuổi dự báo thành tích toán ở trung học, kể cả sau khi kiểm soát IQ và thu nhập gia đình ([Siegler và cs. 2012 – PMC3444669](https://pmc.ncbi.nlm.nih.gov/articles/PMC3444669)). Đây là tương quan, và có ý kiến cho rằng chưa kết luận được nhân quả ([PMC4852708](https://pmc.ncbi.nlm.nih.gov/articles/PMC4852708)). Thử nghiệm ngẫu nhiên của Fuchs ở lớp 4 dạy phân số theo độ lớn và tia số đạt ES khoảng **0,38–0,39** ([WWC Study 89179](https://ies.ed.gov/ncee/WWC/Study/89179)), có nghiên cứu cùng nhóm đạt **0,65** ([Stanford NSSA](https://nssa.stanford.edu/studies/does-working-memory-moderate-effects-fraction-intervention-aptitude-treatment-interaction)). Hướng dẫn WWC khuyên bắt đầu từ **chia đều**, rồi coi phân số là số, so độ lớn bằng nhiều tia số chồng nhau ([WWC Practice Guide 15](https://ies.ed.gov/ncee/WWC/PracticeGuide/15); [IES blog](https://ies.ed.gov/learn/blog/building-fraction-sense-middle-school)). Ở lớp 3, việc đó có nghĩa là bé tự **cắt bánh thành phần bằng nhau**, **chia rổ trứng thành nhóm đều**, loại hình chia **không đều**, và chồng các **băng giấy** để thấy 1/3 to hơn 1/6. Tia số phân số để sang lớp 4.

**Diện tích.** Trẻ lớp 1–4 lên dần qua 5 mức hiểu về cấu trúc mảng ô vuông. Ô lát làm hiện cấu trúc, còn vẽ mảng thì đòi hỏi bé đã hiểu cấu trúc ([Outhred & Mitchelmore 2000 – JRME](https://nctm.org/Publications/Journal-for-Research-in-Mathematics-Education/2000/Vol31/Issue2/Young-Children_s-Intuitive-Understanding-of-Rectangular-Area-Measurement); [PME28](https://emis.univie.ac.at/proceedings/PME28/RR/RR018_Outhred.pdf)). Trong một nghiên cứu so ba can thiệp ở lớp 2–5, **vẽ đủ các hàng, cột ô vuông bằng nhau** giúp nhiều nhất ([JRME 2018](https://nctm.org/Publications/Journal-for-Research-in-Mathematics-Education/2018/Vol49/Issue5/Effects-of-Three-Interventions-on-Children_s-Spatial-Structuring-and-Coordination-of-Area-Units)). Trình tự trong app nên là: kéo ô lát → tô lưới → mảng chỉ còn vạch → công thức. Nhầm chu vi với diện tích rất phổ biến, ví dụ tin rằng diện tích luôn lớn hơn chu vi, trong khi hình 3×3 có chu vi 12 và diện tích 9 ([NRICH](https://nrich.maths.org/node/56113)). Bằng chứng cho cách sửa (dựng hình cùng diện tích khác chu vi, luôn ghi cm và cm²) chủ yếu từ lớp học, chưa có thử nghiệm lớn.

**Chia có dư.** Lỗi chính là chia đúng nhưng hiểu sai số dư trong tình huống. Học sinh nhỏ dùng hình vẽ, chia nhóm lại diễn giải đúng hơn học sinh lớn dùng thuật toán ([Springer – Silver và cs.](https://link.springer.com/chapter/10.1007/978-3-032-16065-2_17)). Bài "cần ít nhất bao nhiêu bàn" mà app đã có là bài tốt hiếm thấy. **Bài toán hai bước** dùng sơ đồ đoạn thẳng như đã chốt ở lớp 2: dạy theo lược đồ được WWC xếp đạt chuẩn ([WWC Study 94764](https://ies.ed.gov/ncee/WWC/Study/94764)), và tổng hợp 52 nghiên cứu cho **g ≈ 0,81** ([Penn State – meta-analysis](https://pure.psu.edu/en/publications/a-meta-analysis-of-mathematics-word-problem-solving-interventions/)). Lớp 3 chỉ thêm thanh "gấp m lần" (m đoạn bằng nhau) và "1/d" (một trong d đoạn).

### Tin học, không gian, cơ thể, phòng cháy, an toàn mạng

**Tư duy máy tính không cắm máy** có hiệu quả tổng **g ≈ 1,03** trên kĩ năng tư duy máy tính, theo tổng hợp 13 nghiên cứu ([Chen, Yang & Metwally 2023 – IJ STEM Education](https://link.springer.com/10.1186/s40594-023-00434-7)). Hiệu quả mạnh hơn ở tiểu học so với trung học ([Education and Information Technologies 2022](https://link.springer.com/doi/10.1007/s10639-022-10915-x)). Nhưng **đừng hứa "học lập trình thì giỏi toán"**. Tổng hợp 105 nghiên cứu cho thấy học lập trình chuyển giao ở mức vừa, khoảng 0,41 SD, mạnh nhất ở sáng tạo, toán và siêu nhận thức, và nhỏ hơn hẳn khi nhóm đối chứng cũng có hoạt động khác ([Scherer và cs. 2019 – NIFU](https://nifu.brage.unit.no/nifu-xmlui/handle/11250/2639856); [Frontiers 2021](https://www.frontiersin.org/articles/10.3389/fpsyg.2021.559424)).

**Kĩ năng không gian** luyện được và bền, với **g = 0,47** qua 217 nghiên cứu, có chuyển giao ([Uttal và cs. 2013 – PubMed](https://pubmed.ncbi.nlm.nih.gov/22663761/)). Điều này đỡ cho cả bài phương hướng của TNXH lẫn bài vẽ trên lưới ô của Toán. **Cơ thể:** học sinh lớp 3–5 hay tin "máu sinh ra ở tim", "tim lọc máu" ([SciMAP – U. Arkansas](https://wordpressua.uark.edu/scimap/?p=722)). Khi trẻ tiểu học vẽ bên trong cơ thể, tuần hoàn thuộc nhóm ít được vẽ nhất, và không trẻ nào vẽ tim ([Teacher Plus](https://teacherplus.org/?p=33867)). Vì vậy bài phải đi theo **đường đi của thức ăn và vòng đi của máu**, và hỏi thẳng vào quan niệm sai. **Phòng cháy:** chương trình phòng ngừa ở trẻ tăng hiểu biết và kĩ năng, tốt nhất khi có tương tác và nhắc lại đều đặn. Tổng quan này cảnh báo **học bằng công cụ số mà không có phản hồi sửa sai thường để lại hiểu lầm** ([Springer 2024 – Adolescent Research Review](https://link.springer.com/article/10.1007/s40894-024-00250-2)). Bằng chứng về thay đổi hành vi thì yếu ([Cochrane 2016 – PubMed](https://pubmed.ncbi.nlm.nih.gov/28026877/)), nên bài cần có phần cả nhà cùng làm. **An toàn mạng:** như đã nêu, ở Việt Nam chỉ 36% trẻ từng được dạy và 58,6% vụ không ai được kể ([Disrupting Harm Việt Nam](https://ecpat.org/wp-content/uploads/2022/08/DH_Viet-Nam_ENG_ONLINE.pdf)). Chưa có nghiên cứu đo hiệu quả của bài kiểu này trên app; đề xuất dựa trên gánh nặng thực tế.

## App đã có tên chủ đề lớp 3, nhưng thiếu hình, thiếu bài dài, thiếu thao tác

Số dòng dưới đây đã kiểm lại ngày 18/12/2026 trên nhánh `feat/them-noi-dung`. Phiên khác đang sửa cùng cây, nên dòng có thể lệch vài số; ví dụ `vSent(SENT1)` của lớp 3 nay ở `viet.js:1294` (ghi chú cũ ghi 1295).

### Toán lớp 3

`MATH[3]` có 32 bộ sinh câu (`math.js:1812-1813`) và 3 bài kiểu mới (`math.js:1922-1928`). Phần chữ nhìn chung chuẩn: đọc số "linh", "không trăm" đúng (`math.js:434-439`), La Mã có nhiễu IIII (`math.js:475-480`), biểu thức có nhiễu "làm sai thứ tự" (`math.js:513-517`), bảng số liệu là bảng HTML thật (`math.js:628-633`), chia có dư có bài "cần ít nhất bao nhiêu bàn" (`math.js:496-502`). Không có trường `term` hay `order`.

| Chỗ | Vấn đề | Loại |
|---|---|---|
| `math.js:1812-1813` | Trộn cả năm; khoảng một nửa số bộ là nội dung HK2. `g3Mul`, `g3Div` ra số 4–5 chữ số khoảng 40% số lần ngay từ đầu | Thiếu chia kì |
| `math.js:482-485`, `:492-493` | Không kiểm "nhớ ≤ 2 lượt, không liên tiếp". Nhiễu `c+10`, `c−100`, `c+1000` không mô phỏng lỗi quên nhớ, trừ ngược cột, quên cộng số nhớ khi nhân | **Vượt phạm vi**, nhiễu yếu |
| `math.js:616` | "1 phút có bao nhiêu giây?" | **Sai cấp** (lớp 4) |
| `math.js:634-642` | `G3_CHANCE`: 5/8 câu so sánh khả năng; không có câu "có những khả năng nào?" | **Sai cấp** và thiếu |
| `math.js:1927` | `tOrder(100–999)` ở lớp 3 là phạm vi lớp 2 | **Sai cấp** |
| `numline.js:23`, `:43` | 🌉 lớp 3 = dây 0–1000 (L2-5 đã lấy dây này cho lớp 2) | Sai cấp |
| `math.js:510-511` | Một phần mấy bằng chữ; không có hình chia không đều để loại | **Trái yêu cầu "hình ảnh trực quan"** |
| `math.js:534-563` | Hình học 26 câu, toàn chữ; không chọn tam giác, tứ giác; không ê-ke, com-pa, lưới ô. 🔷 Màu & hình dừng ở lớp 2 (`shapes.js:75`) | Thiếu hình |
| `math.js:571-580` | Diện tích "hình gồm n ô vuông" bằng chữ; với 6×3 thì chu vi = diện tích = 18 nên `uniq` gộp còn 3 đáp án | Thiếu lưới ô, lỗi nhỏ |
| `math.js:565-570` | Chu vi không có tứ giác 4 cạnh khác nhau | Thiếu |
| `clockmoney.js:80-86`, `:155` | Lớp 3 chỉ có bước 5 phút | **Thiếu từng phút** |
| `math.js:496-502` | `r=randInt(1,b-2)` nên không bao giờ ra số dư lớn nhất b−1 | Lỗi nhỏ |
| `math.js:518-521` | Tìm thành phần chỉ có nhân, chia | Thiếu |
| `race.js:28-29` | 🏎️ lớp 3 là đường 30 ô cộng hai xúc xắc, không có nội dung lớp 3 | Yếu |
| — | Không có: số tròn nghìn, tính chất giao hoán – kết hợp, đọc vạch thước mm, cân g, ca ml, nhiệt kế, ghi chép số liệu, thí nghiệm đồng xu – hộp bóng | Thiếu |

Phần nên giữ: 🏡 Ngôi làng lớp 3 dùng khối 10 000 / 1000 / 100 / 10 / 1, giá tới 49 999 (`village.js:25`, `:28-34`); 🐠 Bể cá lớp 3 có chế độ chia đàn có dư (`aquarium.js:23`, `:30`); quầy tiền 🕐 lớp 3 có tờ tới 500 000 (`clockmoney.js:55`).

### Tiếng Việt lớp 3

Lớp 3 có 19 ô câu đố (`viet.js:1198`) và 5 bài kéo thả, phủ khá đủ **phần kiến thức**: so sánh, bốn kiểu câu, ba loại dấu, đồng nghĩa – trái nghĩa, chính tả vần và hỏi/ngã. Nhưng phần lõi "làm" của lớp 3 gần như trống.

| Chỗ | Vấn đề |
|---|---|
| `viet.js:461-474` | `DOC3` có 12 đoạn dài **28–38 tiếng**, mỗi đoạn 1 câu hỏi; khoảng 9/12 câu là tìm chi tiết có sẵn. Chuẩn là truyện 200–250 chữ, có ý chính đoạn và suy luận |
| `studio-cards.js:29`, `:34` | `band()` xếp lớp 3–5 vào `'mid'`, chỉ 4 câu khoảng 8–9 tiếng |
| — | Không có bài thơ, thuộc lòng, văn bản thông tin (thông báo, tờ khai, số liệu), viết đoạn, nghe – viết |
| `viet.js:428-430` | **`syn3` có thể ra hai đáp án đúng.** Nhiễu lấy từ `ANTONYM.flat()` và chỉ loại các từ trong `SYN3`. `ANTONYM` có 'dũng cảm' (`viet.js:55`), mà `SYNONYM` ghép 'dũng cảm' với 'gan dạ' (`viet.js:57`). Câu "từ nào giống *gan dạ*?" có thể có cả "can đảm" lẫn "dũng cảm" |
| `viet.js:419`, `:421` | Nhiễu `VAN3` vô nghĩa, không bé nào viết sai như vậy: "cái koèn", "ngọn noến", "nhươu kẹo", "buổi chươu" |
| `viet.js:1294` | Lớp 3 còn `vSent(SENT1)`, tức xếp câu lớp 1 |
| `viet.js:434` | "Hạt mưa rơi" bị coi là vật được so sánh, trong khi cái được so sánh là *tiếng* mưa. Thiếu bài về **tác dụng** của so sánh |
| `viet.js:449` | "Lời nói nhân vật thường đặt sau dấu gì?" đáp án "dấu hai chấm" đúng nhưng chưa đủ |
| `viet.js:163-165` | `localQ` chỉ hỏi chiều Nam → Bắc, ngầm coi phương ngữ Bắc là chuẩn; chương trình không có mục này |
| `viet.js:204` | `COMPARE_S` có câu thơ trích từ tác giả thật; lệch quy tắc nội dung tự viết |
| `viet.js:173-176` | Viết hoa tên riêng chỉ có tên Việt, thiếu tên nước ngoài |
| `strokes.js:1-8` | Chỉ có chữ in hoa; trường ôn chữ hoa viết tay mỗi tuần |
| `rhyme.js:3-6` | Tàu vần chỉ có `VAN1`, kèm "sao và rương" |

Phần nên giữ: `storyask.js:10-31` (gấu hỏi giữa truyện, đã có loại "đoán") là nền tốt cho bước dự đoán; `cmp3` 12 câu so sánh; `punct3` 14 câu dấu câu.

### Tin học, Công nghệ và các môn khác

**Tin học và Công nghệ** chỉ có hai bank, 10 câu Tin học (`science.js:1102-1112`) và 8 câu Công nghệ (`science.js:1113-1121`), đẩy vào `SCI[3]` (`science.js:1123`). Bé chỉ gặp chúng như vài câu ngẫu nhiên trong màn đố Khoa học. Nội dung đúng cấp nhưng chỉ là **hỏi về thao tác**: bé đọc "nháy đúp là gì" mà không được nháy đúp. Không có tập chuột, bàn phím, cây thư mục, "nếu… thì…", biển báo hay làm đồ chơi. Công nghệ thiếu bộ phận của đèn, quạt, radio, ti vi (mỗi thiết bị SGK dạy 2–4 tiết), và an toàn trong nhà chỉ có một câu dây điện hở.

**Rô-bốt giao hàng** là phần lập trình duy nhất. `rbMode` (`robot.js:24`) cho lớp 2–3 chế độ `loop` (lặp ×2, ×3), nhưng **không có khối điều kiện**, và lớp 4–5 chuyển sang `coord` (ô C4) đúng lúc Tin học 4 bắt đầu lập trình trực quan. `logic.js` và `pipes.js` là trò suy luận tốt nhưng có **sao 1–3 theo số bước** (`logic.js:4`, `pipes.js:7`), trái quyết định ẩn sao toàn app. `sort.js:2-8` (kéo vào nhóm) dùng lại được cho bài thư mục. `map.js` là bản đồ điều hướng app, không phải bài phương hướng. An toàn mạng cho lớp 3 chỉ có một câu "người lạ trên mạng hỏi địa chỉ" (`science.js:1110`).

**TNXH 3** phủ gần đủ 30 bài, nhưng trùng nhiều. Phương hướng trùng ngay trong bank: Mặt Trời lặn (`science.js:385` và `:389`), mấy phương (`:386` và `:391`). Cá trùng ở `:370` và `:1060`, rắn ở `:371` và `:1062`. "Phần lớn bề mặt Trái Đất là nước" xuất hiện 3 lần (`:98`, `:399`, `:1100`), "Việt Nam ở châu Á" 2 lần (`:398`, `:1096`). Phòng cháy (`science.js:401-410`) có 4/8 câu hỏi số điện thoại, hai cặp trùng, và **không có nguyên nhân cháy trong nhà**, không có "không trốn trong tủ". Cơ quan (`science.js:84-93`, `:376-382`) chỉ hỏi tên, có cả phổi và thận của lớp 2, thận trùng (`:87`, `:92`), không có đường đi thức ăn hay vòng tuần hoàn. Thiếu thủ công – làng nghề và ngày kỉ niệm gia đình. `SCI[4]` còn lấy lại bank "Cơ quan" của lớp 3 (`science.js:141`).

**Đạo đức 3** có 20 câu Nên/không nên (`lifeskills.js:274-293`) khớp đủ 8 chủ đề, nhưng chỉ dạng hai lựa chọn. **HĐTN 3** thiếu thời gian biểu, tiêu dùng thông minh, tiết kiệm điện nước. **Âm nhạc:** `band` lớp 3 sang chế độ `fill` với nốt đen, móc đơn, nốt trắng (`band.js:26`, `:55`), nhưng `music.js:2-8` không có maracas, thanh phách, trống dân tộc. `paint.js` không chia lớp. GDTC chỉ có Studio nhảy.

### Các lỗi chạy ngang nhiều môn

| Lỗi | Chỗ | Đã có trong kế hoạch nào? |
|---|---|---|
| Âm báo sai và gấu buồn ở Toán, Tiếng Việt lớp 3 | `startMath` (`math.js:1952-1957`) và `startViet` (`viet.js:1308-1311`) không truyền `gentle` → `core.js:882` | TG0 (mầm non – lớp 3). Cần test có lớp 3 |
| Âm báo sai ở 🕐 | `clockmoney.js:217`, `:338`, `:366` | L2-0 (mọi lớp) |
| **Âm báo sai ở trò Đóng vai lớp 3** | `aquarium.js:111`, `race.js:84` | **Chưa có** |
| Sao | `logic.js:4`, `pipes.js:7`; ⭐☆ cuối truyện `stories.js:170` | `stories.js:170` có trong V0; **`logic.js`, `pipes.js` chưa có** |
| Không chia học kì | `MATH[3]`, `VIET[3]`, `SCI[3]` | Chỉ có cho lớp 1–2 |
| Câu nhiễu cho hai đáp án đúng | `viet.js:428-430` | **Chưa có** |
| Bài lớp dưới ở lớp 3 | `viet.js:1294`, `math.js:1927`, `numline.js:43` | **Chưa có** |
| Khoa học trùng câu | `science.js` (xem trên) | Chỉ có cho lớp 2 (L2-4) |
| Tin học, Công nghệ chỉ có câu đố | `science.js:1102-1121` | **Chưa có** |

## Tám đợt làm, đi sau lớp 2 và dùng lại bộ máy lớp 1–2

Nguyên tắc vẫn là **đi theo lớp**. L3-0 chỉ gồm việc sửa sai, nên gộp vào V0 như L2-0. L3-1 → L3-7 làm **sau khi xong L2-5**, vì cần bàn khối, sơ đồ đoạn thẳng, mảng chấm, máy đọc lại và Xưởng viết đã chạy ổn ở lớp 2. Lớp 3 chủ yếu **thêm dữ liệu và ba dạng bài mới**: lưới ô, cắt phần bằng nhau, thẻ bước. Cộng thêm một khu mới bên trong thế giới sẵn có là Xưởng của bé.

| Đợt | Đi sau | Nội dung chính | Thế giới | Cỡ |
|---|---|---|---|---|
| **L3-0** | Gộp vào V0/TG0 | Sửa phạt, sao, sai cấp, câu nhiễu hỏng của lớp 3 | — | Nhỏ |
| **L3-1** | L2-5 | An toàn lớp 3: Khói ơi mình ra ngoài · Thông tin của con là bí mật | 🌾 Ruộng lúa, 🏠 Nhà bà | Vừa |
| **L3-2** | L3-1 | Toán lớp 3 HK1 | 🏪 Chợ quê, 🐠, Ngôi làng | Lớn |
| **L3-3** | L3-2 | Tiếng Việt lớp 3 HK1 | 🌳 Gốc đa | Lớn |
| **L3-4** | L3-3 | **Xưởng của bé**: Tin học 3, Công nghệ 3 | 🌾 Ruộng lúa | Lớn |
| **L3-5** | L3-4 | TNXH, Đạo đức, HĐTN, nghệ thuật lớp 3 | 🌾, 🏠, 🏮 | Vừa |
| **L3-6** | L3-5 | Toán và Tiếng Việt lớp 3 HK2 | 🏪, 🌳 | Lớn |
| **L3-7** | Cuối cùng, tuỳ chọn | Trò AI "dạy rô-bốt phân loại", chạy trong máy | 🌾 Xưởng của bé | Vừa |

### L3-0: sửa nhỏ, gộp vào bản V0

1. **Bỏ phạt:** thêm lớp 3 vào test của TG0 cho `startMath`, `startViet`. Bỏ `sfx.bad()` ở `aquarium.js:111` và `race.js:84` cho mọi lớp, giữ gợi ý của bạn đồng hành (🕐 đã có trong L2-0).
2. **Bỏ sao:** `logic.js:4`, `pipes.js:7` không hiện 1–3 sao theo số bước, theo phương án B (ẩn sao toàn app). ⭐☆ cuối truyện (`stories.js:170`) đã có trong V0.
3. **Toán sai cấp:** dời câu giây (`math.js:616`) lên lớp 4. Thay 5 câu so sánh khả năng trong `G3_CHANCE` (`math.js:634-642`) bằng câu "tung đồng xu 1 lần, có những khả năng nào?", "bốc 1 quả từ hộp bóng xanh và đỏ, có thể ra màu gì?"; chuyển câu so sánh lên lớp 4–5. `tOrder` lớp 3 dùng 1000–99 999 (`math.js:1927`). `g3DivRem` thỉnh thoảng ra số dư b−1 (`math.js:496-502`). Diện tích 6×3 không để chu vi trùng đáp án (`math.js:571-580`).
4. **Phạm vi nhớ:** `g3AddSub`, `g3Mul` sinh số rồi lọc theo số lượt nhớ ≤ 2, không liên tiếp. Thêm nhiễu theo lỗi quên nhớ, trừ ngược cột, quên cộng số nhớ khi nhân. Đây là việc đúng sai, không cần chờ bộ máy học kì.
5. **Tiếng Việt:** `syn3` (`viet.js:428-430`) loại khỏi nhiễu mọi từ có trong `SYNONYM` và mọi từ có chung tiếng với đáp án. Thay nhiễu `VAN3` (`viet.js:419`, `:421`) bằng lỗi bé thật sự mắc ("hen gỉ", "nhẻn miệng" thì giữ; bỏ "koèn", "noến", "nhươu", "chươu"). Bỏ `vSent(SENT1)` ở lớp 3 (`viet.js:1294`). Sửa "hạt mưa rơi" (`viet.js:434`). Sửa câu dấu lời nhân vật (`viet.js:449`). `localQ` hỏi hai chiều kiểu "hai từ cùng nghĩa" (`viet.js:163-165`). Thay câu thơ có tác giả trong `COMPARE_S` (`viet.js:204`) bằng câu tự viết.
6. **Khoa học:** bỏ các câu trùng nguyên văn trong `SCI[3]` (phương hướng, cá, rắn, bề mặt nước, châu Á, 114/115) và bù câu mới cùng lúc để vẫn ≥ 60 câu khác nhau (`science.js:645`). Không để lớp 4 lấy lại bank lớp 3 (`science.js:141`).
7. **Test `grade3-l3-0`:** Toán, Tiếng Việt lớp 3, 🐠, 🏎️ chọn sai không gọi `sfx.bad`/`Mascot.oops`. Sinh 2.000 câu `g3AddSub`/`g3Mul`, câu nào cũng có số lượt nhớ ≤ 2 và không liên tiếp. Không có chữ "giây" trong `MATH[3]`. `syn3` sinh 2.000 câu, không câu nào có nhiễu nằm trong cặp `SYNONYM` của đáp án. `logic`, `pipes` không có "⭐".

### L3-1: an toàn lớp 3 (đi đầu sau L2-5)

Đợt này đi đầu trong các đợt lớp 3, giống V1 và L2-1, vì đụng tới an toàn thật.

- **"Khói ơi, mình ra ngoài"** (TNXH 3 Bài 2), ở một ngôi nhà trong 🌾 Ruộng lúa. Bé tìm nguyên nhân cháy trong bếp và phòng: ga quên tắt, nến cạnh rèm, ổ cắm cắm quá nhiều, diêm và bật lửa. Bé xếp thứ tự diễn tập: báo động → cúi thấp, che mũi → ra cửa, không quay lại lấy đồ → gọi 114 từ chỗ an toàn. Có câu "không trốn trong tủ hay gầm giường". Mỗi lựa chọn chưa hợp đều có một câu giải thích ngắn kiểu gợi ý, đúng khuyến nghị "phải có phản hồi sửa sai". Kết bằng **nhiệm vụ cả nhà**: vẽ lối thoát, chọn điểm hẹn ngoài nhà, thử chuông báo khói nếu có. Không có hình lửa đáng sợ, không người bị thương. Thay 4 câu hỏi số điện thoại hiện có (`science.js:401-410`) bằng các câu trên.
- **"Thông tin của con là bí mật"** (Tin học 3 Bài 10, HĐTN CĐ1, khung năng lực số miền An toàn, khung AI mạch đạo đức), ở 🏠 Nhà bà. Bé phân loại thẻ "được kể" và "giữ riêng": tên đầy đủ, địa chỉ, trường, số điện thoại, ảnh mặc đồ ngủ, mật khẩu. Tình huống: "bạn mới trong trò chơi xin số điện thoại", "có tin nhắn làm con sợ". Mọi lựa chọn tốt đều dẫn tới **kể với bố mẹ**. Thêm "nghỉ mắt 20-20-20" và tư thế ngồi. Có thẻ "Bố mẹ đọc cùng con" về luật dùng máy của cả nhà.
- **Test `grade3-safety`:** có nguyên nhân cháy và thứ tự thoát; không câu phòng cháy nào chỉ hỏi số điện thoại; mọi lựa chọn sai đều có câu giải thích; tình huống trên mạng luôn có "kể với bố mẹ" là đáp án tốt; không dữ liệu nào rời máy.

### L3-2: Toán lớp 3 HK1 (số ≤ 1000)

- `MATH[3]` có `term`/`order`, dùng nguyên bộ máy V2/L2-2. HK1 không ra phép tính có số > 1000. Hình học trực quan và chu vi **mở ở cả hai kì**.
- **Bảng nhân chia 3–9 theo họ chiến lược** ở 🐠 Bể cá: đàn cá xếp thành mảng tới 9×9; khi sai, mảng tách làm hai (7×6 = 5×6 + 2×6). Lịch ôn ưu tiên phép bé chậm hoặc hay sai, đo ngầm, không hiện đồng hồ. 🏎️ lớp 3 đổi thành nhân hai xúc xắc.
- **Dạng bài mới "cắt phần bằng nhau"**: bé cắt bánh chưng hoặc bánh tròn thành 2–9 phần, chia rổ trứng ở sạp chợ thành nhóm đều, loại hình chia không đều ("hình này có phải 1/4 không?"), chồng băng giấy so 1/3 với 1/6. Câu một phần mấy **luôn có hình**.
- **Hình học trên hình vẽ thật**: chọn tam giác, tứ giác trong nhiều hình; ê-ke ảo kiểm góc vuông; com-pa ảo vẽ đường tròn (kéo một đầu quanh tâm); trung điểm bằng thước; khối hộp, khối lập phương là hộp sữa, xúc xắc ở chợ.
- **Sơ đồ đoạn thẳng** (của L2-2) thêm thanh "gấp m lần" và "1/d" cho gấp lên, giảm đi, gấp mấy lần, bài toán hai bước. Chia có dư thêm "còn thừa mấy" và "được nhiều nhất mấy túi", luôn có hình nhóm.
- **Đo có vạch ở sạp chợ**: thước vạch mm, cân đồng hồ g, ca ml, nhiệt kế ở quầy kem; ước lượng rồi cân lại ("con gà khoảng 2 kg"). Chu vi tam giác, tứ giác (4 cạnh khác nhau), hình chữ nhật, hình vuông: rào quanh vườn rau. Thêm câu tìm số hạng, số bị trừ, số trừ.
- **Test `grade3-math-hk1`:** HK1 không có số > 1000 trong phép tính; mọi câu cộng trừ nhân có nhớ ≤ 2 lượt, không liên tiếp; câu một phần mấy luôn có hình; không đồng hồ đếm ngược; không `sfx.bad`.

### L3-3: Tiếng Việt lớp 3 HK1 (Gốc đa – Sáo)

- **"Sáo đọc cùng bé"**: mỗi bài tự viết 120–220 chữ, chia 3–4 đoạn, sau mỗi đoạn có một nhịp chiến lược. Lần đầu Sáo nói to suy nghĩ của mình ("Mình thấy chữ *ướt sũng*, chắc trời vừa mưa"), sau đó bé chọn. HK1 dạy dự đoán (dùng lại `storyask` loại "đoán"), câu hỏi *vì sao*, suy luận từ hai từ manh mối, ý chính đoạn (chọn nhan đề cho đoạn trong 3 thẻ). `doc3` có 2–3 câu mỗi bài, ít nhất 1 câu không tìm được nguyên văn trong bài.
- **Đọc lại mức bài**: máy đọc lại 3 lần của V5/L2-3 thêm chia bài dài theo đoạn. Lời 2–3 nhân vật dùng `pitch`/`rate` của giọng máy. Trang bố mẹ đổi mục tiêu thành 70–80 tiếng/phút, ghi rõ là số tham khảo. `StudioCards.band()` (`studio-cards.js:34`) có dải lớp 3 lấy đoạn theo chủ điểm, thay câu 8 tiếng.
- **Thơ để thuộc**: mỗi chủ điểm 1 bài thơ tự viết 60–100 chữ, có vạch ngắt nhịp, vần tô màu. Lần 1–3 dùng máy đọc lại; lần 4 che dần mỗi lần một dòng để bé đọc thuộc, KidRec thu. Bài thuộc vào "sổ thơ em thuộc", chỉ bố mẹ thấy số bài, không chuỗi ngày. HK1 có 4 bài.
- **Xưởng viết lớp 3**: thêm bước **"chọn ý lớn"** trước khi chọn câu. Kiểu HK1: giới thiệu bản thân (chỉ lưu trên máy), thuật lại một việc đã làm, nêu tình cảm với người thân, tả đồ vật trong nhà, thư cho ông bà bằng thẻ.
- **Văn bản thông tin HK1**: thông báo của lớp Sáo (ai, cái gì, khi nào, ở đâu); điền tờ khai thẻ thư viện của Sáo bằng thẻ chữ có sẵn, không nhập dữ liệu thật của bé.
- **Nói và nghe**: "Bé kể lại" lớp 3 có 4–5 tranh kèm từ nối; nhập vai gọi điện cho bà, có câu mở đầu và câu kết, Sáo đóng vai đầu dây bên kia.
- Chính tả theo vùng (bộ chọn vùng của L2-3), HK1 làm âm đầu; kho từ loại khoảng 40 từ mỗi loại theo chủ điểm; câu cảm, câu khiến với từ đánh dấu (hãy, đừng, nhé, ôi, chà).
- `tools/vi_check.mjs --grade 3`: độ dài truyện, thơ, văn bản thông tin theo học kì; câu ≤ 20 tiếng; mỗi bài đọc có ít nhất 1 câu suy luận; danh sách đen tên bài và câu thơ SGK; nhiễu đồng nghĩa không nằm trong `SYNONYM`.
- **Test `grade3-viet-hk1`:** `vi_check --grade 3` qua; Studio lớp 3 không ra câu `mid` 8 tiếng; Xưởng viết không có đúng/sai; không thêm tệp âm thanh.

### L3-4: Xưởng của bé, Tin học 3 và Công nghệ 3 (Ruộng lúa – Trâu)

"Xưởng của bé" là một gian nhà xưởng ở đầu làng trong 🌾 Ruộng lúa, **không thêm ô dải thế giới** (vẫn ≤ 5 ô). Bạn đồng hành vẫn là 🐃 Trâu, có thêm một rô-bốt nhỏ làm trợ lí. Rô-bốt **làm sai để bé sửa**, đúng mẫu "bạn nói nhầm để bé sửa" của kế hoạch thế giới. Xưởng có hai bàn.

**🖥️ Bàn máy tính (Tin học 3)**

- **"Rô-bốt làm theo lệnh"** (Bài 14–16). Màn đầu là **xếp thẻ bước bằng tranh** cho việc thường ngày: pha nước chanh, đánh răng, gieo hạt. Rô-bốt làm đúng thứ tự bé xếp; xếp sai thì rô-bốt làm buồn cười (rót nước trước khi đặt cốc), bé thấy hậu quả rồi tự sửa. Màn sau mở rộng `robot.js` lớp 3 với **khối điều kiện** "nếu gặp vũng nước thì rẽ", "nếu hộp đỏ thì để kho trái". Khối điều kiện thêm vào chế độ `loop` mà không đổi các màn cũ. Ghi lại cho kế hoạch lớp 4: lớp 4–5 nên có màn lập trình khối (lặp, điều kiện, sự kiện) **song song** với toạ độ, không thay hẳn, để mạch không đứt ở lớp 4 (`robot.js:24`).
- **"Ngăn kéo của bé"** (Bài 7–9): kéo đồ chơi, sách, ảnh vào các hộp lồng nhau (Đồ chơi → Xe / Búp bê), rồi tìm "con gấu ở đâu?" bằng cách mở đúng nhánh. Màn 2 đổi hộp thành 📁 có tên, dạy "tệp nằm trong thư mục". Dùng lại cơ chế kéo của `sort.js`.
- **"Bàn tay khéo"** (Bài 5, Bài 13): trên iPad thì tập chạm, chạm đúp, giữ và kéo trong trò dọn bàn học. Màn gõ hàng phím cơ sở (A S D F – J K L, ngón trỏ ở F và J) **chỉ hiện khi phát hiện bàn phím ngoài**; chữ rơi chậm, không đồng hồ, không điểm.
- Chuyển 10 câu Tin học (`science.js:1102-1112`) vào Bàn máy tính, sau mỗi trò, thay vì để ngẫu nhiên trong màn đố Khoa học.

**🔧 Bàn sửa chữa (Công nghệ 3)**

- **"Đèn, quạt, radio của bà"** (Bài 2–6): ghép bộ phận vào thiết bị (chụp đèn, bóng, công tắc; cánh quạt, lồng quạt, nút số; loa, núm dò kênh). Chọn chỗ đặt đèn học: bên trái với bé viết tay phải, có lựa chọn cho bé thuận tay trái. Tìm 5 chỗ nguy hiểm trong phòng: ổ cắm quá tải, dây hở, tay ướt cắm điện, quạt không lồng, ngồi sát ti vi. Thêm "tắt khi không dùng" để nối với tiết kiệm điện của HĐTN.
- **"Xưởng làm đồ"** (Bài 7–10): quy trình thiết kế 4 bước bằng tranh: chọn đồ cần làm → chọn vật liệu (ống hút, lõi giấy, bìa) → xếp bước → thử rồi sửa. **Làm biển báo**: ghép hình tròn viền đỏ hoặc tam giác vàng với kí hiệu, nối với Đạo đức CĐ8. Đồ chơi dân gian (chong chóng, diều giấy, xe lõi giấy) làm **ngoài đời** theo thẻ hướng dẫn; ảnh thành phẩm bố mẹ chụp có thể treo trên tường Xưởng, lưu trong máy, qua cổng bố mẹ.

**Chung cho Xưởng**: tên song ngữ có IPA ("thư mục · folder /ˈfəʊldə/", "bàn phím · keyboard /ˈkiːbɔːd/", "quạt điện · electric fan"). Không điểm, không sao, không đồng hồ. Không hình điện giật đáng sợ. **Test `grade3-workshop`:** Xưởng nằm trong Ruộng lúa, dải thế giới vẫn ≤ 5 ô; robot lớp 3 có khối điều kiện, màn `loop` cũ vẫn qua; màn gõ phím không hiện khi không có bàn phím ngoài; không `sfx.bad`, không "⭐".

### L3-5: TNXH, Đạo đức, HĐTN, nghệ thuật lớp 3

- **"Hành trình bữa cơm, vòng đi của máu"** (TNXH 3 Bài 18–23), ở 🌾 Ruộng lúa. Bé kéo miếng cơm đi miệng → thực quản → dạ dày → ruột non → ruột già; chạm theo vòng tim bơm → mạch máu → tay chân → về tim. Câu bẫy nhắm thẳng vào quan niệm sai: "máu sinh ra ở tim?", "tim lọc máu?" (thận mới lọc). Thần kinh: não nhận tin từ mắt, tai rồi ra lệnh. Thay các câu chỉ hỏi tên, chuyển câu phổi và thận về lớp 2.
- **Phương hướng thành trò xoay** (TNXH 3 Bài 26): Mặt Trời mọc bên phải, bé xoay nhân vật rồi đặt nhà, giếng, ao theo hướng trên sơ đồ làng. Đây là luyện không gian, có bằng chứng mạnh.
- Thêm làng nghề thủ công (gốm, nón lá, mây tre) và ngày kỉ niệm gia đình. Khoa học lớp 3 có `term`.
- **Đạo đức 3** ở 🏠 Nhà bà: tình huống nhiều bước cho "giữ lời hứa" (hứa rồi không làm được thì báo trước, xin lỗi) và "xử lí bất hoà" (mỗi bạn nói, cùng tìm cách). Thêm "tự hào Tổ quốc".
- **HĐTN 3**: thời gian biểu kéo thả (nối bài xem giờ từng phút); "cần hay muốn" khi mua sắm ở Chợ quê; tiết kiệm điện nước nối với Bàn sửa chữa.
- **Âm nhạc 3** ở 🏮 Phố lồng đèn: thêm maracas, thanh phách, trống dân tộc vào `music` và `band`, tổng hợp bằng Web Audio. Mĩ thuật và GDTC 3 chờ có mục lục đáng tin; GDTC vẫn chỉ là nhiệm vụ ngoài đời.
- **Test `grade3-life-arts`:** `SCI[3]` không câu trùng chuẩn hoá và ≥ 60 câu; có câu bẫy về tuần hoàn; không thêm tệp âm thanh.

### L3-6: Toán và Tiếng Việt lớp 3 HK2

- **Toán HK2 (số ≤ 100 000)**: Ngôi làng thêm khối nghìn; 🌉 lớp 3 dùng 0–10 000 rồi 0–100 000, kèm làm tròn "gần bên nào hơn"; La Mã bằng xếp que và mặt đồng hồ La Mã trên cổng chợ; số tròn nghìn, tròn mười nghìn. **Dạng bài mới "lưới ô"**: lát gạch sân chợ → tô lưới → mảng chỉ còn vạch → công thức; "12 ô xếp được những hình chữ nhật nào, chu vi mỗi hình bao nhiêu"; vẽ hình vuông, hình chữ nhật trên lưới. Mỗi bài diện tích có kèm một câu chu vi trên cùng hình. Cộng trừ nhân chia trong 100 000 vẫn giữ nhớ ≤ 2 lượt. Tính chất giao hoán, kết hợp. **🕐 lớp 3 HK2 có phút lẻ** (`clockmoney.js:80-86`) và kim bắt bước 1 phút (`clockmoney.js:155`); tờ lịch tháng. Tiền ≤ 100 000 ở quầy chợ. Bảng ghi chép khách mua (bé tự lập bảng số liệu), đồng xu và hộp bóng của Heo đất cho câu "có những khả năng nào".
- **Tiếng Việt HK2**: bài đọc 200–250 chữ; thêm chiến lược tóm tắt theo trình tự (`FORMATS.order`) và bài học rút ra, rồi trộn cả năm chiến lược. **So sánh**: nhận biết → tác dụng ("Hoa phượng đỏ." so với "Hoa phượng đỏ như lửa.") → tự tạo câu bằng ghép thẻ, mọi câu hợp lí đều nhận. Dấu hai chấm, ngoặc kép, gạch ngang đặt trong đoạn hội thoại. Xưởng viết thêm **đoạn nêu lí do thích hoặc không thích một nhân vật** (Ý em → Lí do 1 → Lí do 2 → Ví dụ trong truyện → Câu kết), nêu cảm xúc về cảnh vật, bản tin ngắn của lớp Sáo, với ít gợi ý hơn. Văn bản thông tin: thuật hiện tượng 2–3 bước (mưa, cầu vồng, nảy mầm, nối TNXH), biểu đồ tranh "lớp Sáo thích quả gì" (nối Toán). Thơ thêm 4 bài, đủ 8 bài trong năm. "Nhớ – viết" bằng thẻ cho đoạn thơ đã thuộc. Chính tả vần khó và hỏi/ngã; viết hoa tên nước ngoài đã học. Thẻ "Nếu em là…" nói 2–3 câu về tình huống tưởng tượng. Chữ hoa viết tay sau khi chủ dự án duyệt mẫu nét.
- **Test `grade3-hk2`:** HK2 mới ra số > 1000; đồng hồ lớp 3 HK2 có phút lẻ, không có giây; diện tích luôn có lưới ở lần đầu gặp; xác suất không có câu so sánh; Xưởng viết có kiểu `opinion` không đúng/sai.

### L3-7: trò AI "dạy rô-bốt phân loại" (cuối cùng, tuỳ chọn)

Ở Bàn máy tính, bé đưa cho rô-bốt khoảng 6 ví dụ (quả chín và quả xanh, đồ tái chế và rác thường) bằng cách kéo thẻ hình vẽ sẵn. Rô-bốt đoán các thẻ mới; đoán sai thì bé thêm ví dụ, rồi rô-bốt đoán lại. Thông điệp là **"máy học từ ví dụ, người kiểm lại"**, khớp mạch "dữ liệu trong AI" và "công dân trong kỉ nguyên AI" của QĐ 3439. Mô hình là bộ phân loại đơn giản theo đặc điểm của thẻ (màu, hình, nhãn), chạy hoàn toàn trong máy, nhẹ, không cần Worker nặng. **Không dùng camera, không ảnh thật, không gửi gì ra mạng.** Có một ví dụ cố ý gây nhầm (quả xanh nhưng đã chín) để bé thấy máy có thể sai và người phải kiểm. Chưa có nghiên cứu đo hiệu quả trò kiểu này cho trẻ 8–9 tuổi; căn cứ là khung chương trình. **Test `grade3-ai-toy`:** không có lời gọi mạng; không gọi `getUserMedia`; rô-bốt đổi dự đoán khi bé thêm ví dụ.

## Quyết định phiên nghiên cứu đã chốt

Chủ dự án đã giao quyền quyết, nên các điểm dưới đây đã chốt; phiên làm không cần hỏi lại.

| Việc | Quyết định |
|---|---|
| Thứ tự | L3-0 gộp vào V0. L3-1 → L3-7 chỉ bắt đầu sau L2-5, theo quy tắc đi theo lớp. Không chen trước các bản tiếng Anh đang chạy. |
| Học kì | Dùng nguyên khung `term`/`order` của V2/L2-2. **Không thêm chọn bộ sách.** **Hình học trực quan và chu vi mở ở cả hai kì.** Diện tích chỉ ở HK2, sau chu vi. |
| Phạm vi nhớ | Mọi câu cộng trừ nhân lớp 3 có nhớ ≤ 2 lượt, không liên tiếp, kiểm bằng test. |
| Đồng hồ | Lớp 3 HK1 bước 5 phút, HK2 thêm từng phút. Không có giây ở lớp 3. |
| Xác suất | Chỉ "có những khả năng nào" trong 1 lần thử. Câu so sánh khả năng lên lớp 4–5. |
| Phân số | Chỉ một phần mấy, luôn có hình (bánh, rổ trứng, băng giấy). Tia số phân số để lớp 4. |
| Bảng nhân | Theo họ chiến lược, mảng chấm, ôn cách quãng; không hiện đồng hồ; đo tốc độ ngầm. |
| Tiếng Việt | Không làm "viết đơn". Không đặt "từ địa phương" thành mục kiến thức. Thơ và bài đọc đều tự viết, qua `vi_check --grade 3` và chủ dự án duyệt. |
| Xưởng của bé | **Đặt trong 🌾 Ruộng lúa (Trâu)**, không ở Nhà bà, không thêm ô dải thế giới. Hai bàn 🖥️ Bàn máy tính và 🔧 Bàn sửa chữa. Rô-bốt giao hàng chuyển vào đây. |
| Lập trình | Lớp 3 chỉ thẻ bước và "nếu… thì…", không lập trình kéo khối. Màn khối cho lớp 4–5 chạy song song với toạ độ (ghi cho kế hoạch lớp 4). |
| Gõ phím | Chỉ hiện khi có bàn phím ngoài; trên iPad tập chạm, chạm đúp, kéo thả. |
| Trò AI | **Có, nhưng làm cuối cùng (L3-7), tuỳ chọn, chạy hoàn toàn trong máy. Không camera**, không ảnh thật, không chatbot. |
| An toàn | Phòng cháy có nguyên nhân, diễn tập thứ tự và nhiệm vụ cả nhà. Thông tin cá nhân luôn dẫn tới "kể với bố mẹ". Không hình gây sợ. |
| Sao và phạt | `logic.js`, `pipes.js`, `aquarium.js`, `race.js` vào L3-0. |
| Giọng | Không thêm tệp âm thanh. Lời nhân vật đổi `pitch`/`rate`; nhạc cụ tổng hợp bằng Web Audio. |
| Không làm | Ô chữ tiếng Việt; trọng tâm từ Hán Việt ở lớp 3; hứa "học lập trình thì giỏi toán". |

## Còn phải kiểm

| Việc | Vì sao |
|---|---|
| Nguyên văn yêu cầu cần đạt Tin học 3 và Công nghệ 3 trong TT 32/2018 | Mới có kế hoạch dạy học và tên bài từ trang tài liệu |
| Bảng yêu cầu lớp 3 của QĐ 3439; AI ở tiểu học là môn riêng hay lồng vào Tin học | Trang chỉ có bản xem trước |
| Bản gốc TT 32/2018 phần Toán và Ngữ văn lớp 3 | Đang dùng bản trường và trang tài liệu đăng lại |
| Mục lục Mĩ thuật 3, GDTC 3 đáng tin; Âm nhạc 3 từ CĐ5 | Trang tìm được chép trùng lớp 2 |
| Tên hai chủ điểm cuối HK2 Tiếng Việt KNTT; thứ tự "Luyện từ và câu" theo tuần | Chưa xác minh |
| Bảng tiết chi tiết Toán 3 Cánh Diều, Chân trời sáng tạo | Chỉ biết mức chương |
| Mẫu chữ hoa viết tay chính thức | Cần trước khi vẽ nét |
| Giọng máy iPad đổi `pitch` cho 2–3 vai có phân biệt được không | Điều kiện để đọc theo vai không cần tệp |
| Thêm khối điều kiện vào `robot.js` có giữ được các màn cũ không | Chưa đọc hết 229 dòng |
| Tỉ lệ ra câu thực tế của `MATH[3]`, `VIET[3]` | Chưa chạy app; `smartPick` có thể làm lệch |
| Bỏ trùng có làm `SCI[3]` xuống dưới 60 câu | Test `content-science` |
| SGK TNXH 3 dùng "4 đại dương" hay "5 đại dương" | App dùng 4 (`science.js:1094`) |
| Mức "moderate" của khuyến nghị 2 và 5 trong hướng dẫn IES | Bản PDF mất dấu tick |
| Hiệu quả của bài phòng cháy, an toàn mạng, thiết bị điện, trò AI trên app cho 8–9 tuổi | Chưa có nghiên cứu; đề xuất dựa trên chương trình và bằng chứng gián tiếp |
| Hiệu quả của "luân phiên vai bé – Sáo" và "nhớ – viết bằng thẻ" | Suy luận từ bằng chứng trên lớp học |
| Lộ trình chưa thử với trẻ thật | App chưa có người dùng thật |
| Số dòng mã | Phiên khác sửa cùng cây; đã kiểm lại 18/12 (`math.js:616/634/1927`, `viet.js:419/421/428-430/1294/1308`, `aquarium.js:111`, `race.js:84`, `stories.js:170`, `science.js:1102-1123`, `robot.js:24`, `logic.js:4`, `pipes.js:7`, `clockmoney.js:217/338/366`, `studio-cards.js:34`) |

## Kết luận

Lớp 1 là sắp lại những gì đã có. Lớp 2 là chuyển từ hỏi sang cho bé làm. Lớp 3 thêm một bước nữa: **dạy bé cách nghĩ rồi trao việc cho bé**. Cả ba phần có bằng chứng mạnh nhất cho tuổi này đều theo cùng một mẫu, người lớn làm mẫu rồi rút dần. Sáo nói to suy nghĩ khi đọc rồi để bé tự suy luận. Xưởng viết đưa khung "Ý em – lí do – ví dụ" rồi bớt gợi ý. Rô-bốt làm sai để bé tìm ra bước hỏng. Như vậy bạn đồng hành không còn chỉ khen hay gợi ý, mà thành người **cùng nghĩ** với bé. Đây là thay đổi về vai của nhân vật, không cần thêm bộ máy mới.

Điều thứ hai là lớp 3 lộ ra một khoảng trống mà các lớp dưới chưa có: **những môn mà app, vốn là một thiết bị số, đáng ra phải dạy tốt nhất lại đang yếu nhất**. Tin học và Công nghệ chỉ có câu đố về chuột, trong khi chính màn hình iPad là chỗ lí tưởng để tập kéo thả, mở thư mục, xếp lệnh. Xưởng của bé lấp khoảng trống đó trong thế giới sẵn có. Xưởng cũng là chỗ đặt trò AI nhỏ ở cuối, để bé thấy "máy học từ ví dụ, người kiểm lại" mà không cần camera hay mạng. Cuối cùng, nên giữ bài học từ lớp 2: các lỗi phạt và sao lần này lại nằm ở mép kế hoạch (Bể cá, Đường đua, Trượt băng, Dẫn nước). Vì vậy test quét toàn app theo cấp lớp nên trở thành bắt buộc ở mọi đợt.
