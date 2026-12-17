# Lớp 11–12: sửa nhỏ ngay, ôn thi êm sau cùng

Lớp 11 và lớp 12 (16–18 tuổi) là hai năm cuối phổ thông. Lớp 12 kết thúc bằng kì thi tốt nghiệp THPT gồm **Toán, Ngữ văn và 2 môn tự chọn**. Chủ dự án đặt trọng tâm ở tuổi 3–15, nên hai lớp này **ưu tiên thấp nhất**. Nhưng bộ chọn lớp của Toán, Ngữ văn và Khoa học đều mở tới lớp 12, nên ai chọn lớp 11–12 hôm nay đã gặp lỗi thật. Toán có **câu Oxyz hai đáp án đúng** (`math.js:1762`, `:1769–1770`), in "y = 0 + 4t" ở 29,7% câu đường thẳng và còn **câu xúc xắc lớp 6 nằm trong bộ lớp 12**. Ngữ văn có **khoảng một phần ba số ô là bài SGK 2006**, hai câu thơ còn bảo hộ không ghi tên (*Việt Bắc*, *Sang thu*), và ba câu dạy "nói mỉa" bằng cảnh người lớn chế giễu học sinh. Khoa học còn tên tỉnh cũ, gọi "Ankan", "ADN" và không có nhãn 👤 nào. Kĩ năng sống đưa số **111 cho học sinh 16–17 tuổi**, trong khi 111 chỉ nhận trẻ dưới 16. Cả hai lớp **vẫn kêu âm báo sai và gọi con là "bé"**. Đề xuất của tôi gồm hai phần. Phần thứ nhất là **gộp L11-0 và L12-0 thành một bản V0l, nối ngay sau V0k**, vì phần lớn việc chỉ là kéo các sửa của L10-0 sang hai lớp trên. Phần thứ hai là mọi phần xây mới (L11-1 → L11-8, L12-1 → L12-10), làm **sau L10-14**. Hai phần xây mới đáng làm nhất là chế độ ôn tốt nghiệp êm cho Toán và Ngữ văn, và hai trò hình ảnh mà chương trình yêu cầu đích danh: hình không gian xoay được, và cây tần số cho công thức Bayes.

## Phần dành cho chủ dự án: mười điều cần biết

Phần này viết ngắn, ít thuật ngữ. Nguồn, dòng mã và chi tiết nằm ở các phần sau.

**Một: lớp 11–12 ở cuối hàng ưu tiên, nhưng lỗi của nó đang đến tay người dùng.** Tôi tách làm hai phần. **V0l** chỉ sửa, khoảng 35 việc nhỏ, làm ngay sau V0k (bản sửa lớp 10). Mọi phần xây mới đợi tới khi xong lớp 10 (sau L10-14). Thứ tự này khớp quy tắc "đi theo lớp" anh/chị đã chốt.

**Hai: Toán có hai lỗi chấm thật.** Tôi cho máy sinh mỗi dạng câu từ 30.000 tới 200.000 lần. Câu "đường thẳng đi qua điểm nào" và câu "véc-tơ pháp tuyến" thỉnh thoảng có **hai phương án cùng đúng** (0,1–0,3% số câu dạng đó). Con chọn đúng vẫn có thể bị báo sai. Ngoài ra máy in "y = 0 + 4t", "6x¹ + C", "1x²", "+ 0x", gạch nối làm dấu trừ. Bộ câu lớp 12 còn câu "gieo xúc xắc ra mặt 6", vốn là bài lớp 6. Phần tính toán còn lại đúng: tôi kiểm tay hơn 25 dạng.

**Ba: đề thi Toán từ 2025 có ba kiểu câu, app mới có một.** Đề gồm 12 câu chọn 1 trong 4, **4 chùm đúng/sai** (mỗi chùm 4 ý) và **6 câu tự điền số**. Năm 2025, hơn 56% thí sinh dưới 5 điểm Toán. Kiểu câu đúng/sai và tự điền số đã có kế hoạch ở L10-2, nên lớp 11–12 chỉ cần dùng lại. Cái app thiếu nhất cho lớp 12 là **bảng biến thiên và đồ thị**, loại câu rất hay gặp trong đề, cùng **bài nhiều bước có bối cảnh**.

**Bốn: "Ôn tốt nghiệp nhẹ nhàng" giữ hình thức đề, bỏ cơ chế thi.** Mỗi buổi là một **gói nhỏ khoảng 10 phút**: 3 câu chọn, 1 chùm đúng/sai, 1–2 câu tự điền số. Không đồng hồ, không điểm, không "đề thi thử", không đếm ngược tới ngày thi. Ý nào sai thì hiện gợi ý riêng cho ý đó và cho chọn lại. Xong gói thì có lời chào kết, app **không tự mở gói tiếp**. Phòng ôn chỉ lấy câu của **Toán, Văn và 2 môn con chọn**.

**Năm: Ngữ văn được nhiều nhất từ luật tác quyền.** Lớp 11–12 học Nam Cao, Vũ Trọng Phụng, Hàn Mặc Tử, Thạch Lam, Ngô Tất Tố, *Tuyên ngôn Độc lập* và văn học trung đại. Tác phẩm của những tác giả này **đã hết hạn bảo hộ, trích được nếu ghi tên**. Hiện app không trích câu nào của họ, nhưng lại dùng hai câu thơ còn bảo hộ mà không ghi tên. Thay các câu hỏi "tác phẩm này của ai?" bằng **đoạn trích thật có ghi tên** là đổi mới có giá trị nhất. Thơ Mới (trừ Hàn Mặc Tử, Nguyễn Bính), thơ kháng chiến và văn hiện đại vẫn còn bảo hộ, nên không trích. Bản dịch có người dịch cũng được bảo hộ riêng, nên app **tự dịch**.

**Sáu: "Ôn tốt nghiệp dưới gốc đa" cho Ngữ văn.** Mỗi buổi con đọc **một văn bản lạ do app tự viết** và trả lời 5 câu theo ba mức, đúng khung đề thật. Con viết đoạn khoảng 200 chữ hoặc bài khoảng 600 chữ, rồi tự đối chiếu với "những ý nên có". App không chấm điểm và không chép đề thật, vì ngữ liệu đề thật thường của tác giả còn bảo hộ.

**Bảy: AI vào trường đại trà từ năm học 2026–27.** Quyết định 2422/QĐ-BGDĐT (18/8/2026) thay khung thí điểm, với mục tiêu chính là **kiểm chứng thông tin** và dùng AI có trách nhiệm. App sẽ có "Góc AI và sự trung thực", nhưng **không dùng máy dò văn bản AI**. Lí do: một nghiên cứu cho thấy máy dò gắn nhầm nhãn "do AI viết" cho **61%** bài luận của người viết không phải bản ngữ. Các trò AI chỉ chạy trong máy, không nối chatbot.

**Tám: "Ngả đường sau lớp 12" mở rộng nghề, không đoán đỗ trượt.** Trò có bốn lối: đại học, cao đẳng hoặc trung cấp nghề, đi làm, đi làm rồi học tiếp. Mỗi lối có thẻ để con hỏi chuyện cùng bố mẹ. Trò **không dùng mã Holland, không tính điểm chuẩn, không dự đoán đỗ trượt**. Căn cứ: khoảng một nửa thanh thiếu niên chỉ mơ làm 10 nghề.

**Chín: "Tuổi 18 — quyền và trách nhiệm" có thẻ nào cũng ghi luật.** Các mục đã kiểm gồm: đăng kí nghĩa vụ quân sự năm đủ 17 tuổi; tuổi 15–18 tự kí phần lớn giao dịch, trừ nhà đất và xe; tuổi 15–18 mở tài khoản ngân hàng tại quầy, không mở online; dưới 18 không uống rượu bia; bằng A1 từ 18 tuổi; cá cược từ 21 tuổi; Điều 145 Bộ luật Hình sự. Riêng thẻ đồng thuận, thẻ "khi cần giúp" cho tuổi 16+, thẻ nghĩa vụ quân sự và mọi nội dung tiền, vay, cá cược **chờ anh/chị duyệt**.

**Mười: các quyết định đã chốt theo quyền anh/chị giao.** L11-0 và L12-0 gộp thành V0l sau V0k. Phần xây mới làm sau L10-14. Ngữ văn gắn theo **thể loại và kĩ năng, không gắn tác phẩm vào lớp**, vì ba bộ sách xếp tác phẩm chéo lớp. App không dùng máy dò AI. Không dùng số 1900 1267. Bảng đầy đủ ở phần "Quyết định".

## Lớp 11–12 học gì: năm mạch Toán, năm kiểu viết thật và một kì thi bốn môn

### Toán: lớp 12 chiếm phần lớn đề, lớp 11 góp xác suất, đạo hàm và hình không gian

Theo Chương trình Toán 2018, mỗi lớp học **105 tiết/năm** ([CT Toán 2018](https://drive.google.com/file/d/10F2hooCnpp9EuiEOIVIz0zI0-59pupdM/view)). **Toán 11** có các mạch sau:
- **lượng giác:** công thức cộng, góc nhân đôi, **biến đổi tích thành tổng và tổng thành tích**; phương trình cơ bản giải "bằng cách vận dụng đồ thị", dạng vận dụng như "sin 2x = sin 3x"; nghiệm gần đúng bằng máy tính cầm tay;
- **dãy số:** cho dãy bằng **hệ thức truy hồi**; cấp số cộng, cấp số nhân;
- **giới hạn:** giới hạn hàm số, kể cả **một phía** và tại vô cực;
- **mũ, lôgarit và đạo hàm:** phương trình như "log₂(x + 1) = 3", bài toán độ pH; đạo hàm **"bằng định nghĩa"**, "tốc độ thay đổi của nhiệt độ", đạo hàm cấp hai và gia tốc;
- **hình không gian:** **định lí ba đường vuông góc**, **khoảng cách giữa hai đường thẳng chéo nhau**, **góc nhị diện**, **thể tích hình chóp cụt đều**;
- **thống kê:** tính giá trị trung vị, tứ phân vị và mốt của mẫu ghép nhóm;
- **xác suất:** công thức cộng, công thức nhân (cho biến cố độc lập), sơ đồ cây.

**Toán 12** có:
- khảo sát ba họ hàm, gồm phân thức bậc hai trên bậc nhất có **tiệm cận xiên**; đọc cực trị "thông qua **bảng biến thiên** hoặc… hình ảnh hình học của đồ thị";
- nguyên hàm (có **1/cos²x, aˣ**), tích phân, diện tích, thể tích;
- toạ độ Oxyz: mặt phẳng **qua ba điểm**, đường thẳng, mặt cầu, **các công thức góc**;
- số đo phân tán của mẫu ghép nhóm;
- Bayes "**thông qua bảng dữ liệu thống kê 2x2 và sơ đồ hình cây**".

Phân kì theo Kết nối tri thức (KNTT): lớp 11 học xác suất và đạo hàm ở HK2 ([Loigiaihay, Toán 11 KNTT](https://loigiaihay.com/sgk-toan-11-ket-noi-tri-thuc-c1370.html)). Lớp 12 học tích phân, phương trình Oxyz và xác suất có điều kiện ở HK2 ([Loigiaihay, Toán 12 KNTT](https://loigiaihay.com/sgk-toan-12-ket-noi-tri-thuc-c1783.html)).

Đề Toán 2026 thi ngày 11/6/2026, **giữ nguyên cấu trúc 2025**: 34 ý hỏi, 90 phút. Phần 1 gồm 12 câu ở mức nhận biết và thông hiểu. Phần 2 gồm 4 chùm đúng/sai, đi từ nhận biết tới vận dụng. Phần 3 gồm **6 câu trả lời ngắn, đều ở mức vận dụng**, nhiều bối cảnh thực tiễn. Đề "không xuất hiện những bài toán biến đổi phức tạp" nhưng đòi "chọn đúng mô hình giải" ([Nhân Dân](https://nhandan.vn/de-thi-toan-co-tinh-phan-hoa-ro-net-he-thong-cau-hoi-da-dang-ve-dang-thuc-va-cap-do-tu-duy-post968642.html)). Theo nhận định của giáo viên, hai câu trả lời ngắn về **đếm và xác suất tổ hợp** dùng để phân loại thí sinh 9–10 điểm ([VietnamPlus](https://www.vietnamplus.vn/giao-vien-nhan-dinh-de-toan-tpht-2026-khong-kho-pho-diem-du-kien-trong-khoang-6-65-diem-post1116029.vnp)). Năm 2025, điểm trung bình Toán là **4,78**, hơn 56% thí sinh dưới 5 ([Thanh Tra](https://thanhtra.com.vn/giao-duc-A6BAEB6CD/pho-diem-mon-toan-hon-56-thi-sinh-diem-duoi-trung-binh-02398ea56.html)). Nội dung đề "chủ yếu lớp 12, có một phần lớp 10 và 11". Tỉ lệ theo lớp chưa có văn bản Bộ, nên phòng ôn tạm dùng **70% lớp 12, 20% lớp 11, 10% lớp 10** và ghi rõ đây là giả định chỉnh được.

Chuyên đề học tập là phần tự chọn. Lớp 11 có phép biến hình, vẽ kĩ thuật, lí thuyết đồ thị. Lớp 12 có biến ngẫu nhiên rời rạc, tối ưu, và **toán tài chính** (lãi suất, thẻ tín dụng, vay nợ). Phần này chỉ làm khi con chọn.

### Ngữ văn: đọc theo thể loại, viết cho mục đích thật, thi bằng văn bản lạ

Ba bộ sách có chung một lõi tác phẩm, chỉ xếp học kì khác nhau. Lớp 11 có *Lời tiễn dặn*, *Trao duyên*, *Độc Tiểu Thanh kí*, *Vĩnh biệt Cửu Trùng Đài* và *Ai đã đặt tên cho dòng sông?* ở cả ba bộ ([VietJack KNTT 11](https://vietjack.com/soan-van-lop-11-kn/index.jsp); [CD 11](https://vietjack.com/soan-van-lop-11-cd/index.jsp); [CTST 11](https://vietjack.com/soan-van-lop-11-ct/index.jsp)). Lớp 12 có *Tuyên ngôn Độc lập* và *Đàn ghi ta của Lor-ca* ở cả ba bộ; *Số đỏ*, *Tây Tiến*, *Muối của rừng*, *Chuyện chức phán sự đền Tản Viên*, *Quan thanh tra* ở hai bộ ([KNTT 12](https://vietjack.com/soan-van-lop-12-kn/index.jsp); [CD 12](https://vietjack.com/soan-van-lop-12-cd/index.jsp); [CTST 12](https://vietjack.com/soan-van-lop-12-ct/index.jsp)).

Tác phẩm **xếp chéo lớp và chéo bộ** rất nhiều:
- *Vợ nhặt*, *Chí Phèo* nay ở lớp 11;
- *Lão Hạc*, *Hai đứa trẻ* ở lớp 12 (bộ CTST);
- *Văn tế nghĩa sĩ Cần Giuộc* ở lớp 11 (KNTT) hoặc lớp 12 (CD, CTST).

Vì vậy app **gắn bài theo thể loại và kĩ năng, không gắn tác phẩm vào lớp**.

Phần viết lớp 12 **giống nhau ở cả ba bộ**:
- nghị luận **so sánh, đánh giá hai tác phẩm**;
- nghị luận về một vấn đề của **tuổi trẻ**;
- **báo cáo kết quả bài tập dự án**;
- **thư trao đổi công việc**;
- **bài phát biểu trong lễ phát động một phong trào**;
- tranh biện.

Không bộ nào có "đơn xin việc" hay "thư xin học bổng". Nếu làm thì đặt ở Hướng nghiệp, không đặt ở Ngữ văn.

Đề thi Ngữ văn theo **QĐ 764/QĐ-BGDĐT** là tự luận 120 phút: Đọc hiểu 4 điểm, Viết 6 điểm ([Thư viện pháp luật](https://thuvienphapluat.vn/phap-luat/cau-truc-de-thi-mon-ngu-van-thpt-quoc-gia-2026-phan-doc-hieu-de-thi-mon-ngu-van-chiem-bao-nhieu-die-383383-259959.html)). Đề 2026 có ba phần ([Nhân Dân](https://nhandan.vn/ngu-van-thi-tot-nghiep-trung-hoc-pho-thong-nam-2026-tiep-tuc-nhung-no-luc-doi-moi-dem-toi-thach-thuc-va-co-hoi-cho-thi-sinh-post968554.html)):
- **Đọc hiểu:** 5 câu trên một văn bản nghị luận về công nghệ và AI, có câu hỏi **quan hệ giữa luận đề và luận điểm**;
- **Viết câu 1:** một **đoạn khoảng 200 chữ** nghị luận xã hội;
- **Viết câu 2:** một **bài khoảng 600 chữ** nghị luận văn học về *Những chiếc lá* của Nguyễn Đình Thi.

Hai năm 2025 và 2026 đổi chỗ nghị luận văn học và nghị luận xã hội giữa đoạn và bài. Vì thế con phải luyện **cả hai kiểu ở cả hai độ dài**. Chưa có văn bản nào công bố cấu trúc riêng cho 2027.

### Các môn khác: Lịch sử bắt buộc, môn tự chọn theo tổ hợp, AI đại trà

Kì thi 2026 diễn ra 10–12/6. Toán thi chiều 11/6. **Hai môn tự chọn thi chung buổi sáng 12/6, mỗi môn 50 phút**. Điểm công bố ngày 1/7/2026 ([Nhân Dân lịch thi](https://nhandan.vn/ocop/lich-thi-tot-nghiep-trung-hoc-pho-thong-nam-2026-post966695.html); [VTC](https://vtcnews.vn/lich-thi-tot-nghiep-thpt-2026-ar1008393.html)).

Mục lục KNTT có một số điểm app chưa theo kịp ([Vật lí 12](https://vietjack.com/vat-li-12-kn/index.jsp); [Hoá 12](https://vietjack.com/hoa-hoc-12-kn/index.jsp); [Sinh 11](https://vietjack.com/sinh-11-kn/index.jsp); [Sinh 12](https://vietjack.com/sinh-hoc-12-kn/index.jsp); [Lịch sử 12](https://vietjack.com/lich-su-12-kn/index.jsp)):
- Vật lí 11 có **điện thế, tụ điện**. Vật lí 12 có **định luật Charles**, và **không có chương mạch xoay chiều riêng**, chỉ có máy phát điện xoay chiều.
- Hoá 12 có **nhóm IIA, kim loại chuyển tiếp và phức chất**.
- Sinh 11 có **miễn dịch, tập tính, cân bằng nội môi**, không có sinh thái.
- Sinh 12 có **hoán vị gene**, công nghệ di truyền, di truyền y học.
- Lịch sử 12 có **Bài 9 "bảo vệ Tổ quốc từ sau 4/1975 đến nay"** và một chủ đề riêng về **đối ngoại**.

Tuyển sinh 2026 theo **TT 06/2026/TT-BGDĐT**, hiệu lực 15/2/2026. Các nguồn còn vênh nhau ở hai điểm:
- **số nguyện vọng:** Nhân Dân ghi tối đa **15** ([Nhân Dân](https://nhandan.vn/post-943412.html)), luatvietnam ghi **10** ([luatvietnam](https://luatvietnam.vn/linh-vuc-khac/thay-doi-trong-quy-che-tuyen-sinh-dai-hoc-2026-883-106928-article.html)), có lẽ trích bản dự thảo;
- **điều kiện điểm thi khi xét học bạ:** 15/30 theo Nhân Dân, 16,00 theo luatvietnam.

Các điểm hai nguồn khớp nhau: mỗi trường dùng tối đa 5 phương thức, điểm cộng tối đa 3/30, tổ hợp phải có Toán hoặc Văn với trọng số ít nhất 1/3. Trước khi app ghi bất kì con số nào, phải đọc toàn văn thông tư.

Về AI, **QĐ 3439 (15/12/2025) chỉ là khung thí điểm**. Khung chính thức là **QĐ 2422/QĐ-BGDĐT (18/8/2026)**, kèm CV 5588 hướng dẫn **triển khai đại trà từ năm học 2026–27**. Mục tiêu có tư duy phản biện, **kiểm chứng thông tin**, dùng AI an toàn và có trách nhiệm ([VietnamPlus](https://www.vietnamplus.vn/muc-tieu-giao-duc-tri-tue-nhan-tao-cho-hoc-sinh-tu-nam-hoc-2026-2027-post1135360.vnp); [Báo Đầu tư](https://baodautu.vn/tri-tue-nhan-tao-chinh-thuc-duoc-trien-khai-day-dai-tra-tu-nam-hoc-2026-2027-d678484.html)).

## Tuổi 16–18 học tốt khi đếm thay vì tính xác suất, tự xoay hình và ôn ít áp lực

**Bayes nên dạy bằng số đếm, và phải giữ người học ở dạng đếm suốt bài.** Trình bày bài toán Bayes bằng tần số tự nhiên ("1000 người, 18 người…") đưa tỉ lệ giải đúng lên **khoảng 24%, so với 4%** khi trình bày bằng xác suất (McDowell & Jacobs 2017, theo [Weber, Binder & Krauss 2018](https://pmc.ncbi.nlm.nih.gov/articles/PMC6194348/)). Cùng nghiên cứu đó cho thấy một điều quan trọng cho thiết kế:
- **49%** người nhận đề dạng tần số vẫn quay về tính bằng xác suất;
- một số người điền xác suất vào chính cây tần số;
- bài "heroin" đúng **61%** khi cả đề lẫn cách tính đều bằng tần số, chỉ **13%** khi cả hai đều bằng xác suất.

Vẽ cây thôi chưa đủ. Ô trong cây phải **chỉ nhận số nguyên** cho tới bước cuối. Bằng chứng này chủ yếu từ sinh viên, chưa có số riêng cho học sinh 17 tuổi Việt Nam.

**Kĩ năng không gian luyện được, và giữ được lâu.** Phân tích gộp 217 nghiên cứu cho hiệu ứng **g = 0,47**, bền theo thời gian và chuyển sang được bài chưa luyện ([Uttal và cs. 2013](https://pubmed.ncbi.nlm.nih.gov/22663761/)). Đây là căn cứ cho trò hình không gian để con tự xoay bằng tay, thay cho hình vẽ tĩnh trong sách.

**Ôn thi phải nhỏ và ít áp lực, vì áp lực làm học sinh né tự kiểm tra.** Có ba nguồn:
- Trong chương trình truy hồi ở lớp học, khoảng 1.400 học sinh THCS–THPT trả lời khảo sát: **72% nói bớt lo trước kiểm tra**. Đây là dữ liệu tự báo cáo, không phải thực nghiệm ([WUSTL](https://profiles.wustl.edu/en/publications/classroom-based-programs-of-retrieval-practice-reduce-middle-scho/)).
- Lo âu và mức độ quan trọng của bài thi làm học sinh **ít tự kiểm tra hơn** ([Educational Psychology Review 2024](https://link.springer.com/article/10.1007/s10648-023-09801-w)).
- Luyện xen kẽ cho **d = 0,83** trong một thử nghiệm ngẫu nhiên ([IES WWC](https://ies.ed.gov/ncee/wwc/Study/88770)).

Ba điều này cùng chỉ về một thiết kế: gói nhỏ, xen kẽ mạch, không điểm, không đồng hồ.

**Viết tốt lên khi có phản hồi theo tiêu chí. Máy dò AI thì hại nhiều hơn lợi.**
- Phản hồi tự động cho bài viết có hiệu quả trung bình **g = 0,55** (20 nghiên cứu, N = 2.828), nhưng dị biệt lớn ([Fleckenstein và cs. 2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC10351274/)).
- Dạy viết văn bản nghị luận có hiệu quả **g = 0,42**; riêng nhóm THPT **g = 0,30** ([Graham và cs. 2020, bảng TUM](https://www.clearinghouse.edu.tum.de/wp-content/uploads/2023/08/CHU_KR29_ENG_Table.pdf)).

App chạy offline, không có mô hình ngôn ngữ. Vì vậy "phản hồi" ở đây là bảng tự kiểm do app viết sẵn, bộ đếm chữ và danh sách "những ý nên có". Về AI viết, **bảy máy dò văn bản GPT gắn nhãn "do AI viết" cho 61,22% bài TOEFL** của người viết không phải bản ngữ. 97% số bài bị ít nhất một máy dò gắn nhãn. Tác giả khuyên không dùng máy dò trong giáo dục ([Liang và cs. 2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC10382961/)). Học sinh Việt Nam viết tiếng Việt không phải đối tượng của nghiên cứu này. Nhưng cơ chế gây sai (máy dò dựa vào độ khó đoán của câu chữ) đủ để app **không bao giờ chấm "đoạn này do AI viết"**.

**Lo âu thi cử là thật. Can thiệp chỉ có hiệu quả vừa phải, và app không phải nơi trị liệu.** Phân tích gộp về chánh niệm cho hiệu quả **−0,72**, nhưng khoảng tin cậy rất rộng (−1,38 → −0,05) ([PMC11238660](https://pmc.ncbi.nlm.nih.gov/articles/PMC11238660/)). Một tổng hợp chưa bình duyệt cho hiệu quả 0,22 SD ([ThinkIR](https://ir.library.louisville.edu/etd/4072)). Vì vậy thẻ "thở 1 phút trước giờ ôn" chỉ là tuỳ chọn, mặc định tắt.

**Ba bằng chứng cho các môn khác và hướng nghiệp:**
- **Tiến hoá:** quan niệm sai kiểu Lamarck ("luyện tập rồi truyền cho con") và mục đích luận ("vì cần nên mọc ra") là phổ biến, không phải ngoại lệ ([Harms & Reiss 2019](https://discovery.ucl.ac.uk/10079307/3/Reiss_Harms%20%26%20Reiss%202019%20The%20present%20state%20of%20evolution%20education.pdf); [Gregory 2009](https://link.springer.com/article/10.1007/s12052-009-0128-1)). Mô phỏng tiến hoá nên đưa đúng các quan niệm này làm phương án nhiễu.
- **Chọn nghề:** theo PISA 2022, **50% nữ và 44% nam chỉ mơ làm 1 trong 10 nghề**. Ở các nước có hệ thống học nghề mạnh, nguyện vọng đa dạng hơn ([OECD 2025](https://www.oecd.org/en/publications/2025/05/the-state-of-global-teenage-career-preparation_d07f17f8/full-report/component-6.html)). Vì thế "Ngả đường" phải **mở rộng** danh sách nghề, không thu hẹp.
- **Tìm trợ giúp tâm lí:** rào cản chính là kì thị, hiểu biết kém và muốn tự lo. Yếu tố giúp là trải nghiệm tốt trước đó và được người khác động viên ([Gulliver và cs. 2010](https://pmc.ncbi.nlm.nih.gov/articles/PMC3022639)). Lối tìm giúp cho tuổi 16+ nên **tôn trọng tự lập**: con tự chọn cách giúp mình trước, rồi mới tới danh sách người giúp.

Tôi chưa tìm được nghiên cứu thực nghiệm nào về dạy so sánh hai tác phẩm, viết thư hay bài phát biểu, hay đọc tiểu thuyết dài ở tuổi 16–18. Các đề xuất đó dựa trên chương trình và khung đề, không có số đo riêng.

## App mở tới lớp 12 nhưng chấm sai, in sai, dùng bài sách cũ và vẫn phạt

### Lỗi chung: không `'teen'`, không `why`, vẫn gọi "bé"

`startMath` (`math.js:1952–1956`) không truyền `gentle`. Vì thế khi con lớp 11–12 chọn sai, `core.js:880` gọi `sfx.bad(); Mascot.oops()`, và `grade.js:67` in "Chưa đúng, **bé** thử lại nhé!". Nhánh `'teen'` đã có ở `core.js:878–879` (không âm báo, hiện `target.why`), và Tiếng Anh đã dùng nhánh này (`english.js:2555`).

Ở các môn khác cũng vậy:
- Ngữ văn: `startViet` (`viet.js:1308–1311`) không truyền `gentle`.
- Khoa học: `science.js:3147` không truyền `gentle`.
- Kĩ năng sống: `lifeskills.js:509` in "Ồ, **bé** nghĩ lại xem nhé!".
- **Không câu Toán, Ngữ văn hay Khoa học lớp 11–12 nào có `why`**.

L10-0 đã lên kế hoạch viết điều kiện dạng `g >= 6`. V0l chỉ cần kiểm điều kiện đó phủ tới lớp 12, rồi viết `why` cho từng dạng.

Ba trò Đóng vai ở lớp 11–12 **giống hệt lớp 9**:
- rô-bốt dùng `'trans'` (`robot.js:24`), thêm đối xứng trục ở `:62`;
- bể cá dùng `'prob'`, tức xác suất lớp 8 (`aquarium.js:23`);
- cân dùng hệ hai ẩn `'sys'` (`balance.js:25`).

Chưa có trò nào cho hình không gian, đồ thị hay giải tích.

### Toán: hai lỗi chấm, bốn kiểu in sai, câu sai lớp và đáp án lộ qua độ dài

`MATH11` có 23 suất trên 10 hàm (`math.js:1683`). `MATH12` có 20 suất trên 7 hàm (`:1794`). Mỗi lớp có thêm 5 dạng cũ (`:1857–1873`). Bảng dưới là kết quả chạy node, mỗi bộ 30.000–200.000 lần.

| Vị trí | Lỗi | Tần suất |
|---|---|---|
| `math.js:1769–1770` (`g12Plane` k=5) | **Hai đáp án đúng.** Câu "d đi qua điểm nào": phương án `(a+x0+1, b+y0+2, c+z0+3)` nằm trên d khi (a; b; c) ∥ (1; 2; 3); phương án `(a,b,c)` nằm trên d khi (x₀; y₀; z₀) ∥ (a; b; c), mà code chỉ loại trường hợp bằng nhau. Câu "véc-tơ chỉ phương" có phương án cùng phương với u, và có phương án (0; 0; 0) | 0,28% câu "qua điểm"; 0,19% câu chỉ phương; véc-tơ 0 ở 0,26% |
| `:1762` (`g12Plane` k=0) | **Hai đáp án đúng**: phương án `(b,c,d)` cùng phương với (a; b; c), ví dụ "−3x + 3y − 3z + 3 = 0" | 0,09% |
| `:1769` | `P(v,p,u)` in "y = 0 + 4t" khi p = 0 | **29,7%** câu đường thẳng |
| `:1749` (`g12Int` k=0) | In "6x¹ + C" khi n = 2 | 3,5% câu `g12Int` |
| `:1857–1873` (dạng cũ) | Gạch nối làm dấu trừ ("d = -1", "A(-2; -1; 0)" ở `:1871`); "1x²", "−1x²", "+ 0x", "+ 0" (`:1861`, `:1872`); "(8x + 0) dx" (`:1865`); `:1858` chỉ thay "u13" lần đầu ở bản tiếng Anh | Mọi lần dạng cũ xuất hiện |
| `:1866–1872` (`MATH[12]`) | **Sai lớp**: "Gieo xúc xắc, xác suất ra mặt 6", "Tung 2 đồng xu" là bài lớp 6–10; min tam thức bậc hai (`:1872`) là bài lớp 10 | Cố định |
| `:1675` (`g11Prob` k=5) | Phần giải thích dùng tích r/t · (r − 1)/(t − 1), tức công thức xác suất có điều kiện của lớp 12. Lớp 11 nên dùng C(r, 2)/C(t, 2) | Cố định |
| `:1707` (`g12Max` k=2) | Hai dấu cách khi c = 0 | 903/16.675 câu |
| `g11Par` (`:1620–1632`), `g11Trig` (`:1535–1548`) | 3/4 và 3/5 số câu là câu cố định. **Đáp án dài hẳn so với ba phương án kia**: `g11Par` 36%, `g11Trig` 28%, `g12Max` 15%, `g12Plane` 11% | Gợi ý lộ đáp án |
| `:1752` | Câu thể tích khối tròn xoay chỉ có 2–3 đáp án khác nhau | Học thuộc được |

Phần kiểm chung đã qua: không có phương án trùng, không có NaN, không có đáp án nằm ngoài danh sách, cả hai ngôn ngữ. Tôi kiểm tay và thấy đúng hơn 25 dạng: góc nhân đôi, chu kì, cấp số, giới hạn, đạo hàm hàm hợp, góc SC với đáy, khoảng cách điểm–mặt phẳng, phương sai, tích phân, P(A|B), Bayes và một số dạng khác. **Phần sinh đề gần như không sai toán.** Rủi ro chính là hai đáp án đúng trong Oxyz, lỗi in và lời lẽ.

App còn thiếu nhiều phần chương trình.

**Lớp 11 còn thiếu:**
- lượng giác: tích ↔ tổng, phương trình dạng sin 2x = sin 3x, nghiệm gần đúng, dao động điều hoà;
- dãy số: hệ thức truy hồi;
- giới hạn hàm số: một phía và tại vô cực;
- đạo hàm: định nghĩa, viết phương trình tiếp tuyến bằng số;
- mũ–lôgarit: phương trình có điều kiện xác định, lãi kép, pH;
- hình không gian: góc nhị diện, khoảng cách hai đường chéo nhau, chóp cụt đều;
- thống kê: tính giá trị trung vị ghép nhóm;
- xác suất: sơ đồ cây.

**Lớp 12 còn thiếu:**
- **đọc bảng biến thiên và đồ thị**;
- hàm bậc ba tổng quát, phân thức bậc hai trên bậc nhất. `g12Mono`/`g12Max` chỉ dùng một họ hàm x³ − 3a²x, nên con có thể học thuộc mẫu mà không hiểu dấu của y′;
- nguyên hàm 1/cos²x và aˣ;
- diện tích giữa hai đường, thể tích theo S(x);
- mặt phẳng qua ba điểm, vị trí tương đối, các công thức góc;
- bảng 2×2 và cây tần số.

Cả hai lớp **chưa có chùm đúng/sai, chưa có câu tự điền số, chưa có hình**.

### Ngữ văn: một phần ba ô sách cũ, hai câu thơ còn bảo hộ, ba câu mỉa học sinh

`VIET[11]` (`viet.js:1206`) có 22 ô, trong đó **7 ô là bộ dùng chung theo SGK 2006 hoặc của lớp dưới**: `worksQ(11)`, `MODE`, `rhetQ`, `MAXIM`, `STYLE`, `ARGUE`, `MOVE`. `VIET[12]` (`:1207`) có 23 ô, trong đó **8 ô** là bộ dùng chung, kể cả **`worksQ(11)` chạy ở lớp 12**.

Điểm tốt: nhãn `VIET11_X` (`:1027`) và `VIET12_X` (`:1120`) khớp chương trình 2018 khá sát, gồm lỗi logic, ngôn ngữ trang trọng, sở hữu trí tuệ, truyền kì, hài kịch, so sánh hai tác phẩm, thư trao đổi công việc, bài phát biểu. **DOC11 và DOC12 toàn bộ là văn bản tự viết**, không chép đoạn nào của tác giả còn bảo hộ. Đây là phần tốt nhất của Ngữ văn trong app.

| Vị trí | Vấn đề | Sửa |
|---|---|---|
| `RHET:92` | "Nhớ sao lớp học i tờ…" (*Việt Bắc*, Tố Hữu, còn bảo hộ), không ghi tên, chạy ở lớp 11–12, đúng lúc CD 12 dạy *Việt Bắc*. `:89` "Mặt trời xuống biển như hòn lửa" (Huy Cận) cũng còn bảo hộ | Đưa vào danh sách đen |
| `STYLE:236` | "Sương chùng chình qua ngõ" (*Sang thu*, Hữu Thỉnh), không ghi tên, chạy ở ba lớp 10–12 | Đã có ở L10-0; test phải phủ lớp 11–12 |
| `GENRE:251` | *Ai đã đặt tên cho dòng sông?* → "Bút kí", trong khi "Tuỳ bút" có thể là phương án nhiễu. Ba bộ sách gọi khác nhau, nên đây là câu **hai đáp án đúng** | Đáp án "Kí", bỏ cả hai nhãn kia khỏi phương án |
| `rep11:1000` | "Trên đồng cạn, dưới đồng sâu" vừa là phép đối vừa lặp cấu trúc. "Bán anh em xa, mua láng giềng gần" cũng vậy: **hai đáp án đúng** | Bỏ khỏi nhóm "đối" hoặc thêm `why` nêu tiêu chí |
| `author11:1006` | "UNESCO vinh danh Nguyễn Du là danh nhân văn hoá thế giới" **có lẽ không chính xác**. Theo trí nhớ, năm 1965 Hội đồng Hoà bình thế giới tôn vinh ông, còn năm 2013 UNESCO đưa kỉ niệm 250 năm sinh vào danh sách kỉ niệm | Kiểm rồi sửa câu chữ, hoặc bỏ |
| `irony12:1087`, `:1088`, `:1093` | Dạy nói mỉa bằng cảnh **người lớn chế giễu học sinh**: cô mỉa học sinh đi muộn, mẹ mỉa con làm vỡ bình, "Bài kiểm tra được hai điểm, giỏi thật đấy!" | Đổi sang cảnh trung tính, hoặc câu *Số đỏ* có ghi tên Vũ Trọng Phụng (`:1086` đã có nhan đề *Hạnh phúc của một tang gia*) |
| `err11:996` | "Bạn Lan, học sinh giỏi nhất lớp em." là lời trẻ con | Câu bối cảnh THPT (câu lạc bộ, dự án) |
| `DOC12:1034` | "Theo số liệu của trung tâm dịch vụ việc làm tỉnh, cứ mười hồ sơ thì chỉ ba…" là **số liệu bịa trình bày như thật**, nằm trong bài dạy "người thật, việc thật" | Ghi "(đoạn tự viết minh hoạ, số liệu giả định)" hoặc hỏi "cần nguồn nào để tin?" |
| `DOC11:971–972` | Gợi *Vũ Như Tô* và *Văn tế nghĩa sĩ Cần Giuộc* mà không ghi | Thêm dòng "(gợi theo…)" |
| `author12:1100`, `:1103` | Câu "văn học là vũ khí" theo khung SGK 2006; *Vợ chồng A Phủ* không còn trong ba bộ 2018 | Thay bằng câu từ chính văn bản *Tuyên ngôn Độc lập* |
| `worksQ(11)`, `worksQ(12)` (`:128–132`) | 36 cặp "ai viết?" theo SGK 2006. Đề thi dùng ngữ liệu ngoài SGK nên loại câu này vô ích | Bỏ |
| `lantern.js:66`, `:92` | Lồng đèn lớp 11–12 hỏi tục ngữ lớp 4 và câu `RHET` còn bảo hộ | Dùng `err11`/`rep11`, `logic12`/`formal12` |

Bảng tác quyền dưới đây dùng quy tắc **đời tác giả + 50 năm, hết ngày 31/12**. Quyền đứng tên được bảo hộ vô thời hạn, và bản dịch được bảo hộ riêng ([LuatVietnam](https://luatvietnam.vn/tin-phap-luat/het-thoi-han-bao-ho-so-huu-tri-tue-thi-tac-pham-thuoc-ve-ai-230-30900-article.html)). Năm mất ghi theo trí nhớ. **Phải kiểm từng người trước khi trích**, nhất là Nguyễn Huy Tưởng.

| Nhóm | Tác giả, tác phẩm | App được làm gì |
|---|---|---|
| **Trích được, ghi tên** | Vũ Trọng Phụng (*Số đỏ*, phóng sự), Hàn Mặc Tử (*Đây thôn Vĩ Dạ*), Thạch Lam (*Hai đứa trẻ*), Nam Cao (*Chí Phèo*, *Lão Hạc*; chọn đoạn hợp `'teen'`, tránh đoạn đâm chém), Ngô Tất Tố (*Việc làng*), *Tuyên ngôn Độc lập* (nguyên văn tiếng Việt), văn học trung đại viết bằng chữ Nôm (*Trao duyên*, *Văn tế nghĩa sĩ Cần Giuộc*, *Bài ca ngất ngưởng*) | Trích nguyên văn bản phổ biến, ghi tên; không chép chú thích |
| **Cần kiểm trước** | Nguyễn Huy Tưởng (*Vĩnh biệt Cửu Trùng Đài*, có ở cả ba bộ; năm mất 1960 theo trí nhớ, nếu đúng thì hết hạn từ 2011); *Nhật kí Đặng Thuỳ Trâm* (công bố sau khi tác giả mất) | Chưa kiểm được thì kể lại bằng lời mới hoặc tóm tắt |
| **Chữ Hán, tiếng nước ngoài** | *Độc Tiểu Thanh kí*, *Cảm hoài*, thơ chữ Hán Hồ Chí Minh, Shakespeare, Gogol, Pu-skin, Lor-ca, Ta-go | Phiên âm kèm **dịch nghĩa do app tự viết**; không chép bản dịch có người dịch |
| **Không trích** | Kim Lân, Xuân Diệu, Nguyễn Tuân, Quang Dũng, Xuân Quỳnh, Lưu Quang Vũ, Nguyễn Minh Châu, Tố Hữu, Nguyễn Đình Thi, Huy Cận, Nguyễn Khải, Nguyễn Huy Thiệp, Hoàng Phủ Ngọc Tường, Thanh Thảo, Nguyễn Khoa Điềm | Chỉ tóm tắt bằng lời mới, ghi tên; test chặn câu nổi tiếng của *Tây Tiến*, *Việt Bắc*, *Sóng*, *Tràng giang*, *Vội vàng*, *Đất Nước* |
| **Cẩn thận vì app phát hành toàn cầu** | *Tôi có một giấc mơ* (M. L. King): theo luật Việt Nam đã hết hạn, nhưng ở Mỹ có thể còn bảo hộ | Chỉ tóm tắt và phân tích cấu trúc lặp |

### Khoa học và Kĩ năng sống: trộn mọi môn, tỉnh cũ, nhãn người thật bằng 0

`SCI[11]` gồm 7 hàm cũ (`science.js:904`) và 19 bank (`:2543–2803`). `SCI[12]` gồm 8 hàm cũ (`:905`) và 19 bank (`:2809–3072`). Các bank này **trộn đều mọi môn, không theo tổ hợp con chọn**.

**Lệch lớp, câu trùng, tên gọi cũ:**
- `ECO` (chuỗi thức ăn, nội dung lớp 8–9) nằm ở lớp 11, trong khi Sinh 11 không có sinh thái.
- `ORG` (`:872`) lặp ở cả lớp 11 và 12.
- `alkaneQ` (`:874`) dùng "**Ankan**", trong khi SGK dùng "**Alkane**".
- `dnaQ`/`mrnaQ` (`:885–891`) dùng "ADN/mARN", trong khi SGK dùng "DNA/mRNA".
- `:2823` gắn nhãn "dòng điện xoay chiều". Cần rà xem có câu mạch RLC kiểu SGK 2006 không.
- Câu gần trùng: `:2711` với `:2715` (11 nước Đông Nam Á, 11 thành viên ASEAN); `lifeskills.js:455` với `:473` (thức trắng đêm học).

**Thiếu so với mục lục KNTT** (số câu có từ khoá):

| Môn | Từ khoá thiếu |
|---|---|
| Vật lí 11 | "điện thế": 0 câu |
| Vật lí 12 | "Charles": 0 câu |
| Hoá 11 | "Ka": 0 câu |
| Hoá 12 | "IIA", "chuyển tiếp", "phức chất": 0 câu |
| Sinh 11 | "tập tính", "cân bằng nội môi": 0 câu |
| Sinh 12 | "hoán vị": 0 câu |
| Lịch sử 12 | Bài 9 và đối ngoại trước 1975: 0 câu (vùng nhạy cảm, chủ dự án duyệt trước khi thêm) |

**Địa danh theo 34 tỉnh, thành** (sau NQ 202/2025; Hoàng Sa thuộc Đà Nẵng, Trường Sa thuộc Khánh Hòa):
- `:2991` hỏi về "Ninh Thuận, Bình Thuận". Hai tỉnh này đã nhập vào Khánh Hòa và Lâm Đồng.
- `:2948` trả lời "Bến Tre". Giữ tên lịch sử, thêm "(nay thuộc tỉnh Vĩnh Long)".
- `:2686` có phương án nhiễu "63 tỉnh thành". Nên đổi sang "34 tỉnh, thành".

Nguồn của ba điểm trên là `reports/Kiểm chứng điểm còn mở.md` mục 2.

**Người thật chưa có nhãn 👤** (gắn cả cho phương án nhiễu):
- `:2660` Lê-nin;
- `:2670–2686` Ngô Quyền, Lý Thường Kiệt, Lê Lợi, Nguyễn Huệ, Hai Bà Trưng, Hồ Quý Ly, Lê Thánh Tông, Minh Mạng;
- `:2829` Faraday;
- `:2895` Mendel;
- `:2903` Darwin;
- `:2945` Võ Nguyên Giáp (mất 2013);
- `:2960–2965` Chủ tịch Hồ Chí Minh.

**Không thấy người còn sống.** Câu UNESCO ở `:2964` cần thống nhất câu chữ với nghị quyết gốc.

**Phương án nhiễu vô lí:**
- `:2747` "Bằng 0";
- `:2956` "Đổi mới thể thao / trang phục";
- `:3032` "Máy in tự in";
- `:3041` "Thợ mộc / Đầu bếp / Thợ may" làm nhiễu cho câu về nghề CNTT. Câu này **ngầm coi nghề tay chân là kém**, trái hẳn mục tiêu mở rộng nghề.

**Kĩ năng sống** (`lifeskills.js`):
- `:471` đưa **111** cho học sinh lớp 11, trong khi 111 nhận cuộc gọi của trẻ **dưới 16 tuổi**.
- `:457` nói tuyệt đối "cờ bạc là vi phạm pháp luật". Thật ra cá cược hợp pháp dành cho người **đủ 21 tuổi**.
- `:480` gọi bầu cử là "quyền và nghĩa vụ". Theo hiểu biết chung, Hiến pháp ghi đây là **quyền**, nhưng phải đọc văn bản sau lần sửa đổi 2025 rồi mới sửa.
- `:463` nói về rượu bia mà chưa nêu luật: Luật 44/2019 Điều 5 **cấm người chưa đủ 18 tuổi uống rượu, bia** ([Công báo](https://congbaocdn.chinhphu.vn/CongBaoCP/VanBan/2019/6/29251/27285-1-2019559-56044-2019-qh14.pdf)).

## Ôn tốt nghiệp êm: gói nhỏ cho Toán, văn bản lạ dưới gốc đa cho Văn

### "Ôn tốt nghiệp nhẹ nhàng" (Toán)

Chế độ này giữ đúng **hình thức** đề và bỏ **cơ chế thi**. Mỗi buổi con chọn một gói:
- **"Gói nhỏ"** khoảng 10 phút: 3 câu chọn, 1 chùm đúng/sai, 1–2 câu tự điền số. Tỉ lệ này là bản thu nhỏ của 12 : 4 : 6 trong đề thật.
- **"Chỉ chùm Đ/S"**.
- **"Chỉ bài có bối cảnh"**.

Xong gói thì có màn chào kết, **không tự mở gói tiếp** (giống Thẻ học, QUY-TAC §5b).

Cách chọn câu:
- tạm dùng 70% lớp 12, 20% lớp 11, 10% lớp 10;
- **không để hai câu liền cùng chủ đề**;
- ý nào sai thì quay lại sau 1, 3, 7 ngày, tính **theo từng ý** của chùm, không theo cả chùm;
- mạch nào con đánh dấu "chưa chắc" thì tăng nhẹ.

**Chùm đúng/sai** theo quy tắc L10-2:
- mỗi chùm có ít nhất 1 ý Đ và 1 ý S;
- các ý xếp từ dễ tới khó, như đề thật;
- ý đúng khoá lại với dấu ✓ nhẹ; ý sai hiện `why` của riêng ý đó và cho chọn lại;
- kết thúc bằng "Cả 4 ý đã rõ", **không hiện "3/4"**.

**Câu tự điền số:**
- dùng bàn phím số của app, không bật bàn phím iPad;
- đề luôn ghi cách làm tròn;
- app so khớp theo giá trị; nhập đúng mà chưa làm tròn thì nhắc, không tính sai;
- gợi ý ba nấc: cách nghĩ, bước đầu, bàn tay chỉ phím đầu tiên.

**Bài nhiều bước** của Phần 3 chia thành 2–3 bước, con mở dần ("Xem bước 1"). Mở bước không bị trừ gì.

**Lời lẽ:** không dùng "đề thi thử", "điểm dự kiến", "còn X ngày". Dùng câu như "Hôm nay ôn: đạo hàm · Oxyz · xác suất". Trang bố mẹ chỉ hiện các mạch đã ôn và mạch hay nhầm, không xếp hạng, không chuỗi ngày. Có một tuỳ chọn "tự ước lượng thời gian", mặc định tắt và không lưu. **Tuỳ chọn này cần anh/chị duyệt**, vì nó chạm quy tắc "không đồng hồ".

### Phòng ôn và "Ôn tốt nghiệp dưới gốc đa" (Ngữ văn)

**Phòng ôn tốt nghiệp** chỉ lấy câu của **Toán, Văn và 2 môn con chọn** trong "Tổ hợp của em" (L10-1). Hai môn tự chọn dùng ba định dạng giống Toán. Phòng có thẻ "lịch thi năm nay" ghi ngày thi chính thức kèm nguồn, cập nhật mỗi năm. Bạn đồng hành nhắc "một kì thi không quyết định cả cuộc đời", giống `lifeskills.js:488`.

**"Ôn tốt nghiệp dưới gốc đa"** đặt trong vỏ thư viện dưới gốc đa sẵn có. Mỗi buổi gồm:
- **Đọc:** một văn bản lạ và 5 câu (2 nhận biết, 2 thông hiểu, 1 vận dụng), có câu "luận đề – luận điểm" như đề 2026. Văn bản là đoạn **tự viết** cùng độ khó, thuộc một trong năm thể (nghị luận, thông tin, truyện, thơ, kí), hoặc đoạn **đã hết hạn có ghi tên**. App không chép đề thật.
- **Câu trả lời mở:** con gõ hoặc nói câu trả lời, rồi mở **"những ý nên có"** và tự đánh dấu ý mình đã có. Không chấm đúng/sai.
- **Viết:** con chọn đoạn khoảng 200 chữ hoặc bài khoảng 600 chữ, cả nghị luận xã hội lẫn nghị luận văn học, dùng xưởng dàn ý của L9-2. Bộ đếm chữ hiện "đã khoảng 180 chữ", không tô đỏ, không cảnh báo.
- **Thời gian:** mặc định không đồng hồ. Bố mẹ có thể bật "nhịp 120 phút". Chế độ này chỉ gợi ý cách chia thời gian, không đếm ngược, không khoá bài.
- **Thẻ "trước giờ ôn"** (tuỳ chọn, mặc định tắt): thở 1 phút và một câu đánh giá lại cảm xúc.
- Không để hai buổi liền cùng thể loại. Tiến bộ chỉ hiện ở trang bố mẹ.

## Hình không gian tự xoay và cây tần số: hai trò chương trình gọi tên đích danh

### `space3d.js`: canvas 2D, kéo để xoay, cạnh khuất nét đứt, chạm đỉnh trước rồi mới tính

Chương trình yêu cầu "vẽ được hình biểu diễn của một số hình khối đơn giản", và ở phòng máy lớp 12 là "biểu thị điểm, vectơ… trong hệ trục toạ độ Oxyz" ([CT Toán 2018](https://drive.google.com/file/d/10F2hooCnpp9EuiEOIVIz0zI0-59pupdM/view)). Trò này không cần WebGL hay three.js. Khoảng 150 dòng canvas 2D là đủ.

**Dữ liệu và cách vẽ:**
- Mỗi hình là danh sách đỉnh có tên (S, A, B, C, D, A′…) kèm toạ độ 3D, cạnh và mặt.
- Mẫu dựng sẵn: tứ diện, chóp có SA ⊥ đáy, chóp đều, lăng trụ, hộp, lập phương, chóp cụt đều, hệ trục Oxyz.
- Hình xoay theo góc ngang và góc dọc, rồi chiếu xuống mặt phẳng. **Cạnh khuất vẽ nét đứt** theo quy ước SGK: cạnh chỉ thuộc các mặt quay ra sau là cạnh khuất. Cách xét pháp tuyến này chỉ đúng với khối lồi, mà mọi hình trong chương trình đều lồi.
- Nhãn đỉnh đặt lệch ra ngoài tâm hình. Nét vẽ theo DPR, đúng QUY-TAC §3.

**Tương tác:**
- Kéo một ngón để xoay (`touch-action:none`), có quán tính nhẹ.
- Nút **"Góc nhìn của sách"** đưa hình về góc nhìn kiểu chiếu song song.
- **Câu hỏi bắt đầu bằng chạm đỉnh**: "Chạm vào hình chiếu của S trên (ABCD)", "Chọn góc giữa SC và đáy: ∠SCA, ∠SCB hay ∠CSA", "Chạm hai điểm chung của (SAB) và (SCD)". App chấm bằng tên đỉnh, không so điểm ảnh. Sau đó mới tới câu tính số.
- Với câu góc và khoảng cách, tam giác vuông cần dùng tách ra hình phẳng bên cạnh.

**Hiệu năng:** chỉ vẽ lại khi đang kéo hoặc đang có quán tính. Mỗi hình dưới 30 cạnh. Tắt chuyển động khi bật "giảm chuyển động".

**Oxyz lớp 12:** trục có mũi tên, lưới mờ trên mặt (Oxy). Mặt phẳng là hình bình hành. Mặt cầu là hình tròn có đường xích đạo nét đứt.

### Cây tần số cho Bayes: gốc 1000, bảng 2×2 đặt cạnh cây

Ví dụ tự viết: "1000 sản phẩm: 600 của dây chuyền I, 400 của dây chuyền II; dây chuyền I lỗi 3%, dây chuyền II lỗi 4%." Con đi qua bốn bước:
1. Kéo 600 và 400 vào tầng 1.
2. Điền 18 và 16 vào tầng 2, với gợi ý "3% của 600 là bao nhiêu sản phẩm?".
3. Trả lời "Có tất cả bao nhiêu sản phẩm lỗi?" (34, tức xác suất toàn phần 3,4%).
4. Trả lời "Trong 34 sản phẩm lỗi, bao nhiêu của dây chuyền I?" (18/34 ≈ 0,53, câu tự điền số).

Thiết kế dựa trên bằng chứng "sợ tần số" ở phần trên:
- **Ở bước 1–3, ô chỉ nhận số nguyên.**
- Gốc 1000 với tỉ lệ là bội của 10 bảo đảm mọi nhánh ra số nguyên.
- **Bảng 2×2 đặt cạnh cây**: chạm một ô của bảng thì nhánh tương ứng sáng lên, để con thấy hai cách trình bày là một.
- Phương án nhiễu nhắm đúng lỗi bỏ qua tỉ lệ nền: 3/(3 + 4) (đã có `fr(e1, e1+e2)` ở `math.js:1786`), 0,6 (tỉ lệ nền), và 0,03 (nhầm P(A|B) với P(B|A)).
- `why` gợi cách nghĩ: "Ta đã biết sản phẩm bị lỗi, vậy chỉ đếm trong nhóm lỗi."
- Nút tuỳ chọn "xem dạng công thức" nối sang ký hiệu của SGK.

Bối cảnh mặc định là bối cảnh trung tính: kiểm tra chất lượng, lọc thư rác, dự báo mưa. **Bối cảnh xét nghiệm y tế (dương tính giả) rất giàu ý nghĩa nhưng nhạy cảm, nên chờ anh/chị duyệt.**

## "Ngả đường sau lớp 12" và "Tuổi 18": mở rộng lựa chọn, thẻ nào cũng ghi luật

### "Ngả đường sau lớp 12" (Hướng nghiệp 12)

Trò có bốn lối: **đại học; cao đẳng hoặc trung cấp nghề; đi làm; đi làm rồi học tiếp**. Mỗi lối có ba thẻ tự viết: "một ngày làm việc", "con đường học", "người trong nghề nói gì". Mỗi lần mở, trò chen thêm **một nghề ít được biết tới**, nhất là nghề kĩ thuật và nông nghiệp công nghệ cao. Căn cứ là dữ liệu OECD: nguyện vọng của học sinh dồn vào 10 nghề.

**Thẻ cùng bố mẹ:**
- "Con thích làm việc với người, với máy, với số liệu hay với cây và con vật?"
- "Đi cùng con tới một nơi làm việc."

App không lưu câu trả lời.

**Thẻ nguyện vọng** nói về thứ tự ưu tiên và phương án dự phòng (`lifeskills.js:472`). Số nguyện vọng tối đa **chỉ ghi sau khi đọc toàn văn TT 06/2026**. App **không dùng mã Holland, không tính điểm chuẩn, không dự đoán đỗ trượt**.

**Thẻ chống lừa:** không ai được thu tiền "lo suất", "giữ chỗ" (đã có ở `:475`), và học bổng thật không thu phí.

### "Tuổi 18 — quyền và trách nhiệm"

Thẻ nào cũng ghi văn bản luật, giọng trung tính. Hiến pháp ghi là "Hiến pháp 2013 (sửa đổi, bổ sung năm 2025)".

| Thẻ | Nội dung | Căn cứ | Trạng thái |
|---|---|---|---|
| Nghĩa vụ quân sự | Nam **đủ 17 tuổi trong năm** đăng kí lần đầu, đăng kí tập trung vào tháng 4 | Luật NVQS 2015 Điều 16, sửa bởi Luật 98/2025 ([thuvienphapluat](https://thuvienphapluat.vn/hoi-dap-phap-luat/dang-ky-nghia-vu-quan-su-tuoi-17-co-kham-khong-138035712.html); [Luật 98/2025](https://cdn.thuvienphapluat.vn/uploads/tintuc/2025/07/08/Lu%E1%BA%ADt-98-2025-QH15.pdf)) | Đã kiểm qua nguồn tư vấn; **chưa đọc toàn văn**; nơi đăng kí sau khi bỏ cấp huyện cần kiểm; **chủ dự án duyệt** |
| Hợp đồng, giao dịch | Từ đủ 15 đến dưới 18 tuổi: tự xác lập phần lớn giao dịch, trừ bất động sản, động sản phải đăng kí và giao dịch luật yêu cầu người đại diện đồng ý. Từ 18 tuổi là người thành niên | BLDS 2015 Điều 20–21 ([hethongphapluat](https://hethongphapluat.com/bo-luat-dan-su-2015/khoan-2-dieu-21)) | Đã kiểm |
| Tài khoản ngân hàng | Từ đủ 15 đến dưới 18 tuổi **không mở tài khoản thanh toán online**, phải mở tại quầy; không cho thuê, bán tài khoản (`:459`) | TT 17/2024/TT-NHNN Điều 16 ([luatvietnam](https://luatvietnam.vn/tin-van-ban-moi/3-truong-hop-khong-duoc-mo-tai-khoan-thanh-toan-online-tu-01-10-2024-186-98469-article.html)) | Đã kiểm; TT 25/2025 có sửa phần này không thì chưa rõ |
| Rượu bia | Dưới 18 tuổi không uống; người bán không được bán, cung cấp | Luật 44/2019 Điều 5 ([Công báo](https://congbaocdn.chinhphu.vn/CongBaoCP/VanBan/2019/6/29251/27285-1-2019559-56044-2019-qh14.pdf)) | Đã kiểm |
| Lái xe | Xe gắn máy từ đủ 16 tuổi; **A1 từ đủ 18 tuổi** | Luật 36/2024 Điều 59 | Đã kiểm (báo cáo lớp 10) |
| Cá cược | Dưới 21 tuổi không được cá cược dưới mọi hình thức | `reports/Kiểm chứng điểm còn mở.md` mục 6 | Đã kiểm; **chủ dự án duyệt** (nhóm tiền) |
| Đồng thuận | Người đủ 18 tuổi giao cấu với người từ đủ 13 đến dưới 16 tuổi là phạm tội **dù "tự nguyện"**; "không" nghĩa là không | BLHS Điều 145 ([luatminhkhue](https://luatminhkhue.vn/giao-cau-voi-tre-em-duoi-16-tuoi-tu-nguyen-thi-co-pham-toi-.aspx)) | Đã kiểm; **chủ dự án duyệt** |
| Bầu cử | Đủ 18 tuổi bầu cử, đủ 21 tuổi ứng cử | Hiến pháp Điều 27 | **Chưa kiểm** văn bản sau lần sửa đổi 2025 |
| Kết hôn | Nam từ đủ 20, nữ từ đủ 18 tuổi | Luật HN&GĐ 2014 Điều 8 | **Chưa kiểm** trong đợt này |
| Hiến máu, tuổi nhập ngũ | Mốc tuổi | — | **Chưa kiểm** |
| Khi cần giúp | 16+: người lớn tin cậy, tư vấn học đường, cơ sở y tế, 115 khi nguy cấp; dưới 16: 111; có thể thêm Ngày Mai 096 306 1414 ([Find A Helpline](https://findahelpline.com/organizations/ngay-mai)) | `reports/Kiểm chứng điểm còn mở.md` mục 5 | **Chủ dự án duyệt**, nhất là việc đưa số của tổ chức phi lợi nhuận; **không dùng 1900 1267** |

## Một bản sửa V0l rồi mười tám đợt xây mới sau L10-14

**V0l gộp L11-0 và L12-0, nối ngay sau V0k**, với một commit và một test riêng. Thứ tự này bắt buộc vì ba lí do:
- `grade.js:50` kéo khoảng 1/6 câu từ lớp dưới, nên lớp 11 gặp câu lớp 10 và lớp 12 gặp câu lớp 11;
- V0l dùng lại hàm dấu trừ và hàm làm tròn chung (V0a), `o7` đã xáo và danh sách đen tác quyền (V0j);
- V0l dùng lại điều kiện `g >= 6` của L10-0.

Nếu diff quá lớn, có thể tách thành **V0l** (Toán, Khoa học, Kĩ năng sống) và **V0m** (Ngữ văn). Nội dung không đổi.

Phần xây mới đi **theo lớp**: L11 xong rồi mới tới L12. Phần này cần các mảnh hạ tầng sau:
- "Tổ hợp của em" (L10-1);
- chùm đúng/sai và câu tự điền số trong `formats.js` (L10-2);
- bộ trộn ôn (L10-3, L9-1);
- `plane.js` (L8/L9/L10-9);
- khung bài nhiều bước (L9-10);
- xưởng dàn ý (L9-2);
- Phòng báo cáo (L10-6).

`space3d.js` làm ở L11-3 để lớp 12 dùng lại cho Oxyz.

| Đợt | Đi sau | Nội dung chính | Thế giới | Cỡ |
|---|---|---|---|---|
| **L11-0 + L12-0 (V0l)** | V0k | `'teen'`/`why` cho Toán, Ngữ văn, Khoa học, Kĩ năng sống lớp 11–12; sửa Oxyz hai đáp án, in sai, dạng cũ, câu sai lớp; Ngữ văn bỏ bộ sách cũ, danh sách đen, `GENRE:251`, `rep11`, `irony12`, UNESCO; Khoa học ECO/ORG/tên gọi/tỉnh cũ/👤/nhiễu; 111, cờ bạc, bầu cử; test `grade11-12-l0` | — | Vừa |
| **L11-1** | L10-14 | Mở "Tổ hợp của em", hai định dạng đề và bộ trộn ôn cho lớp 11–12 (cấu hình, không xây mới) | Hồ sơ, 🏪 | Nhỏ |
| **L11-2** | L11-1 | Toán 11 HK1: phương trình lượng giác vận dụng, kéo điểm trên đường tròn lượng giác, tích ↔ tổng (chuyển công thức thuộc lòng sang chùm Đ/S), dãy truy hồi và cấp số có bối cảnh, giới hạn hàm số kiểu "thấy giới hạn" bằng bảng giá trị | 🏪 | Lớn |
| **L11-3** | L11-2 | `space3d.js` và hình không gian 11: song song, giao tuyến chạm hai điểm, góc giữa SC và đáy, góc nhị diện, khoảng cách hai đường chéo nhau, chóp cụt đều | 🏪 | Lớn |
| **L11-4** | L11-3 | Toán 11 HK2: mũ–lôgarit thực tiễn (lãi kép, pH, loại nghiệm theo điều kiện), đạo hàm bằng định nghĩa qua bảng số, tiếp tuyến bằng số, gia tốc từ đồ thị, trung vị/tứ phân vị ghép nhóm, sơ đồ cây; bể cá lớp 11 "bắt hai con" | 🏪, 🐠 | Lớn |
| **L11-5** | L11-4 | Ngữ văn 11 (a): Phòng đọc truyện với đoạn Nam Cao, Thạch Lam có ghi tên; Kính điểm nhìn; thơ cấu tứ (Hàn Mặc Tử); Tiếng Việt thành bài sửa câu và tác dụng; Xưởng nghị luận xã hội (đề AI và người trẻ) | 🌳 | Lớn |
| **L11-6** | L11-5 | Ngữ văn 11 (b): Bàn Nguyễn Du (*Trao duyên* nguyên văn, *Độc Tiểu Thanh kí* tự dịch), truyện thơ dân gian kể lại, Bàn bi kịch (lời thoại *Vũ Như Tô* sau khi kiểm năm mất; Hamlet tự dịch; đọc vai bằng TTS), báo cáo nghiên cứu | 🌳 | Lớn |
| **L11-7** | L11-6 | Lịch sử 11 (bắt buộc) "Ba cuộc cải cách": sử liệu tự viết có ghi nguồn gốc, 👤, không chân dung; chủ nghĩa thực dân ở Đông Nam Á | 🌾 | Vừa |
| **L11-8** | L11-7 | Mô phỏng môn tự chọn 11: "Con lắc và lò xo" (có cộng hưởng), "Bể sóng", "Bản đồ điện trường" (điện thế, tụ điện), "Cân bằng dịch chuyển", "Cơ thể là một hệ" (tập tính, miễn dịch, cân bằng nội môi); "Lãi chồng lãi" tuỳ chọn (**chủ dự án duyệt**) | Viện | Lớn |
| **L12-1** | L11-8 | Toán 12: bảng biến thiên (HTML/CSS) và đồ thị trên `plane.js`, ba họ hàm, tâm đối xứng, tối ưu thực tiễn nhiều bước | 🏪 | Lớn |
| **L12-2** | L12-1 | Tích phân ứng dụng (diện tích giữa hai đường, thể tích theo S(x), quãng đường từ đồ thị vận tốc, bảng nguyên hàm có 1/cos²x và aˣ); Oxyz đầy đủ trên `space3d.js` | 🏪 | Lớn |
| **L12-3** | L12-2 | Cây tần số và bảng 2×2 cho Bayes (bối cảnh trung tính; y tế chờ duyệt), phân tán ghép nhóm có Q₁ và Q₃; bể cá lớp 12 dùng cây tần số | 🏪, 🐠 | Vừa |
| **L12-4** | L12-3 | "Ôn tốt nghiệp nhẹ nhàng" (Toán, gói nhỏ) và Phòng ôn tốt nghiệp chỉ gồm Toán, Văn và 2 môn chọn, kèm thẻ lịch thi | 🏪 | Vừa |
| **L12-5** | L12-4 | Ngữ văn 12 (a): Phòng tiểu thuyết và tiếng cười (*Số đỏ*; nói mỉa lấy từ văn bản thật), Bàn *Tuyên ngôn Độc lập* (luận đề – luận điểm), Bàn so sánh hai tác phẩm (chỉ ghép các cặp đã hết hạn), truyền kì và điển cố | 🌳 | Lớn |
| **L12-6** | L12-5 | Ngữ văn 12 (b): Xưởng viết cho mục đích thật (thư trao đổi công việc, bài phát biểu phát động quay trong 🎬 Studio, báo cáo dự án), Bàn tranh biện, Góc AI và sự trung thực (không máy dò) | 🌳, 🎬 | Lớn |
| **L12-7** | L12-6 | "Ôn tốt nghiệp dưới gốc đa": văn bản lạ tự viết, 5 câu ba mức, đoạn 200 chữ và bài 600 chữ, "những ý nên có", nhịp 120 phút tuỳ chọn | 🌳 | Vừa |
| **L12-8** | L12-7 | Mô phỏng môn tự chọn 12: "Quần thể bướm" (nhiễu Lamarck, mục đích luận), "Phả hệ" (hoán vị gene), "Xi-lanh khí" (Boyle, Charles), "Bàn kim loại" (nhóm IIA, kim loại chuyển tiếp, phức chất); trò AI chạy trong máy theo QĐ 2422 | Viện | Lớn |
| **L12-9** | L12-8 | "Ngả đường sau lớp 12" (sau khi đọc toàn văn TT 06/2026) | Xưởng 🔧 | Vừa |
| **L12-10** | L12-9 | "Tuổi 18 — quyền và trách nhiệm" (**chủ dự án duyệt**; chỉ các thẻ đã kiểm) | Góc Bình tĩnh | Vừa |

Lịch sử 12 Bài 9 (sau 1975) và đối ngoại thời chiến **không nằm trong bảng**. Chỉ thêm khi anh/chị duyệt, và nếu thêm thì không nêu thương vong, không có người còn sống. GDQP-AN giữ quyết định của lớp 10: chỉ phần an toàn hoặc không làm.

### V0l: danh sách sửa

**Toán (`js/math.js`, `js/grade.js`).**
- `startMath` (`:1952`): kiểm `gentle` trả `'teen'` cho lớp 11–12. Viết `why` cho từng dạng, gợi cách nghĩ mà không lộ đáp án. Ví dụ: "Cơ số nhỏ hơn 1 thì bất phương trình đổi chiều"; "Dấu của y′ cho biết hàm tăng hay giảm"; "Chia tử và mẫu cho luỹ thừa cao nhất của n"; "Thử xem véc-tơ này có phải k lần véc-tơ kia không"; "Đã biết điều kiện nào? Chỉ đếm trong nhóm đó". `grade.js:67` bỏ chữ "bé".
- `:1769–1770`: loại phương án (a; b; c) khi (x₀; y₀; z₀) ∥ (a; b; c), kể cả trường hợp gốc toạ độ. Loại phương án `+1, +2, +3` khi (a; b; c) ∥ (1; 2; 3). Câu véc-tơ chỉ phương lọc mọi phương án cùng phương với u (tích có hướng bằng 0) và véc-tơ 0. `P(v,p,u)` in "y = 4t" khi p = 0.
- `:1762`: lọc phương án cùng phương với (a; b; c) bằng một hàm `par3` dùng chung.
- `:1749`: in "6x + C" khi n = 2. `:1707`: bỏ dấu cách thừa.
- Dạng cũ `:1857–1873`: dùng hàm dấu trừ chung; bỏ "1x²", "+ 0x", "+ 0" bằng các hàm định dạng sẵn có (`cf11`, `tx8`, `sg8`); `:1858` dùng `.replace(/u(\d+)/g, …)`.
- `MATH[12]` `:1866–1869`, `:1872`: bỏ câu xác suất lớp 6–10 và câu min tam thức. Thay bằng "xác suất có điều kiện từ bảng 2×2" (số nguyên) và "GTNN trên đoạn của hàm bậc ba".
- `:1675`: giải thích bằng C(r, 2)/C(t, 2).
- `g11Par`, `g11Trig`: viết phương án nhiễu dài tương đương đáp án. Tăng phần số ngẫu nhiên của `g11Par`, ví dụ "M, N là trung điểm, MN = ½·BC = ?". `g11Stat` thêm dạng tính trung vị ghép nhóm, đã kiểm tay: nhóm [10; 20): 3, [20; 30): 5, [30; 40): 2 cho Mₑ = 24.
- `:1752`: thêm b ∈ {1…5} và các hàm y = 2x, y = √(2x) để có nhiều đáp án hơn.

**Ngữ văn (`js/viet.js`, `js/lantern.js`).**
- Viết `why` cho mọi ô `VIET11_X`, `VIET12_X`. Ví dụ `err11`: "Thử bỏ chữ đứng đầu câu: còn lại ai là người làm việc ấy?". `logic12`: "Hai vế này có thật là nguyên nhân và kết quả không?". `irony12`: "Lời nói và sự thật có khớp nhau không?".
- `VIET[11]` (`:1206`) bỏ `worksQ(11)`, `MODE`, `MAXIM`, `STYLE`, `ARGUE`; chuyển `MOVE` sang lớp 12; thêm `GENRE11` (nhận thể loại từ đoạn trích) và `ARGUE11` (luận đề, luận điểm, lí lẽ, bằng chứng).
- `VIET[12]` (`:1207`) bỏ `worksQ(12)`, **`worksQ(11)`**, `MODE`, `STYLE`, `ARGUE`, `GENRE` dùng chung; giữ một ô `MOVE` cho phần "hệ thống hoá văn học"; thêm `GENRE12`. Câu "So sánh" của `ARGUE` (`:246`) chuyển sang bộ so sánh hai tác phẩm.
- `RHET:89`, `:92`: đưa vào danh sách đen "hòn lửa", "i tờ", "Áo nâu liền với áo xanh", "Bàn tay ta làm nên tất cả". Test `STYLE:236` ở cả lớp 11 và 12.
- `GENRE:251`, `rep11:1000`, `irony12:1087/1088/1093`, `err11:996`, `author11:1006` (sau khi kiểm), `author12:1100/1102/1103`: sửa như bảng ở phần trên. Chuyển `author11:1008–1009` (Nguyễn Khuyến, Hồ Xuân Hương) về lớp 10.
- DOC11:971–972: thêm dòng "(gợi theo…)". DOC12:1034: ghi rõ số liệu giả định. DOC12:1035: thêm câu có trích nguyên văn đoạn mở đầu *Tuyên ngôn Độc lập*, ghi tên Hồ Chí Minh.
- `formal12`: thêm 2 câu về ghi rõ phần nào AI gợi ý khi viết. `write12`: thay các nhiễu lộ; thêm `VIET_TASKS[12]` dạng `order` cho thư trao đổi công việc, bài phát biểu và các bước so sánh hai tác phẩm.
- `lantern.js:66`, `:92`: lớp ≥ 11 dùng `err11`/`rep11`, lớp 12 dùng `logic12`/`formal12`.

**Khoa học và Kĩ năng sống (`js/science.js`, `js/lifeskills.js`).**
- `gentle` cho `science.js:3147` và `lifeskills.js:497–510` phủ lớp 11–12. Bỏ "bé" ở `:509`.
- `:904`: bỏ `ECO` khỏi `SCI[11]`. Tách `ORG` thành `ORG11` và `ORG12`. `:874` đổi "Ankan" thành "Alkane". `:885–891` đổi sang DNA/mRNA; kí hiệu X hay C thì kiểm SGK trước.
- `:2991`, `:2948`, `:2686`: sửa địa danh theo 34 tỉnh, thành.
- Gắn 👤 cho `:2660`, `:2670–2686`, `:2829`, `:2895`, `:2903`, `:2945`, `:2960–2965`.
- Bỏ một trong hai câu `:2711`/`:2715` và một trong hai câu `lifeskills.js:455`/`:473`. Thay các nhiễu `:2747`, `:2956`, `:3032`, `:3041`. Rà `:2823`.
- `lifeskills.js:457`: viết lại theo mốc 21 tuổi. `:463`: thêm vế luật cấm người dưới 18 tuổi uống rượu bia. `:480`: sửa sau khi kiểm Hiến pháp. `:471`: thêm người giúp cho tuổi 16+, **chờ duyệt câu chữ**.

**Test `grade11-12-l0`.**
- Toán: chạy mỗi bộ khoảng 20.000 lần. Không có "-\d" làm dấu trừ, không có "1x", "+ 0x", "x¹", "= 0 +", hai dấu cách. Không phương án nào cùng phương với đáp án. Không điểm nào khác đáp án nằm trên d.
- Ngữ văn: 2.000 câu mỗi lớp không có nhãn "Phương thức biểu đạt", "Phong cách ngôn ngữ", "Thao tác lập luận", "Phương châm", không có câu "là của ai?". Không chứa các chuỗi trong danh sách đen, "hai điểm, giỏi thật". Mọi đoạn trích Nam Cao, Vũ Trọng Phụng, Hàn Mặc Tử, Thạch Lam, *Tuyên ngôn* đều mang tên tác giả. Câu về *Ai đã đặt tên…* không có cả "Tuỳ bút" lẫn "Bút kí".
- Khoa học: không có "Ninh Thuận", "Bình Thuận", "Ankan". Mọi tên người có 👤. `SCI[11]` không chứa ECO.
- Chung: lớp 11–12 không gọi `sfx.bad`/`Mascot.oops`, không có chữ "bé", mọi câu có `why`, và `why` không chứa đáp án.

## Quyết định phiên nghiên cứu đã chốt

Chủ dự án đã giao quyền quyết, nên các điểm dưới đây đã chốt. Phiên làm không cần hỏi lại, trừ chỗ ghi "chủ dự án duyệt" hoặc "sau khi kiểm".

| Việc | Quyết định |
|---|---|
| Phạm vi | Lớp 11–12 ưu tiên thấp nhất. Chỉ V0l làm sớm vì người dùng đang gặp lỗi. |
| Thứ tự | L11-0 và L12-0 **gộp thành V0l, nối sau V0k**. Tách thành V0l/V0m chỉ khi diff quá lớn. L11-1 → L12-10 làm **sau L10-14**, theo lớp. |
| Lời và phản hồi | `'teen'` cho mọi môn lớp 11–12; `why` tự viết, hỏi cách nghĩ, không lộ đáp án; không "bé"; ⭐ vẫn ẩn. |
| Định dạng đề | Dùng lại chùm Đ/S và câu tự điền số của L10-2; không điểm, không thang chấm, không đồng hồ. |
| Ôn Toán | "Ôn tốt nghiệp nhẹ nhàng" = gói nhỏ 3 câu chọn + 1 chùm Đ/S + 1–2 câu tự điền số; không tự mở gói tiếp; tỉ lệ 70/20/10 là giả định chỉnh được. |
| Phòng ôn | Chỉ Toán, Văn và 2 môn trong "Tổ hợp của em". Không đếm ngược tới ngày thi. |
| Ôn Văn | "Ôn tốt nghiệp dưới gốc đa": văn bản lạ tự viết hoặc văn bản đã hết hạn có ghi tên; câu mở tự đối chiếu, không chấm. |
| Ngữ văn, cách gắn bài | Gắn theo **thể loại và kĩ năng**, không gắn tác phẩm vào lớp. |
| Ngữ văn, nguồn | Trích tác giả đã hết hạn có ghi tên; chữ Hán và tiếng nước ngoài tự dịch; tác giả còn bảo hộ chỉ tóm tắt; *Tôi có một giấc mơ* chỉ tóm tắt. |
| Ngữ văn, sách cũ | Bỏ `worksQ(11)`, `worksQ(12)`, `MODE`, `MAXIM`, `STYLE`, `ARGUE`, `GENRE` dùng chung ở lớp 11–12; giữ một ô `MOVE` ở lớp 12. |
| AI | Không máy dò văn bản AI, không chấm "do AI viết". Trò AI chỉ chạy trong máy, không chatbot, không tài khoản. |
| Hình không gian | `space3d.js` dùng canvas 2D, kéo để xoay, cạnh khuất nét đứt, nút góc nhìn của sách, chạm đỉnh trước rồi mới tính. |
| Bayes | Cây tần số gốc 1000, ô số nguyên tới bước cuối, bảng 2×2 đặt cạnh cây; bối cảnh trung tính. |
| Người thật | Ai cũng 👤; không người còn sống, kể cả làm nhiễu; không chân dung; không số thương vong. |
| Địa danh | 34 tỉnh, thành theo NQ 202/2025; Hoàng Sa thuộc Đà Nẵng, Trường Sa thuộc Khánh Hòa; không dùng "cấp huyện". |
| Hiến pháp | Ghi "Hiến pháp 2013 (sửa đổi, bổ sung năm 2025)". |
| Âm thanh | Không thêm tệp âm thanh; đọc vai và bài phát biểu dùng TTS trong máy hoặc Studio. |
| Ngả đường | Bốn lối, thẻ cùng bố mẹ, không mã Holland, không tính điểm chuẩn, không đoán đỗ trượt. |
| Đường dây hỗ trợ | Không dùng 1900 1267 (các nguồn gán cho hai nơi khác nhau). |
| Cần chủ dự án duyệt | Lịch sử 12 Bài 9 và đối ngoại thời chiến; thẻ đồng thuận và Điều 145; thẻ "khi cần giúp" cho tuổi 16+ (có số Ngày Mai không); thẻ nghĩa vụ quân sự; mọi nội dung tiền, vay, cá cược; GDQP-AN; bối cảnh xét nghiệm y tế trong bài Bayes; tuỳ chọn "tự ước lượng thời gian". |

## Còn phải kiểm

| Việc | Vì sao |
|---|---|
| Năm mất Nguyễn Huy Tưởng, Nam Cao, Hoàng Phủ Ngọc Tường, Nguyễn Huy Thiệp; tình trạng còn sống của Nguyễn Khoa Điềm, Thanh Thảo | Bảng tác quyền đang ghi theo trí nhớ; quyết định trích *Vũ Như Tô* phụ thuộc vào điểm này |
| Thời hạn bảo hộ của tác phẩm công bố sau khi tác giả mất (*Nhật kí Đặng Thuỳ Trâm*) | Chưa rõ cách tính |
| Nguyên văn quyết định của UNESCO và Hội đồng Hoà bình thế giới về Nguyễn Du; nghị quyết UNESCO 1987 về Hồ Chí Minh | Sửa `author11:1006`, `science.js:2964` |
| Nguyên văn yêu cầu cần đạt Ngữ văn 11–12 (TT 32/2018), nhất là "nói mỉa, nghịch ngữ" và các chuyên đề | Chỉ có mảnh gián tiếp |
| Toàn văn TT 06/2026: 15 hay 10 nguyện vọng; 15 hay 16 điểm khi xét học bạ | Hai nguồn báo vênh nhau |
| Toàn văn QĐ 2422/QĐ-BGDĐT: mạch, yêu cầu cần đạt THPT, quan hệ với QĐ 3439 | Trước khi làm trò AI |
| Cấu trúc đề tốt nghiệp 2027; lịch thi 2027 | Thẻ lịch thi và khung ôn |
| Tỉ lệ nội dung lớp 10 : 11 : 12 trong đề Toán | Con số "1 + 2 + 7" chỉ thấy ở trang tuyển sinh |
| Phiếu Phần III có đúng 4 ô kí tự không | Giới hạn ô nhập |
| Hiến pháp Điều 27 sau lần sửa đổi 2025; Luật HN&GĐ Điều 8; tuổi hiến máu, tuổi nhập ngũ | Thẻ "Tuổi 18" và `lifeskills.js:480` |
| Toàn văn Luật 98/2025; nơi đăng kí nghĩa vụ quân sự sau khi bỏ cấp huyện | Thẻ nghĩa vụ quân sự |
| TT 25/2025 có sửa quy định tài khoản cho tuổi 15–18 không | Thẻ tài khoản ngân hàng |
| Văn bản xác nhận mọi trang cá cược trực tuyến ở Việt Nam là trái phép | Câu chữ `lifeskills.js:457` |
| Đường dây hỗ trợ tâm lí nhà nước nhận người 16–18 tuổi, 24/7; giờ làm việc của Ngày Mai | Thẻ "khi cần giúp" |
| Mục lục Địa 11–12, KT&PL, Tin, Công nghệ, HĐTN-HN 11–12, GDQP-AN; mục lục Toán CTST và Cánh Diều 11–12 | Mới có mục lục KNTT của Lí, Hoá, Sinh, Sử và Toán |
| SGK dùng kí hiệu C hay X cho cytosine; SGK Toán 12 có dạy tích có hướng không | Sửa `dnaQ`/`mrnaQ`; cách tìm véc-tơ pháp tuyến |
| Câu mạch xoay chiều ở `science.js:2823` | Có thể lệch chương trình 2018 |
| Hiển thị trên iPad: chuỗi phương trình đường thẳng dài, `:1710`; hiệu năng `space3d.js` trên iPad cũ | Mới kiểm bằng node |
| Hiệu quả của chùm Đ/S không điểm, gói ôn nhỏ, Bàn so sánh, Xưởng viết cho mục đích thật | Chưa có nghiên cứu về dạng app; đề xuất dựa trên chương trình và bằng chứng gián tiếp |

## Kết luận

Lớp 11–12 làm rõ một điều mà các lớp dưới mới chỉ lộ ra: **giá trị của app ở tuổi lớn nằm ở hạ tầng hơn là ở số câu**. Những thứ đáng tiền nhất ở đây đều dùng lại được: bộ lọc tổ hợp, hai định dạng đề, một trình vẽ hình không gian, một cây tần số, một vỏ ôn êm. Phần nội dung Toán gần như không sai toán. Lỗi chỉ nằm ở chỗ ít ai kiểm: phương án nhiễu tình cờ cũng đúng, và đáp án dài hơn hẳn phương án nhiễu. Vì vậy test mỗi bản nên kiểm **quan hệ hình học giữa các phương án** và **độ dài phương án**, không chỉ kiểm đáp án.

Điều thứ hai trái với cảm giác thông thường: đến lớp 11–12, **luật tác quyền giúp app nhiều nhất**. Phần lớn văn học hiện thực 1930–1945 và *Tuyên ngôn Độc lập* đã hết hạn, nên app có thể đặt văn bản thật trước mặt con thay vì hỏi "ai viết?". Còn kì thi, phần áp lực nhất của tuổi này, lại hợp với quy tắc êm của dự án hơn ta tưởng. Bằng chứng cho thấy áp lực làm học sinh né tự kiểm tra. Nên một gói ôn nhỏ không điểm không phải là bản ôn yếu hơn, mà là bản ôn mà con chịu mở lại vào ngày hôm sau.
