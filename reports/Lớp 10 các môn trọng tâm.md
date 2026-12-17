# Lớp 10: sửa trước, rồi mở cửa THPT

Lớp 10 (15–16 tuổi) là năm đầu THPT. Con học bảy môn bắt buộc, gồm Ngữ văn, Toán, Ngoại ngữ 1, **Lịch sử**, GDTC, GDQP-AN và HĐTN-HN, rồi **chọn 4 trong 9 môn**, tức có 126 tổ hợp. Đề thi tốt nghiệp THPT từ 2025 có ba kiểu câu mới với con: **12 câu nhiều lựa chọn, 4 chùm đúng/sai mỗi chùm 4 ý, và 6 câu trả lời ngắn phải tô số**. App đã mở lớp 10, nên người dùng đang gặp lớp 10 hằng ngày. Cái app có là nhãn chủ đề lớp 10 khá đủ ở cả ba mảng Toán, Ngữ văn và Khoa học. Cái app thiếu là chất lượng và chiều sâu. Toán có **một dạng câu ra hai đáp án đúng** (khoảng 1,3% số câu dạng đó) và in dấu trừ bằng gạch nối. Ngữ văn còn **26% số ô là bài của SGK 2006** và có một câu thơ còn bảo hộ. Khoa học trộn đều mọi môn, không theo tổ hợp con chọn. Toàn bộ lớp 10 **vẫn kêu âm báo sai và gọi con là "bé"**, trong khi chế độ `'teen'` đã có sẵn ở `core.js:876–881`. Lỗi nặng nhất lại không thuộc riêng lớp 10: `js/lifeskills.js:293` **thiếu một dấu phẩy**, làm hỏng một thẻ ở mọi lớp và làm mất thẻ lớp 4 "cảm ơn cô lao công". Lỗi này đã chuyển cho phiên làm. Vì chủ dự án đặt trọng tâm 3–15 tuổi, tôi đề xuất chỉ làm **L10-0 thành bản V0k, ngay sau V0j**, để sửa đúng những lỗi người dùng đang gặp. Phần xây mới (L10-1 → L10-14) đợi sau L9-14, mở đầu bằng "Tổ hợp của em" và hai định dạng đề mới làm theo kiểu êm, vì mọi môn đều dùng lại hai thứ đó.

## Phần dành cho chủ dự án: mười điều cần biết

Phần này viết ngắn, ít thuật ngữ. Nguồn, dòng mã và chi tiết nằm ở các phần sau.

**Một: lớp 10 nằm ngoài trọng tâm, nhưng lỗi của nó đang đến tay người dùng.** Bộ chọn lớp ở Toán, Ngữ văn, Khoa học và Tiếng Anh đều mở tới lớp 12. Ai chọn lớp 10 hôm nay sẽ gặp câu hai đáp án đúng, câu "bé thử lại nhé", câu thơ còn bảo hộ. Vì vậy tôi tách làm hai phần. **L10-0** chỉ sửa, khoảng 25 việc nhỏ, làm ngay sau V0j. Phần **xây mới** để sau toàn bộ lớp 9.

**Hai: một lỗi chung cho mọi lớp đã được chuyển cho phiên làm.** Ở `lifeskills.js:293` thiếu dấu phẩy cuối dòng, nên máy hiểu hai dòng là một phép lấy phần tử. Kết quả là một thẻ hiện thành các chữ cái rời ở mọi lớp, và thẻ lớp 4 "Chào hỏi, cảm ơn cô lao công…" biến mất. Cùng đợt đó còn ba sửa nhỏ: `:444` (xe máy điện chỉ được lái từ 16 tuổi nếu không quá 4 kW), `:449` (tuổi teen cần ngủ 8–10 tiếng, không phải 8 tiếng), và `science.js:2487` (ghi "Hiến pháp 2013, sửa đổi, bổ sung năm 2025"). L10-0 chỉ cần có test để chắc bốn lỗi này không quay lại.

**Ba: Toán lớp 10 có đủ tên chủ đề nhưng chỉ có câu một bước, chọn 1 trong 4.** Tôi cho máy sinh mỗi dạng 30.000–60.000 lần. Có **một lỗi chấm thật**: câu phương trình tham số đôi khi có hai phương án cùng đúng. Có in sai: gạch nối làm dấu trừ, "+ 0x". Có đáp án lệch: "A ∪ B" ra đúng tập {1;…;9} gần 1/10 số lần, câu định lí côsin chỉ có 3 đáp án. App thiếu khoảng một nửa yêu cầu chương trình: mệnh đề đảo, điều kiện cần/đủ, hệ bất phương trình, đồ thị, tứ phân vị, phương sai, sơ đồ cây, tiếp tuyến đường tròn. Và **không có câu đúng/sai hay câu tự nhập số**, là hai phần chiếm hơn một nửa đề thi mới.

**Bốn: đề thi mới làm được trong app mà không cần phạt hay chấm điểm.** Tôi đề xuất giữ đúng **hình thức** đề: chùm 4 ý Đúng/Sai, ô nhập tối đa 4 kí tự có dấu "−" và dấu ",". Còn **cơ chế thi** thì bỏ hết: không đồng hồ, không thang 0,1–0,25–0,5–1 điểm, ý nào sai thì hiện gợi ý cho riêng ý đó và cho chọn lại, cuối chùm chỉ có một câu "Cả 4 ý đã rõ". Con nhập đúng mà chưa làm tròn thì app nhắc "làm tròn đến hàng phần mười nhé", không tính là sai.

**Năm: Ngữ văn lớp 10 có nhãn đúng nhất app, nhưng dừng ở câu "biết về".** Ba bộ sách cùng dạy sáu kiểu viết: nghị luận xã hội, phân tích tác phẩm, **thuyết phục người khác bỏ một thói quen**, **báo cáo nghiên cứu**, **nội quy/hướng dẫn**, **bài luận về bản thân**. App có đủ sáu tên gọi nhưng không có phần viết nào. App chưa có đoạn chèo nào có lời thoại, chưa có dòng phiên âm nào của *Bình Ngô đại cáo*. 6 trong 23 ô vẫn hỏi "phương thức biểu đạt", "phong cách ngôn ngữ", là bài SGK 2006. Câu "Sương chùng chình qua ngõ" (*Sang thu*, Hữu Thỉnh) còn bảo hộ mà nằm trong bộ dùng chung, không ghi tên.

**Sáu: văn bản lớp 10 gần như toàn đồ cổ, nhưng phần lớn là bản dịch.** Thần thoại, sử thi, chèo, Nguyễn Trãi, Đỗ Phủ, Bashō đều hết hạn bảo hộ. Còn **bản dịch có người dịch thì được bảo hộ riêng**. Theo quyết định đã chốt, app **tự phiên âm và tự dịch** *Bình Ngô đại cáo*, *Thu hứng* và hai-cư, đặt bản gốc cạnh bản dịch từng chữ, rồi hỏi con "bản dịch mất gì so với nguyên tác?". Cách này vừa đúng luật vừa là bài học hay.

**Bảy: môn tự chọn đi qua "Tổ hợp của em" trong hồ sơ.** Con chọn môn bất kì lúc nào, mặc định là xem tất cả. **Lịch sử luôn bật** vì là môn bắt buộc. Có thêm công tắc "khám phá môn chưa chọn" để mỗi buổi chen 1–2 câu môn khác. Hiện học sinh chọn Lí–Hoá–Tin vẫn bị hỏi Sinh, Địa, Công nghệ ngang nhau. Âm nhạc và Mĩ thuật không làm bộ câu hỏi mà dẫn sang Studio và các trò vẽ, trò nhạc sẵn có. GDQP-AN chỉ làm phần an toàn, và có làm hay không là việc anh/chị quyết.

**Tám: tuổi 15–16 học tốt nhờ "đoán trước rồi xem", luyện xen kẽ và luyện nhớ lại.** Lớp vật lí học kiểu tương tác tiến bộ gần **gấp đôi** lớp học truyền thống (48% so với 23%). Luyện xen kẽ nâng kết quả từ 38% lên 61% trong một thử nghiệm lớn. Học sinh 14–15 tuổi đã học tổ hợp vẫn sai trung bình **2,24 lỗi nhầm thứ tự** mỗi em, nên câu "thứ tự có quan trọng không?" phải đi trước phép tính. Giáo dục tài chính có tác dụng nhưng **nhỏ**, nên chỉ làm mô phỏng ngắn sát việc thật.

**Chín: sức khoẻ và an toàn tuổi 15–16 cần anh/chị duyệt.** Câu "ảnh riêng tư" hiện có (`lifeskills.js:439`) chỉ nói "đừng gửi". Các nguồn uy tín thống nhất rằng điều quan trọng nhất là vế sau: **"nếu đã lỡ gửi, đó không phải lỗi của em"**, đừng trả tiền, chặn nhưng giữ tin nhắn, kể với người lớn tin cậy. Học sinh lớp 10 bước sang 16 tuổi trong năm, nên ngoài 111 cần thêm thầy cô tư vấn và cơ sở y tế. Các mục quan hệ và đồng thuận, ảnh riêng tư, chất gây nghiện, hình thể, Hiến pháp 2025, tiền và làm thêm đều chờ anh/chị duyệt.

**Mười: các quyết định đã chốt theo quyền anh/chị giao.** L10-0 là V0k sau V0j. Phần còn lại làm sau L9-14. Môn tự chọn qua "Tổ hợp của em". Định dạng đề là định dạng luyện, không điểm. "Ôn lớp 10 nhẹ nhàng" dùng lại L9-1. Ngữ văn tự phiên âm, tự dịch. Bỏ các bộ câu theo SGK 2006. Bảng đầy đủ ở phần "Quyết định".

## Lớp 10 học gì: ba mạch Toán, sáu kiểu viết, bảy môn bắt buộc và bốn môn tự chọn

### Toán: 105 tiết, ba mạch, và một đề thi có ba phần

Chương trình Toán 2018 cho lớp 10 **105 tiết/năm**, ít hơn 140 tiết của lớp 6–9 ([CT Toán 2018](https://drive.google.com/file/d/10F2hooCnpp9EuiEOIVIz0zI0-59pupdM/view)). Có ba mạch.

**Đại số – Giải tích** gồm: mệnh đề (phủ định, đảo, tương đương, ∀, ∃, điều kiện cần/đủ) và tập hợp (hợp, giao, hiệu, phần bù, biểu đồ Ven, đếm phần tử của hợp); bất phương trình và hệ bất phương trình bậc nhất hai ẩn, có bài tìm cực trị F = ax + by trên miền đa giác; hàm số cho bằng bảng, biểu đồ, công thức và hàm từng khúc (gói cước điện thoại); **đồng biến, nghịch biến** (xác nhận ghi chú lớp 9: đây là nội dung lớp 10); hàm bậc hai và parabol; dấu tam thức và bất phương trình bậc hai; phương trình chứa căn dạng √(ax² + bx + c) = √(dx² + ex + f) và √(ax² + bx + c) = dx + e; quy tắc cộng, quy tắc nhân, sơ đồ cây, hoán vị, chỉnh hợp, tổ hợp, **kể cả bằng máy tính cầm tay**; nhị thức Newton **chỉ với n = 4 hoặc 5**.

**Hình học** gồm: giá trị lượng giác 0°–180°, định lí côsin, định lí sin, công thức diện tích, giải tam giác để đo khoảng cách có vật cản và chiều cao không đo trực tiếp được; véc-tơ (tổng, hiệu, nhân số, tích vô hướng, ứng dụng "lực, chuyển động"); toạ độ; đường thẳng (phương trình tổng quát và tham số, góc, khoảng cách); đường tròn (qua ba điểm, **tiếp tuyến tại tiếp điểm**). Ba đường conic phần bắt buộc chỉ ở mức "nhận biết" hình và phương trình chính tắc. Tiêu điểm, tiêu cự, tâm sai thuộc **Chuyên đề 10.3**, là phần tự chọn.

**Thống kê – Xác suất** gồm: số gần đúng, sai số tuyệt đối, **sai số tương đối, số quy tròn**; số trung bình, trung vị, **tứ phân vị**, mốt, khoảng biến thiên, **khoảng tứ phân vị, phương sai, độ lệch chuẩn**; xác suất cổ điển bằng tổ hợp, bằng **sơ đồ cây**, biến cố đối, **nguyên lí xác suất bé**. Ba chuyên đề tự chọn là quy nạp và nhị thức tổng quát, hệ ba ẩn (phương pháp Gauss), conic ([CT Toán 2018](https://drive.google.com/file/d/10F2hooCnpp9EuiEOIVIz0zI0-59pupdM/view)).

Ba bộ sách xếp thứ tự rất khác nhau. KNTT để cả hàm số, tam thức và toạ độ sang Tập 2. CTST và Cánh Diều dạy hàm bậc hai ngay Tập 1. Thống kê ở HK1 với KNTT và CTST, ở HK2 với Cánh Diều. Tổ hợp, xác suất và toạ độ ở HK2 cả ba bộ ([VietJack, Toán 10](https://vietjack.com/toan-lop-10/tong-hop-ly-thuyet-toan-lop-10.jsp); [VietJack, Toán 10 Cánh diều](https://vietjack.com/toan-10-cd/index.jsp)). Theo quyết định đã chốt từ lớp 7, chủ đề nào có bộ dạy ở kì nào thì mở ở kì đó.

Đề Toán tốt nghiệp THPT từ 2025 dài 90 phút, gồm **12 câu nhiều lựa chọn, 4 câu đúng/sai, 6 câu trả lời ngắn** ([Đại biểu Nhân dân](https://daibieunhandan.vn/chi-tiet-cau-truc-dinh-dang-de-thi-tot-nghiep-thpt-tu-nam-2025-10332424.html); [QĐ 764/QĐ-BGDĐT qua LuatVietnam](https://luatvietnam.vn/giao-duc/quyet-dinh-764-qd-bgddt-2024-cau-truc-de-thi-ky-thi-tot-nghiep-thpt-tu-2025-302643-d1.html)). Mỗi câu đúng/sai có 4 ý. Đúng 1 ý được 0,1 điểm, 2 ý được 0,25, 3 ý được 0,5, cả 4 ý được 1 điểm. Câu trả lời ngắn môn Toán được 0,5 điểm ([Tuyển Sinh Số, cách chấm](https://tuyensinhso.vn/tin-moi/thi-tot-nghiep-thpt-tu-2025-thay-doi-cach-cham-diem-bai-thi-trac-nghiem-c343787.html)). Phiếu Phần III tô từ trái sang phải, bỏ trống ô thừa bên phải, có ô dấu trừ và ô dấu phẩy, ví dụ "-1,5" ([Tuyển Sinh Số, phiếu 2025](https://tuyensinhso.vn/ban-tin/bo-gddt-huong-dan-su-dung-phieu-tra-loi-trac-nghiem-thi-tot-nghiep-thpt-2025-c410096.html)). Thang chấm không tỉ lệ thuận như vậy là lí do chính để app **không hiện thang điểm**: thang này phạt nặng người đúng 3/4, ngược với tinh thần "gần đúng là đang học".

### Ngữ văn: đọc theo thể loại gốc, sáu kiểu viết giống nhau ở cả ba bộ

Lớp 10 đọc các thể loại "gốc": **thần thoại, sử thi, thơ Đường luật, hai-cư, thơ hiện đại và tự do, truyện (người kể chuyện, điểm nhìn), kịch bản chèo và tuồng, nghị luận, văn bản thông tin**, cộng một chủ đề tác gia là **Nguyễn Trãi**, có ở cả ba bộ ([Hoatieu, CT Ngữ văn 2018](https://hoatieu.vn/chuong-trinh-giao-duc-pho-thong-tong-the-mon-ngu-van-161474)). Tiếng Việt lớp 10 có các mục: lỗi dùng từ, lỗi trật tự từ, chêm xen và liệt kê ("đặc điểm và **tác dụng**"), cách đánh dấu phần tỉnh lược, trích dẫn và cước chú, phương tiện phi ngôn ngữ. Các mục này khớp đúng nhãn `err10`, `list10`, `cite10` đã có trong `js/viet.js:917–936` ([Hoatieu](https://hoatieu.vn/chuong-trinh-giao-duc-pho-thong-tong-the-mon-ngu-van-161474)).

Đối chiếu mục lục cho thấy **sáu kiểu viết giống hệt nhau ở KNTT, Cánh Diều và CTST**: nghị luận xã hội; phân tích, đánh giá tác phẩm; luận thuyết phục người khác từ bỏ một thói quen hay quan niệm; báo cáo nghiên cứu có trích dẫn và cước chú; nội quy hoặc hướng dẫn nơi công cộng; bài luận về bản thân ([VietJack KNTT](https://vietjack.com/soan-van-lop-10-kn/index.jsp); [VietJack CD](https://vietjack.com/soan-van-lop-10-cd/index.jsp); [VietJack CTST](https://vietjack.com/soan-van-lop-10-ct/index.jsp)). *Bình Ngô đại cáo* có ở cả ba bộ. *Xúy Vân giả dại* và *Thị Mầu lên chùa* có ở hai bộ. *Huyện đường*, *Mắc mưu Thị Hến* và *Huyện Trìa xử án* cùng tích Nghêu, Sò, Ốc, Hến. Thơ hai-cư chỉ có ở KNTT. Nguyễn Trãi luôn ở HK2. Báo cáo nghiên cứu và chèo luôn ở HK1. Nội quy và bài luận về bản thân lệch kì giữa các bộ, nên mở cả hai kì.

Đề Ngữ văn THPT 2025 là tự luận 120 phút: **Đọc hiểu 4 điểm (5 câu) và Viết 6 điểm**, ngữ liệu **ngoài SGK** ([Báo Lào Cai](https://baolaocai.vn/cau-truc-de-thi-tot-nghiep-thpt-ap-dung-tu-nam-2025-post391990.html); [VnExpress](https://vnexpress.net/de-van-thi-tot-nghiep-thpt-2025-4906247.html)). Đề 2026 giữ cấu trúc, chủ yếu kiến thức lớp 12, có "một số câu lớp 10 và 11" ([Báo Quốc tế](https://baoquocte.vn/de-ngu-van-thi-tot-nghiep-thpt-nam-2026-404601.html)), và nghiêng về công nghệ, AI ([Tiền Phong](https://tienphong.vn/tu-steve-jobs-den-ai-de-thi-van-tot-nghiep-thpt-2026-mang-dam-hoi-tho-cong-nghe-post1850500.tpo)). Như vậy **Ngữ văn không có định dạng đề mới cần làm**. Lớp 10 chỉ cần nối tiếp máy móc "đọc văn bản lạ" và hai xưởng dàn ý của L9-2, nâng độ dài, không cần chế độ ôn thi riêng.

### Các môn khác: bảy môn bắt buộc, 4 trong 9 môn tự chọn, và hai chủ đề KT&PL vừa sửa

TT 13/2022 bỏ việc chia nhóm môn. Học sinh chọn **4 môn bất kì trong 9** (Vật lí, Hoá học, Sinh học, Địa lí, GD KT&PL, Tin học, Công nghệ, Âm nhạc, Mĩ thuật), và **Lịch sử thành môn bắt buộc** ([giaoduc.net.vn](https://giaoduc.net.vn/bo-chia-nhom-mon-lua-chon-se-co-126-to-hop-chon-mon-cho-hoc-sinh-lua-chon-post228596.gd); [SGGP](https://www.sggp.org.vn/lich-su-thanh-mon-hoc-bat-buoc-khong-chia-mon-tu-chon-thanh-cac-nhom-mon-post646296.html)). Hướng dẫn năm học 2026 yêu cầu trường "tư vấn đầy đủ" và "tạo điều kiện để các em được đổi môn học lựa chọn nếu có nhu cầu". Nguồn duy nhất là một bài báo, không nêu số văn bản ([HOCMAI](https://huongnghiep.hocmai.vn/doi-mon-hoc-lua-chon-lop-10-nam-2026-bo-gd-dt-yeu-cau-nha-truong-dam-bao-quyen-loi-cho-hoc-sinh)). Báo chí đưa tin nhiều em chọn nhầm tổ hợp rồi chật vật ở các năm sau ([Báo Đầu tư](https://baodautu.vn/chon-sai-to-hop-mon-hoc-hoc-sinh-lop-10-chat-vat-o-nhung-nam-sau-d219510.html)). Đây là lí do app nên cho đổi tổ hợp tự do và có lối "khám phá môn chưa chọn".

Mục lục KNTT cho thấy vài điểm app cần biết. **Vật lí 10** có 7 chương, 34 bài, gồm "Tính sai số trong phép đo", "Lực cản và lực nâng", "Moment lực" và chương cuối "Biến dạng của vật rắn. **Áp suất chất lỏng**" ([VietJack](https://vietjack.com/vat-li-10-kn/index.jsp)). **Hoá 10** có 7 chương, kết thúc bằng "Hydrogen halide. Muối halide" ([VietJack](https://vietjack.com/hoa-hoc-10-kn/index.jsp)). **Sinh 10** có hai phần, Tế bào và Vi sinh vật – virus, trong đó có "**Truyền tin tế bào**" và "**Công nghệ tế bào**" ([VietJack](https://vietjack.com/sinh-10-kn/index.jsp)). **Lịch sử 10** có 7 chủ đề, từ "Hiện thực lịch sử và lịch sử được con người nhận thức" tới văn minh thế giới, các cuộc **cách mạng công nghiệp**, văn minh Đông Nam Á, văn minh Việt Nam và cộng đồng các dân tộc ([VietJack](https://vietjack.com/lich-su-10-kn/index.jsp)). **KT&PL 10** có 9 chủ đề: ngân sách và thuế, tín dụng, **lập kế hoạch tài chính cá nhân**, Hiến pháp, và hệ thống chính trị tới "HĐND và UBND" ([VietJack](https://vietjack.com/kinh-te-phap-luat-10-kn/index.jsp)). **HĐTN-HN 10** có ba chủ đề cuối về nghề nghiệp, nối tiếp "Ngả đường sau lớp 9" của L9-5 ([VietJack](https://vietjack.com/hoat-dong-trai-nghiem-10-kn/index.jsp)).

Thay đổi quan trọng nhất sau 2025 là **TT 17/2025/TT-BGDĐT (12/9/2025)**. Thông tư này sửa KT&PL 10 ở hai chủ đề, **Hệ thống chính trị** và **Hiến pháp**, và sửa chuyên đề Lịch sử 10 "Nhà nước và pháp luật Việt Nam trong lịch sử". Căn cứ là NQ 203/2025/QH15 sửa Hiến pháp và việc tổ chức chính quyền địa phương **hai cấp** ([thuvienphapluat, TT 17/2025](https://thuvienphapluat.vn/van-ban/giao-duc/Thong-tu-17-2025-TT-BGDDT-sua-doi-Thong-tu-32-2018-TT-BGDDT-Chuong-trinh-giao-duc-pho-thong-672806.aspx); [Đại Đoàn Kết](https://daidoanket.vn/cong-bo-noi-dung-chinh-sua-chuong-trinh-mon-giao-duc-cong-dan-lich-su-va-dia-ly.html)). Các Sở yêu cầu viết "Hiến pháp 2013 (sửa đổi, bổ sung 2025)" và dùng địa danh theo NQ 202/2025 ([lsvn.vn](https://lsvn.vn/huong-dan-thuc-hien-chuong-trinh-giao-duc-pho-thong-sua-doi-theo-quy-dinh-moi-a164364.html)). Mọi câu nhắc "cấp huyện" đều sai từ 1/7/2025. Tôi chưa đọc được toàn văn NQ 203 và Phụ lục V của TT 17, nên **phần bộ máy nhà nước phải chờ kiểm rồi anh/chị duyệt**.

## Tuổi 15–16 học tốt nhờ đoán trước, xen kẽ và nhớ lại; tài chính và quan hệ cho hiệu ứng nhỏ hơn

Bằng chứng mạnh nhất cho tuổi này vẫn là hai đòn bẩy đã dùng ở lớp 8–9. Một thử nghiệm ngẫu nhiên theo cụm, đăng kí trước, ở 54 lớp với 787 học sinh cho thấy nhóm **luyện xen kẽ đạt 61%, nhóm luyện theo khối đạt 38%** trong bài kiểm tra không báo trước, d = 0,83. Trong khi đó, sách giáo khoa trung bình có khoảng 78% bài luyện theo khối ([IES WWC](https://ies.ed.gov/ncee/wwc/Study/88770)). Luyện nhớ lại giãn cách còn **giảm lo âu khi làm bài** ở học sinh THCS ([WUSTL](https://profiles.wustl.edu/en/publications/classroom-based-programs-of-retrieval-practice-reduce-middle-scho/)). Can thiệp dạy tự điều chỉnh việc học có hiệu ứng trung bình khoảng **0,69** ([Dignath & Büttner 2008](https://doi.org/10.1007/s11409-008-9029-x)). Ba bằng chứng này ủng hộ đúng thứ app đã có (sổ ôn 1/3/7 ngày, trộn lớp dưới) và đúng hướng "Ôn lớp 10 nhẹ nhàng" dùng lại L9-1.

Ba loại lỗi bền ở Toán gợi ý thẳng ba thiết kế. Về **véc-tơ**: nhiều sinh viên vẫn không cộng được véc-tơ hai chiều sau khoá vật lí nhập môn, và có em cộng được khi có lưới nhưng bỏ lưới thì không ([ComPADRE, Nguyen & Meltzer 2003](https://www.compadre.org/portal/items/detail.cfm?ID=2659); [Barniol & Zavala 2014](https://link.aps.org/doi/10.1103/PhysRevSTPER.10.010121)). Vậy rô-bốt lớp 10 nên đi từ có lưới sang không lưới. Về **tổ hợp**: một nghiên cứu trên 720 học sinh 14–15 tuổi cho thấy nhóm đã học chỉ đúng khoảng 40,8%. Lỗi trung bình mỗi em gồm **2,24 lỗi nhầm thứ tự**, 1,60 lỗi lặp, 1,30 lỗi nhầm tham số, và chỉ 0,44 lỗi nhớ sai công thức. Dạng bài "chia nhóm" gần như không tiến bộ sau khi học ([Batanero và cs. 1997](https://www.ugr.es/~batanero/pages/ARTICULOS/Implicitmodel.htm)). Nghĩa là học sinh không thiếu công thức mà thiếu bước **chọn công cụ**. Về **hàm số**: người học hình dung hàm qua công thức nhiều hơn qua định nghĩa, và có thể giữ hai hình dung mâu thuẫn cùng lúc ([Heingraj & Shield 2002, MERGA](https://merga.net.au/wp-content/uploads/DOCS/common/Uploaded%20files/Annual%20Conference%20Proceedings/2002%20Annual%20Conference%20Proceedings/RP_Heingraj_Shield_2002.pdf), nguồn thứ cấp). Trong app, mọi câu hàm số lớp 10 đều cho bằng công thức, nên cần thêm dạng cho bằng bảng, đồ thị và hàm từng khúc.

Ở Vật lí, quan niệm sai "có chuyển động thì phải có lực" rất bền. Hake tổng hợp 62 khoá học với 6.542 học sinh: học kiểu tương tác đạt mức tiến bộ chuẩn hoá trung bình **48%**, học truyền thống **23%**. Hạn chế là mẫu thiên về lớp có kết quả tốt ([Hake 1998](https://www.montana.edu/msse/Old_Data_analysis/Hake_1998_Normalized_gain.pdf); [PhysPort, FCI](https://physport.org/assessments/FCI)). Đây là căn cứ cho trò "Bàn trượt Newton" kiểu đoán trước rồi xem, thay cho thêm câu nhớ công thức như `newtonQ`, `fallQ` hiện có.

Ở Ngữ văn, dạy viết trong các môn học cho hiệu quả lớn nhất ở **văn bản nghị luận (g = 0,42, 7 nghiên cứu)**, nhóm THPT g = 0,30 ([Clearing House Unterricht, TUM](https://www.clearinghouse.edu.tum.de/wp-content/uploads/2023/08/CHU_KR29_ENG_Table.pdf), bảng tóm tắt thứ cấp). Thảo luận có máy tính hỗ trợ tăng **kĩ năng lập luận d = 0,39 nhưng không tăng kiến thức (d = 0,00)** ([Clearing House, Wecker & Fischer 2014](https://www.clearinghouse.edu.tum.de/wp-content/uploads/2023/11/CHU_KR9_ENG_Wecker_2014.pdf)). Hệ quả thiết kế: xưởng nghị luận lớp 10 phải có **thẻ bằng chứng có nguồn**, không chỉ "ý kiến A, ý kiến B". Tôi **không tìm được** nghiên cứu thực nghiệm về viết báo cáo nghiên cứu, đọc văn cổ qua bản dịch hay đọc phản biện truyền thông ở tuổi 15–16. Các đề xuất ở mảng này dựa trên chương trình và ràng buộc tác quyền, không dựa trên số liệu.

Ở mảng sống khoẻ, bằng chứng có nhưng khiêm tốn hơn. Giáo dục tài chính có tác dụng nhân quả dương lên kiến thức và hành vi qua 76 thí nghiệm với hơn 160.000 người ([NBER w27057](https://www.nber.org/papers/w27057.pdf)), nhưng hiệu ứng lên hành vi chỉ khoảng **0,08–0,09 độ lệch chuẩn** ([World Bank WPS8161](https://documents1.worldbank.org/curated/en/144551502300810101/pdf/WPS8161.pdf)). Vì vậy chỉ nên làm mô phỏng ngắn gắn với quyết định thật, không hứa "giỏi tài chính". Tổng quan 80 bài cho thấy giáo dục giới tính theo chuẩn có thể giảm bạo lực trong hẹn hò ([PubMed 33059958](https://pubmed.ncbi.nlm.nih.gov/33059958/)), nhưng nhiều nghiên cứu gốc yếu về phương pháp ([Rutgers ANSWER](https://answer.rutgers.edu/sites/default/files/2025-12/2021%20Sex%20Education%20-%20Broadening%20the%20Definition%20of%20Relevant%20Outcomes.pdf)). Tuổi 13–18 cần **8–10 giờ ngủ**. Thiếu ngủ gắn với vấn đề học tập và tăng nguy cơ tự hại ([PubMed 27250809](https://pubmed.ncbi.nlm.nih.gov/27250809/)). Về bị doạ phát tán ảnh, các nguồn thống nhất bốn điều: **không phải lỗi của em; không trả tiền, không gửi thêm; chặn nhưng giữ tin nhắn làm bằng chứng; kể với người lớn tin cậy và báo nền tảng** ([OJJDP](https://ojjdp.ojp.gov/publications/sextortion-victim-resource-sheet.pdf); [eSafety](https://www.esafety.gov.au/key-issues/staying-safe/sextortion); [NCMEC](https://www.missingkids.org/NetSmartz/Sextortion)).

Luật Việt Nam liên quan tuổi 15–16 cần viết chính xác. Người **đủ 16 tuổi** được lái xe gắn máy. Xe điện chỉ tính là xe gắn máy khi **không quá 4 kW và tối đa 50 km/h**; xe mạnh hơn là mô tô, cần bằng A1 và đủ 18 tuổi ([luatvietnam](https://luatvietnam.vn/tin-van-ban-moi/tu-01-01-2025-truong-hop-dieu-khien-mo-to-dien-phai-co-giay-phep-lai-xe-186-99295-article.html)). Người từ đủ 15 đến dưới 18 tuổi làm việc **tối đa 8 giờ/ngày, 40 giờ/tuần** ([thuvienphapluat](https://thuvienphapluat.vn/lao-dong-tien-luong/lao-dong-duoi-18-tuoi-duoc-lam-toi-da-bao-nhieu-gio-59023.html)). Thuốc lá điện tử bị cấm hoàn toàn từ 2025, cá cược hợp pháp chỉ từ 21 tuổi, và tổng đài 111 nhận cuộc gọi của trẻ dưới 16 tuổi. Ba điểm này đã kiểm trong báo cáo "Kiểm chứng điểm còn mở".

## App có nhãn lớp 10 đủ, nhưng chấm sai, in sai, còn bài sách cũ và còn phạt

### Lỗi chung: không `'teen'`, không `why`, vẫn gọi "bé"

Cơ chế êm cho tuổi lớn đã có: `core.js:876–881` không phát âm báo sai, đọc `target.why` và không gọi "bé" khi `gentle` trả `'teen'`. Tiếng Anh đã dùng (`english.js:2555`). Các môn khác ở lớp 10 thì chưa. `startMath` (`math.js:1952–1956`) và `startViet` (`viet.js:1308–1311`) không truyền `gentle`. Khoa học (`science.js:3147`) cũng không. Kĩ năng sống (`lifeskills.js:497–510`, `lifeDoDont`) không có `gentle`, và lời sai là "Ồ, bé nghĩ lại xem nhé!" (`:509`). `grade.js:67` in "Chưa đúng, bé thử lại nhé!" cho mọi lớp tới 12. **Không câu lớp 10 nào có `why`**: 0 câu trong `MATH10` và 0 câu trong `viet.js:888–961`. V0a, V0g (L6-0) và V0j (L9-0) đã lên kế hoạch truyền `gentle` cho Toán và Ngữ văn từ lớp 6. L10-0 chỉ cần kiểm điều kiện được viết dạng `g >= 6` (không phải `g <= 9`) để phủ cả lớp 10–12, rồi thêm phần còn thiếu: Khoa học, Kĩ năng sống, và `why` cho từng dạng lớp 10.

`lifeskills.js:494` (`dosFor`) lấy mọi câu có lớp ≤ lớp hiện tại. Ở lớp 10, bộ câu có khoảng 226 câu, trong đó **chỉ 20 câu của lớp 10** và **40 câu có chữ "bé"**, ví dụ `:258` "là bé đáng khen", `:268` "Người lớn sẽ giúp bé". Lỗi thiếu dấu phẩy ở `:293` làm phần tử thứ 93 của DOS thành một **chuỗi** thay vì mảng. Vì `d[6]` là kí tự "ả", phần tử này lọt qua bộ lọc ở mọi lớp. Thẻ hiện ra là các chữ cái rời, và thẻ `👷` lớp 4 ở `:296` bị nuốt mất. Lỗi này đã chuyển cho phiên làm, cùng `:444`, `:449` và `science.js:2487`.

### Toán: một lỗi chấm thật, ba kiểu in sai, phân bố lệch, thiếu nửa chương trình

App có 9 bộ sinh đề lớp 10 (`MATH10`, `math.js:1391–1505`) cộng 5 dạng cũ (`:1847–1856`), tổng 25 hàm. `MATH_TASKS` không có khoá 10, và `formats.js` chỉ có các kiểu kéo, nối, sắp thứ tự, tìm, nhóm. Vì vậy lớp 10 chỉ có câu chọn 1 trong 4. Người nghiên cứu chạy từng bộ 30.000–60.000 lần bằng node, cả tiếng Việt lẫn tiếng Anh. Không có phương án trùng nhau, không có đáp án nằm ngoài danh sách, không có undefined hay NaN. Các dạng côsin, Heron, R = a/(2 sin A), tiêu cự elip, xác suất bi và xúc xắc, dấu tam thức, giao khoảng đều đúng khi kiểm tay.

Lỗi thì nằm ở các chỗ sau:

| Chỗ | Lỗi | Đo được |
|---|---|---|
| `math.js:1476` | **Hai đáp án đúng**: khi A cùng phương với u (ví dụ A(−4; −5), u = (4; 5)), phương án nhiễu "x = u₁ + x₀t; y = u₂ + y₀t" là cùng một đường thẳng | 68/5.299 câu, khoảng 1,3% |
| `math.js:1460` | √(x + a) = b: đáp án `b*b-a` không qua `m9`, nên in "-5" trong khi nhiễu in "−7". Đáp án lộ vì khác kiểu chữ | 942/16.722 câu, khoảng 5,6% |
| `math.js:1848–1850` | Dạng "đỉnh parabol" cũ: gạch nối gần 100% số câu; "+ 0x", "+ 0" 11,5%; phương án "(−h; k)" trùng đáp án khi h = 0 | — |
| `math.js:1855` | Khoảng cách hai điểm in gạch nối khi toạ độ âm | — |
| `math.js:1854` | Giá trị lượng giác góc nhọn: `strOpts` lấy 3 mục đầu, nên "sin 30°" luôn có nhiễu {1, √3/2, √2/2}. Đây là nội dung ôn lớp 9 | Cố định |
| `math.js:1029` (`o7`) | Luôn lấy 3 nhiễu đầu theo thứ tự viết. V0j đã lên kế hoạch xáo | Cố định |
| `math.js:1396` | "A ∪ B" ra đúng tập {1;…;9} vì mỗi phần tử có xác suất 0,5 thuộc A hoặc B | 671/7.090, 9,5% |
| `math.js:1421–1422` | Định lí côsin chỉ có 3 đáp án (7, 13, 19) | — |
| `math.js:1448` | Mốt có nhiễu mo + 13/15/17, nằm ngoài miền dữ liệu 2–12 | 5% |
| `math.js:1472` | Khoảng cách điểm – đường thẳng luôn dùng 3x + 4y | Cố định |
| `math.js:1489` | Số số hạng của (a + b)ⁿ với n tới 9, vượt mức bắt buộc n = 4 hoặc 5 | Sai mức |
| `math.js:1474–1475` | Tiêu cự, tiêu điểm thuộc Chuyên đề 10.3. SGK có định nghĩa nên không sai, chỉ cần gắn nhãn "mở rộng" | Vượt mức nhẹ |

Thiếu so với chương trình: mệnh đề đảo, tương đương, điều kiện cần/đủ, phần bù, đếm phần tử của hợp; hệ bất phương trình, miền đa giác và bài tối ưu; bảng giá trị, đồ thị, tập giá trị, hàm từng khúc; phương trình căn dạng chuẩn có thử lại nghiệm; véc-tơ nhân số, ba điểm thẳng hàng, ứng dụng lực; góc giữa hai đường thẳng, đường tròn qua ba điểm, tiếp tuyến; tứ phân vị, phương sai, độ lệch chuẩn, sai số tương đối, quy tròn; sơ đồ cây và nguyên lí xác suất bé. Câu cố định chiếm khoảng 1/6 đến 1/3 mỗi bộ, và phần tính toán chủ yếu chỉ một bước.

Ba trò Đóng vai không có gì mới ở lớp 10. Rô-bốt (`robot.js:24`) cho mọi lớp ≥ 8 dùng `'trans'`, và `:62` thêm đối xứng trục khi `lv >= 9`. Sau V0j, lớp 9 chuyển sang `'plane'`, nên nhánh đối xứng trục sẽ chỉ còn ở lớp 10–12. Đối xứng trục lại không phải nội dung lớp 10. Lời nhắc ở `robot.js:126` vẫn là "Bé chạm điểm rô-bốt tới nhé!", và `:186` in "x: -1 + (-2) = -3" bằng gạch nối. Bể cá (`aquarium.js:23`) cho lớp ≥ 8 dùng `'prob'`, tức lớp 10 đang ôn bài lớp 8. Cân (`balance.js:25`, `'sys'`) giữ hệ hai ẩn. Hệ ba ẩn chỉ là chuyên đề tự chọn.

### Ngữ văn: nhãn đúng, 26% ô sách cũ, một câu thơ còn bảo hộ, một bản dịch không ghi tên

`VIET[10]` (`viet.js:1205`) có 23 ô. 15 ô `VIET10_X` (`:961`) **có nhãn khớp chương trình 2018 nhất app**: thần thoại, sử thi, hai-cư, chèo, tuồng, người kể chuyện, điểm nhìn, Đường luật, lỗi dùng từ, chêm xen, trích dẫn, cước chú, tỉnh lược, phi ngôn ngữ, Nguyễn Trãi, đủ sáu kiểu viết. Các đoạn DOC10 (`:891–898`) do app tự viết. 8 ô còn lại là bộ dùng chung: `worksQ(10)`, `MODE`, `rhetQ`, `POEM_FORM`, `STYLE`, `ARGUE`, `GENRE`, `hanViet`. Trong đó **6 ô (26%) là khung SGK 2006**: phương thức biểu đạt (`:114–119`), phong cách ngôn ngữ (`:234–240`), thao tác lập luận (`:242–246`), bài thơ lớp 6–9 (`:111–113`), tác phẩm lớp 11–12 như *Chí Phèo*, *Số đỏ* (`:248–252`), và danh mục SGK 2006 (`:127`, `:262`). Danh mục này có *Thuật hoài* và *Tỏ lòng* là cùng một bài nằm ở hai cặp.

Bốn chỗ phải sửa sớm. **`STYLE:236`** có câu "Sương chùng chình qua ngõ / Hình như thu đã về" của *Sang thu* (Hữu Thỉnh, 1977), còn bảo hộ, không ghi tên. **DOC10:896** "Ao cũ. Con ếch nhảy vào. Vang tiếng nước." không ghi tên Bashō, và rất gần một bản dịch quen thuộc có người dịch. Cách an toàn là in nguyên tác Latin *furu ike ya / kawazu tobikomu / mizu no oto* kèm dịch nghĩa do app tự viết. **DOC10:894** viết "Theo báo cáo, mỗi năm thế giới thải ra hàng trăm triệu tấn rác nhựa…" mà không nêu báo cáo nào, đúng vào năm học dạy trích dẫn và ghi nguồn. **`err10:919`** và **`cite10:936`** coi "thăm quan" là sai, trong khi đây là cặp từ còn tranh luận, nên cần `why` nêu quy ước theo từ điển nào hoặc thay bằng cặp không tranh cãi.

Ngoài ra còn các điểm sau. `err10:918` dùng câu trẻ con (*Tấm Cám*, *Thánh Gióng*, "Mẹ mua cho em chiếc áo"). `cite10:933–936` lạc 2 câu Hán Việt vào bộ trích dẫn. `author10:943` nói về UNESCO 1980 cần sửa lời sau khi kiểm. `list10` thiếu câu về "tác dụng" của chêm xen và liệt kê. Nhiều nhiễu lộ liễu như "Truyện trinh thám, tìm thủ phạm", "Quảng cáo muối ăn", "Ông bị mỏi tay". Lồng đèn lớp 10 (`lantern.js:66`, `:93`) vẫn hỏi **tục ngữ lớp 4** mỗi lượt lẻ và câu `RHET` có câu còn bảo hộ. `VIET_TASKS` (`:1255`) dừng ở lớp 5, nên **không có phần viết thật nào**: không dàn ý, không sửa câu, không báo cáo.

### Khoa học và Kĩ năng sống: rộng, nông, trộn mọi môn, nhãn người thật bằng 0

`SCI[10]` có 7 hàm cũ (`science.js:903`: `fallQ`, `newtonQ`, `kinQ`, `potQ`, `valQ`, `CELLBIO`, `mitosisQ`) và 20 bank `SCI10_Y` (`:2288–2536`), mỗi bank khoảng 12 câu. Trong 27 hàm chọn đều, Vật lí có 7, Hoá 4, Sinh 4, Lịch sử 3, Địa 3, KT&PL 2, Tin 2, Công nghệ 1, còn **Âm nhạc, Mĩ thuật, GDQP-AN không có hàm nào**. Không có bộ lọc theo tổ hợp. `SCI_TASKS` (`:3101–3145`) chỉ có tới lớp 5. Các trò `robot.js`, `aquarium.js`, `float.js` và `circuit.js` không có bản lớp 10.

Các lỗi cụ thể như sau. `science.js:2487` trả lời "Năm 2013", thiếu "(sửa đổi, bổ sung năm 2025)". Bank Pháp luật (`:2483–2495`) không có câu nào về Chủ tịch nước, Viện kiểm sát hay HĐND/UBND, tức đúng phần TT 17 vừa sửa. `:2464` gọi công nghiệp năng lượng là "bánh mì" của các ngành khác mà chưa có nguồn, nên phải kiểm với SGK Địa lí 10. Toàn `science.js` có **0 nhãn 👤**, trong khi lớp 10 có người thật ở `:2402` (Lê-ô-na đơ Vanh-xi, nhiễu Mi-ken-lăng-giơ, Pi-cát-xô, Van Gốc), `:2423` (Ngô Sĩ Liên, nhiễu Lê Văn Hưu, Nguyễn Trãi, Lê Quý Đôn) và `:2424` (Tuệ Tĩnh, nhiễu Hải Thượng Lãn Ông, Chu Văn An, Lương Thế Vinh). Tất cả đều đã mất, **không thấy người còn sống ở lớp 10**. Có câu trùng giữa hàm cũ và bank mới: `CELLBIO :880–883` với `:2375`, `fallQ :853` với `:2297`, `newtonQ :856` với `:2310`. `CELLBIO` viết "ADN" trong khi chương trình dùng "DNA". `valQ` (`:864–872`) sinh nhiễu "Chu kì v, …A" trùng đáp án khi số electron lớp ngoài bằng số lớp (Z = 4, Z = 13), nên chỉ còn 3 phương án. Nhiễu kiểu trẻ con có ở `:2301` ("Đo thật nhanh"), `:2394` ("Giữ bí mật"), `:2468` ("Sơn nhà máy màu xanh") và `:2474–2475` ("Bằng 0"). Bank lớp 10 không có tên tỉnh hay "cấp huyện", nên chưa vướng danh sách 34 tỉnh. Phương án "Bến Tre" ở `:1979` thuộc lớp 8, việc của V0i.

Kĩ năng sống lớp 10 (`lifeskills.js:432–451`, 20 câu) có năm câu cần sửa. `:438` dùng chữ "tình bạn khác giới", nên viết trung tính. `:439` (ảnh riêng tư) thiếu vế giúp đỡ. `:440` chỉ đưa 111, trong khi lớp 10 có em đã đủ 16 tuổi. `:444` sai ngưỡng xe điện. `:449` ghi "ngủ đủ 8 tiếng". Lớp 10 cũng thiếu câu về thuốc lá điện tử, làm thêm đúng luật, vay và thẻ, kiểm soát trong hẹn hò. Các câu này hiện có ở lớp 9 (`:430`) hoặc lớp 11 (`:456`, `:460–461`, `:464`, `:467`).

## Đề thi mới thành định dạng luyện êm: giữ hình thức, bỏ đồng hồ và thang điểm

Đề xuất là thêm hai kiểu câu vào `formats.js`, dùng chung cho Toán và Khoa học lớp 10–12. Sau này các môn khác có thể dùng lại.

**Chùm đúng/sai 4 ý.** Mỗi chùm có một bối cảnh và 4 mệnh đề a–d. Mỗi ý có một nút đôi Đ/S lớn, cao từ 48 px. Chạm xong, ý đúng hiện dấu ✓ nhẹ rồi khoá lại. Ý chưa đúng hiện dòng `why` của riêng ý đó, không âm báo, cho chọn lại. Kết thúc bằng một câu mô tả ("Cả 4 ý đã rõ"), **không hiện "3/4", không hiện thang 0,1/0,25/0,5/1**. Ý sai vào sổ ôn theo **từng ý**, không theo cả chùm. Mỗi chùm có ít nhất một ý Đ và một ý S, thứ tự xáo, để con không đoán theo mẫu "ĐĐSS". Định dạng này hợp nhất với mệnh đề và điều kiện cần/đủ, dấu tam thức, véc-tơ, thống kê, và với Khoa học. Căn cứ là cấu trúc Phần II của đề ([Tuyển Sinh Số](https://tuyensinhso.vn/tin-moi/thi-tot-nghiep-thpt-tu-2025-thay-doi-cach-cham-diem-bai-thi-trac-nghiem-c343787.html)) và bằng chứng luyện nhớ lại có phản hồi.

**Trả lời ngắn bằng bàn phím số trong app.** App tự vẽ bàn phím, không gọi bàn phím hệ thống, để màn hình iPad không nhảy bố cục. Bàn phím có 0–9, "−", ",", ⌫. Ô nhập nhận tối đa 4 kí tự, theo giả định chưa kiểm về số cột của phiếu. Đề luôn ghi rõ cách làm tròn. App so khớp **theo giá trị số**. Nếu con nhập giá trị đúng nhưng chưa làm tròn, app nhắc cách làm tròn chứ không tính là sai. Sai thì gợi ý ba nấc theo `QUY-TAC.md` §2: cách nghĩ, bước đầu, rồi bàn tay chỉ phím đầu tiên. App **không bao giờ hiện đáp số trước khi con tự làm**. Hàm làm tròn và hàm dấu trừ dùng chung của V0a lo phần định dạng.

**Không dựng "đề 22 câu 90 phút".** Ba định dạng chỉ trộn trong lượt luyện thường và trong "Ôn lớp 10 nhẹ nhàng". Chế độ này dùng lại L9-1: trộn ba mạch Toán, đọc trạng thái 🏫, ưu tiên câu tới hạn ở `review.js`, không để hai câu cùng chủ đề liền nhau, tiến bộ chỉ hiện ở trang bố mẹ, không có chữ "điểm", "đề thi thử", ⭐ hay đồng hồ. Ngữ văn không cần định dạng mới vì đề là tự luận; phần tương ứng là các xưởng dàn ý. Tôi chưa tìm được nghiên cứu nào về chùm Đ/S trong luyện tập không điểm, nên thiết kế này dựa trên quy tắc dự án và bằng chứng nhớ lại, chưa có số đo riêng.

## "Tổ hợp của em": chọn bất kì lúc nào, Lịch sử luôn bật, có lối khám phá

"Tổ hợp của em" nằm trong hồ sơ của con và chỉ hiện khi chọn lớp 10–12. Màn hình có 9 nút môn. **Lịch sử khoá ở trạng thái bật**, kèm chú thích "môn bắt buộc". Mặc định là "chưa chọn, xem tất cả". App **không chặn cứng ở 4 môn**, vì con có thể đang cân nhắc; chỉ có dòng chữ nhỏ "trường em thường cho chọn 4 môn". Tổ hợp lưu trong máy theo hồ sơ, không gửi đi đâu, đổi được bất kì lúc nào, đúng tinh thần "cho đổi môn nếu có nhu cầu" ([HOCMAI](https://huongnghiep.hocmai.vn/doi-mon-hoc-lua-chon-lop-10-nam-2026-bo-gd-dt-yeu-cau-nha-truong-dam-bao-quyen-loi-cho-hoc-sinh)).

Về kĩ thuật, không cần cấu trúc dữ liệu mới. `gradeGame` lọc `gens` theo tiền tố chủ đề sẵn có ("Vật lí:", "Hoá học:"…). Chỉ cần đổi topic của 7 hàm cũ ở `science.js:903` sang dạng có tiền tố môn. Công tắc **"khám phá môn chưa chọn"** chen 1–2 câu môn khác mỗi buổi, có nhãn 🔍, hợp với học sinh cuối lớp 9 đang chọn môn và nối tiếp L9-5. Ở trang bố mẹ, thanh "vững" chia theo môn đã chọn. **Âm nhạc và Mĩ thuật** không làm bank trắc nghiệm, chỉ hiện một "góc Nghệ thuật lớp 10" dẫn tới Studio và các trò nhạc, trò vẽ sẵn có. **GDQP-AN** nếu làm thì chỉ phần an toàn (sơ cứu, phòng cháy, giao thông), không vũ khí, không chiến thuật. Có làm hay không là việc anh/chị quyết.

## Mười lăm đợt làm: V0k sửa ngay, phần xây mới đợi sau L9-14

Nguyên tắc vẫn là đi theo lớp. **L10-0 chỉ sửa sai và gỡ rủi ro, nên thành bản V0k, nối ngay sau V0j**: một commit, test riêng. Thứ tự này bắt buộc vì `grade.js:50` lấy khoảng 1/6 câu lớp 10 từ ngân hàng lớp 9, và vì V0k dùng lại hàm dấu trừ, hàm làm tròn chung (V0a), `o7` đã xáo, danh sách nhãn theo lớp và danh sách đen tác quyền (V0j). **L10-1 trở đi làm sau L9-14**, vì cần `plane.js` (L8-2, L8-10, L9-10), khung bài nhiều bước (L9-10), hai xưởng dàn ý và thẻ chiến lược (L9-2, L9-11), bộ trộn của L9-1 và Xóm điện. Các đợt đầu là hạ tầng mà mọi môn dùng chung: tổ hợp, hai định dạng đề, chế độ ôn. Tiếp theo là thẻ an toàn (nếu anh/chị duyệt). Sau đó Toán và Ngữ văn đi theo học kì, Lịch sử (môn bắt buộc) đứng trước các mô phỏng môn tự chọn. Hai đợt cần kiểm luật nhiều nhất đứng cuối.

| Đợt | Đi sau | Nội dung chính | Thế giới | Cỡ |
|---|---|---|---|---|
| **L10-0 (V0k)** | V0j | `'teen'`/`why` cho Toán, Ngữ văn, Khoa học, Kĩ năng sống lớp 10; sửa `math.js:1476/1460/1489/1848–1856/1396/1421/1448`; rô-bốt chỉ véc-tơ; Ngữ văn bỏ sách cũ, sửa `STYLE:236`, DOC10:894/896; 👤, câu trùng, `valQ`, nhiễu; `dosFor`; test bốn lỗi chung | — | Vừa |
| **L10-1** | L9-14 | "Tổ hợp của em", lọc bank theo môn, 🔍 khám phá, góc Nghệ thuật, thanh vững theo môn ở trang bố mẹ | Hồ sơ, 🏠 | Vừa |
| **L10-2** | L10-1 | Hai định dạng mới trong `formats.js`: chùm Đ/S 4 ý, trả lời ngắn với bàn phím số; 20 chùm và 20 câu số đầu tiên cho Toán và Khoa học | 🏪 | Vừa |
| **L10-3** | L10-2 | "Ôn lớp 10 nhẹ nhàng": dùng lại bộ trộn L9-1, thêm ba định dạng | 🏪 | Nhỏ |
| **L10-4** | L10-3 | "Mối quan hệ lành mạnh", thẻ "Nếu ai đó doạ phát tán ảnh", "Tuần ngủ của em", lối tìm trợ giúp cho tuổi 16+ (**chủ dự án duyệt**) | Góc Bình tĩnh, 🏠 | Vừa |
| **L10-5** | L10-4 | Toán HK1: mệnh đề và tập hợp, hệ BPT, hệ thức lượng và giải tam giác, véc-tơ có mũi tên, rô-bốt cộng véc-tơ không lưới và hợp lực, sai số và quy tròn, tứ phân vị, phương sai | 🏪, 🤖 | Lớn |
| **L10-6** | L10-5 | Ngữ văn HK1 (a): thần thoại và sử thi, Bàn thi luật Đường luật, phiên âm *Thu hứng*, hai-cư, Phòng báo cáo nghiên cứu, trích dẫn – cước chú – tỉnh lược | 🌳 | Lớn |
| **L10-7** | L10-6 | Ngữ văn HK1 (b): Sân khấu chèo dưới gốc đa, Xưởng thuyết phục, nội quy và bài luận về bản thân, tiếng Việt thành bài sửa câu | 🌳 | Lớn |
| **L10-8** | L10-7 | Lịch sử 10 (bắt buộc): "Phòng trưng bày văn minh", sử liệu gốc và diễn giải, bốn cuộc cách mạng công nghiệp | 🌾 bến sông | Vừa |
| **L10-9** | L10-8 | Toán HK2: parabol và dấu tam thức, miền nghiệm trên `plane.js`, đường thẳng – đường tròn – conic, tổ hợp "chọn công cụ trước", sơ đồ cây, bài nhiều bước có bối cảnh | 🏪, 🐠 | Lớn |
| **L10-10** | L10-9 | Ngữ văn HK2: Bàn phiên âm *Bình Ngô đại cáo* và *Hiền tài là nguyên khí*, *Bảo kính cảnh giới 43*, Kính điểm nhìn, thơ tự do | 🌳 | Lớn |
| **L10-11** | L10-10 | "Bàn trượt Newton" (Vật lí): đoán trước rồi xem, đồ thị x–t và v–t, áp suất chất lỏng | Viện | Vừa |
| **L10-12** | L10-11 | "Xưởng nguyên tử" (Hoá) và "Phòng enzyme" (Sinh, sinh trưởng vi sinh vật) | Viện | Vừa |
| **L10-13** | L10-12 | "Tháng lương đầu tiên" (KT&PL tài chính cá nhân, tín dụng) (**chủ dự án duyệt**) | Xưởng 🔧 | Nhỏ |
| **L10-14** | L10-13 | "Bộ máy nhà nước 2025" (Hiến pháp sửa đổi, hai cấp, 34 tỉnh) (**sau khi kiểm NQ 203, TT 17 PL V; chủ dự án duyệt**) | Xưởng | Vừa |

L10-4 đứng sớm vì đây là phần an toàn có giá trị nhất cho tuổi 15–16. Nếu anh/chị chưa duyệt thì đợt này dời xuống cuối, các đợt khác giữ nguyên thứ tự.

### L10-0 (V0k): sửa nhỏ

**Toán (`js/math.js`, `js/grade.js`, `js/robot.js`).**
- `:1476`: loại trường hợp `x0*u2 === y0*u1`, hoặc thay phương án nhiễu đó bằng phương án đổi chỗ hai thành phần của véc-tơ chỉ phương.
- `:1460`: bọc đáp án bằng hàm dấu trừ chung. Tốt hơn là đổi sang dạng chuẩn √(ax² + bx + c) = dx + e có bước thử lại nghiệm, vì dạng hiện tại chỉ ở mức lớp 9.
- 5 dạng cũ ở `:1848–1856`: dùng hàm dấu trừ chung; bỏ "+ 0x", "+ 0", "1x"; tránh h = 0; xáo phương án của dạng lượng giác, hoặc đổi sang góc tù và góc bù, là nội dung đúng lớp 10.
- `:1489`: giới hạn n ∈ {4, 5}, hỏi kiểu "hệ số của a²b² trong (a + b)⁴".
- `:1396`: hạ xác suất mỗi phần tử thuộc A hoặc B xuống khoảng 0,4. `:1421–1422`: thêm bộ số côsin đã kiểm tay (góc 60°, AB = 16, AC = 6 cho BC = 14); bộ nào thêm mới đều phải tính lại. `:1448`: bỏ nhiễu mo + 13/15/17, thay bằng số trung bình và trung vị của dãy. `:1472`: thêm hệ số khác 3x + 4y.
- `:1474–1475`: giữ, gắn nhãn "mở rộng" và giảm trọng số; thêm câu nhận dạng phương trình chính tắc.
- Kiểm `gentle` của V0j phủ lớp 10–12. Viết `why` cho từng dạng `MATH10`, gợi cách nghĩ mà không lộ đáp án. Ví dụ: "Hai đường thẳng có cùng véc-tơ chỉ phương và chung một điểm thì là một"; "Điểm đầu của véc-tơ thứ hai trùng điểm cuối véc-tơ thứ nhất"; "Thứ tự có quan trọng không?"; "a > 0 thì tam thức âm ở đâu so với hai nghiệm?"; "Bình phương hai vế rồi thử lại nghiệm vào phương trình gốc".
- `grade.js:67`: bỏ chữ "bé" khi `Grown.on()`.
- Rô-bốt: `robot.js:62` bỏ đối xứng trục ở lớp ≥ 10, để lớp 10 chỉ dùng véc-tơ. `:126` bỏ "Bé". `:186` dùng hàm dấu trừ chung.
- Bể cá `aquarium.js:23`: lớp 10 tạm giữ `'prob'` và ghi rõ "ôn lớp 8". Khi `'prob2'` của lớp 9 có, thêm dạng "bắt 2 con không thả lại", là một bài tổ hợp.

**Ngữ văn (`js/viet.js`, `js/lantern.js`).**
- Viết `why` cho mọi ô `VIET10_X`. Ví dụ `err10`: "Thử thay từ ấy bằng nghĩa từ điển: câu còn hợp lí không?". `list10`: "Bỏ phần này đi: câu còn đủ ý không? Nếu còn, đó là phần chêm vào." `genre10`: "Truyện kể về thần hay về người anh hùng của cộng đồng?".
- `STYLE:236`: bỏ câu *Sang thu* và thêm "chùng chình qua ngõ" vào danh sách đen.
- DOC10:896: ghi tên Bashō, dùng nguyên tác Latin kèm dịch nghĩa do app tự viết. DOC10:894: ghi một nguồn đã kiểm, hoặc biến thành câu "bằng chứng này còn thiếu gì?".
- DOC10:891 và `:897`: ghi "(theo thần thoại Việt *Thần Trụ trời*)" và "(gợi theo nhân vật Thị Mầu, chèo *Quan Âm Thị Kính*)". Thay các nhiễu lộ ở `:891–898`. Thêm ba đoạn tự viết: một lời thoại chèo ngắn, một dòng phiên âm câu mở *Bình Ngô đại cáo* kèm dịch nghĩa tự viết, một đoạn có điểm nhìn chuyển.
- `err10:918–920`: thay câu tiểu học bằng câu bối cảnh THPT; xử lí "thăm quan"; thêm một bài kéo thả sửa câu vào `VIET_TASKS[10]`.
- `cite10:933–936`: dời câu Hán Việt và câu "tham quan" sang chỗ khác; thêm câu nhận diện tỉnh lược và cước chú trên đoạn văn thật.
- `author10:943`: sửa lời câu UNESCO sau khi kiểm.
- Bỏ khỏi `VIET[10]` (`:1205`): `worksQ(10)`, `MODE`, `STYLE`, `ARGUE`, `POEM_FORM`, `GENRE`. Giữ `rhetQ` và `hanViet` làm một ô ôn. Thêm `GENRE10` (nhận thể loại từ đoạn trích), `ARGUE10` (luận đề, luận điểm, lí lẽ, bằng chứng, dùng lại câu `ARGUE`), và `POEM10` khi luật Đường luật đã kiểm.
- `write10`: thay nhiễu lộ; thêm `VIET_TASKS[10]` dạng `order` cho dàn ý bài thuyết phục, các phần báo cáo nghiên cứu, các mục của một bản nội quy.
- Lồng đèn `lantern.js:66` và `:93`: lớp ≥ 10 hỏi chêm xen, liệt kê, lỗi dùng từ hoặc thể loại thay cho tục ngữ.

**Khoa học và Kĩ năng sống (`js/science.js`, `js/lifeskills.js`).**
- Truyền `gentle` trả `'teen'` từ lớp 6 cho Khoa học (`science.js:3147`) và `lifeDoDont` (`lifeskills.js:497–510`). Bỏ chữ "bé" ở `:509`.
- `dosFor` (`:494`) ở lớp ≥ 6: bỏ câu mầm non không gắn lớp và câu cách quá hai lớp.
- Gắn 👤 cho `science.js:2402`, `:2423`, `:2424`, gồm cả phương án nhiễu.
- Bỏ câu trùng trong `CELLBIO` và đổi "ADN" thành "DNA". Đổi topic của các hàm cũ sang dạng có tiền tố môn, chuẩn bị cho L10-1.
- `valQ`: sửa nhiễu trùng và kiểm còn đủ 4 phương án. Thay nhiễu vô lí ở `:2301`, `:2394`, `:2468`, `:2474–2475` bằng quan niệm sai thật (ví dụ "vật nặng rơi nhanh hơn").
- `:2464`: kiểm "bánh mì" với SGK; không chắc thì bỏ.
- Ba câu `lifeskills.js:438–440` sửa theo đề xuất ở phần sức khoẻ nhưng **chờ anh/chị duyệt câu chữ**.

**Test `grade10-l10-0`.**
- Toán: chạy mỗi bộ `MATH[10]` khoảng 20.000 lần. Không có gạch nối làm dấu trừ, không có "+ 0x", "1x". Phương trình tham số không có hai đáp án đúng (kiểm bằng toạ độ). n ≤ 5 ở nhị thức. Mọi dạng có `why`, và `why` không chứa đáp án. Rô-bốt lớp 10 không có đối xứng trục.
- Ngữ văn: 2.000 câu lớp 10 không có "Phương thức biểu đạt", "Phong cách ngôn ngữ", "Thao tác lập luận", *Chí Phèo*, *Số đỏ*, *Lượm*, "chùng chình qua ngõ", "Tấm Cám". Mọi đoạn có "ếch nhảy" mang tên Bashō. Mọi đoạn có "Bình Ngô" mang tên Nguyễn Trãi.
- Khoa học: mọi tên người có 👤. Không câu nào có dưới 4 phương án khác nhau, trừ câu Đ/S.
- Chung: lớp 10 không gọi `sfx.bad` hay `Mascot.oops` ở Toán, Ngữ văn, Khoa học và Kĩ năng sống; không có "bé" trong lời lớp ≥ 6. **Mọi phần tử DOS là mảng 6–7 phần tử**, thẻ "cô lao công" có mặt ở lớp 4, `:444` có "4 kW", `:449` có "8–10", `:2487` có "2025". Bốn điều cuối khoá lỗi chung đã chuyển cho phiên làm.

### L10-1: "Tổ hợp của em"

Như thiết kế ở phần trên. Test: chọn Lí–Hoá–Tin–KT&PL thì 1.000 câu Khoa học lớp 10 chỉ có các môn đó cộng Lịch sử (trừ câu 🔍 khi công tắc bật). Lịch sử không tắt được. Đổi tổ hợp có hiệu lực ngay ở lượt sau. Không gửi dữ liệu ra ngoài.

### L10-2 và L10-3: hai định dạng đề và "Ôn lớp 10 nhẹ nhàng"

Hai kiểu câu mới như phần định dạng đề. Lô đầu khoảng 20 chùm Đ/S (mệnh đề, dấu tam thức, véc-tơ, thống kê, cộng mỗi môn tự chọn 2 chùm) và 20 câu trả lời ngắn (giải tam giác làm tròn, xác suất, tổ hợp, phương sai). Test: trong 1.000 chùm sinh ra, không chùm nào toàn Đ hoặc toàn S; không có chuỗi "điểm", "/4", "0,25"; nhập "2,50" khớp đáp án "2,5"; nhập giá trị chưa làm tròn thì app nhắc, không tính sai; bàn phím không gọi bàn phím hệ thống. L10-3 nối hai định dạng vào bộ trộn của L9-1. Mạch Toán lớp 10 chia ba phần (Đại số – Giải tích, Hình học, Thống kê – Xác suất). Tỉ lệ để chỉnh được, vì chưa có con số chính thức cho lớp 10.

### L10-4: an toàn và sức khoẻ tuổi 15–16 (chủ dự án duyệt)

"Mối quan hệ lành mạnh" là các tình huống chọn cách nói "không", nhận ra hành vi kiểm soát (đọc trộm tin nhắn, cấm gặp bạn), tôn trọng khi người kia từ chối, viết trung tính về giới. Thẻ **"Nếu ai đó doạ phát tán ảnh"** có đủ bốn điều của OJJDP và eSafety, kèm lối đi: người lớn tin cậy, thầy cô tư vấn, 111 (dưới 16 tuổi), 113 khi bị đe doạ. "Tuần ngủ của em": con tự xếp giờ học, giờ dùng máy, giờ ngủ trên một tuần mẫu và thấy số giờ ngủ so với mốc 8–10 giờ. App không đo, không lưu, không bật nhắc. Có Thẻ cùng bố mẹ. App **không lưu lựa chọn của con, không chẩn đoán, không hỏi thang trầm cảm**. Thêm các việc lớp 10 còn thiếu (thuốc lá điện tử, làm thêm đúng 8 giờ/ngày và 40 giờ/tuần) sau khi anh/chị duyệt.

### L10-5 và L10-9: Toán HK1 và HK2

**HK1:** mỗi dạng là bộ sinh số ngẫu nhiên kèm `why`: mệnh đề đảo, tương đương, điều kiện cần/đủ (rất hợp với chùm Đ/S); phần bù và hợp hai khoảng; |A∪B| = |A| + |B| − |A∩B|; hệ BPT và bài lãi sản xuất; giá trị lượng giác góc bù; định lí sin; giải tam giác đo chiều cao tháp và khoảng cách qua sông, làm tròn bằng hàm chung; véc-tơ k·a, ba điểm thẳng hàng, góc giữa hai véc-tơ; quy tròn và sai số tương đối; tứ phân vị, phương sai, độ lệch chuẩn, giá trị bất thường. Véc-tơ hiển thị có mũi tên bằng span CSS (tránh kí tự kết hợp U+20D7 trên iPad cũ). Rô-bốt lớp 10 đi ba nấc theo bằng chứng Nguyen & Meltzer: cộng hai véc-tơ trên lưới, quy tắc ba điểm và hình bình hành không lưới, rồi "hợp lực kéo thuyền".

**HK2**, mở cả HK1 với người học CTST hoặc Cánh Diều: parabol kéo thả trên `plane.js` (đỉnh, trục, dấu tam thức tô màu theo đồ thị); miền nghiệm BPT hai ẩn (tô nửa mặt phẳng, kéo đỉnh đa giác để tìm cực trị F); conic thay a, b để xem hình đổi dạng, đúng yêu cầu "thực hành phần mềm" của chương trình. Tất cả chấm bằng số sau khi bắt lưới, không so điểm ảnh. Thêm hàm từng khúc (cước taxi), phương trình căn có thử lại nghiệm ngoại lai, góc giữa hai đường thẳng, đường tròn qua ba điểm, tiếp tuyến tại tiếp điểm. Tổ hợp **"chọn công cụ trước, tính sau"**: bước 1 hỏi "thứ tự có quan trọng không, có lặp không", bước 2 mới tính. Có cặp bài cùng lời giải khác mô hình (chọn, phân phối, chia nhóm) để nhắm đúng lỗi Batanero đo được. Sơ đồ cây cho "tung xúc xắc hai lần, tổng bằng 7". Bài nhiều bước có bối cảnh (cổng parabol, xe qua hầm, gói cước) dùng khung của L9-10.

### L10-6, L10-7 và L10-10: Ngữ văn theo trục Cánh Diều

Cánh Diều chia bài đúng theo thể loại, nên làm trục; chủ đề lệch kì mở cả hai kì.
- **L10-6, HK1 (a).** "Thuở các vị thần và người anh hùng": *Thần Trụ trời* kể lại bằng lời mới; đoạn tự viết gợi *Đăm Săn*; tóm tắt *I-li-át* ghi "theo Hô-me-rơ"; thẻ so sánh thần thoại và sử thi. **Bàn thi luật Đường luật**: tô bằng – trắc theo cột để thấy niêm, chạm tiếng vần, ghép cặp đối ở câu 3–4 và 5–6, kéo nhãn đề – thực – luận – kết. Bàn dùng thơ Nôm hết hạn có ghi tên (*Câu cá mùa thu*, *Tự tình*), và chỉ làm sau khi kiểm luật. Phiên âm *Thu hứng* kèm dịch nghĩa tự viết. Hai-cư Bashō bằng nguyên tác Latin. **Phòng báo cáo nghiên cứu** là chuỗi thao tác nhỏ: câu hỏi nghiên cứu → 3 phiếu nguồn tự viết (một nguồn yếu) → trích dẫn trực tiếp và gián tiếp → cước chú → đánh dấu tỉnh lược […] → kết luận có giới hạn. Đề tài lấy từ văn học dân gian ("vì sao tích Nghêu Sò Ốc Hến còn được diễn?"). Phần trình bày 2 phút quay trong Studio, không thêm tệp âm thanh.
- **L10-7, HK1 (b).** **Sân khấu chèo dưới gốc đa**: lời thoại chèo tự viết hoặc kể lại tích *Xúy Vân*, *Thị Mầu* bằng lời mới, ghi "theo chèo cổ", không chép bản chỉnh lí trong SGK. Con nhận vai (đào, kép, hề, mụ ác), tách lời nói, lời hát và chỉ dẫn sân khấu, so chèo với tuồng, rồi sân khấu hoá: chọn vai, kéo nhân vật lên sân khấu vẽ bằng canvas, nghe lời thoại bằng TTS trong máy. **Xưởng thuyết phục**: niềm tin của người nghe và lí do họ tin → luận điểm → lí lẽ → bằng chứng có nguồn → phản đề và đáp lại → lời kêu gọi không công kích. Đề trung tính: điện thoại trước giờ ngủ, AI viết hộ bài. **Văn bản thực dụng**: sửa câu mơ hồ trong nội quy thư viện ("không được làm ồn quá"), thêm biểu tượng; bài luận về bản thân chỉ lưu trong máy, không bắt viết chuyện riêng tư. Tiếng Việt thành bài kéo thả sửa câu. Văn bản thông tin về di sản dùng tên theo danh sách 34 tỉnh, thành.
- **L10-10, HK2.** **Bàn phiên âm – dịch nghĩa**: đoạn mở *Bình Ngô đại cáo* ("Nhân nghĩa chi cử, yếu tại an dân…") đặt cạnh dịch nghĩa từng chữ do app viết, hỏi luận đề nhân nghĩa và cấu trúc lập luận (tiền đề → thực tiễn → kết luận). *Hiền tài là nguyên khí của quốc gia* làm theo cùng cách. *Bảo kính cảnh giới 43* là thơ Nôm, trích bản phiên phổ biến có ghi tên, không chép chú thích. Câu hỏi đặc trưng: "bản dịch mất gì so với nguyên tác?". **Kính điểm nhìn**: một sự việc kể từ hai điểm nhìn bằng đoạn tự viết; con chỉ ra chỗ điểm nhìn chuyển. Hugo và Sê-khốp chỉ tóm tắt bằng lời mới. Nguyễn Tuân còn bảo hộ, không trích. Thơ tự do dùng thơ mẫu tự viết. Xưởng phân tích tác phẩm nối dàn ý đoạn khoảng 200 chữ của L9-2.

### L10-8, L10-11 → L10-14: Lịch sử và các mô phỏng môn tự chọn

**L10-8 "Phòng trưng bày văn minh"** đi tiếp chuyến đò bến sông. Mỗi phòng có một hiện vật do app tự vẽ (Ai Cập, Hy Lạp – La Mã, Ấn Độ, Trung Hoa, Đông Nam Á, Văn Lang – Âu Lạc, Chăm-pa, Phù Nam, Đại Việt). Con phân biệt **sử liệu gốc và diễn giải về sau**, đúng bài 1 KNTT "Hiện thực lịch sử và lịch sử được con người nhận thức". Con xếp mốc bốn cuộc cách mạng công nghiệp và ghép phát minh với cuộc cách mạng tương ứng. Người thật đều có 👤, không chân dung, không người còn sống, kể cả trong phương án nhiễu. Cộng đồng 54 dân tộc viết theo lời SGK, tôn trọng.

**L10-11 "Bàn trượt Newton"**: kéo xe trên mặt có hoặc không có ma sát; con **đoán quỹ đạo hay vận tốc trước**, rồi chạy, rồi chọn lời giải thích. Nhiễu là các quan niệm sai mà FCI chẩn đoán: có chuyển động thì phải có lực, vật nặng rơi nhanh hơn, lực và phản lực triệt tiêu nhau. Đồ thị x–t và v–t vẽ theo thời gian thực. Thêm màn áp suất chất lỏng theo độ sâu. **L10-12**: "Xưởng nguyên tử" ghép proton, neutron, electron thành đồng vị và cấu hình electron, kéo electron tạo ion hoặc cặp dùng chung; "Phòng enzyme" có thanh nhiệt độ và pH để đoán hoạt tính, cùng đường cong sinh trưởng vi sinh vật bốn pha. Hai trò này chưa có bằng chứng riêng; căn cứ là nguyên tắc đoán trước rồi xem. **L10-13 "Tháng lương đầu tiên"**: thu nhập ảo trong giới hạn 8 giờ/ngày và 40 giờ/tuần; con lập ngân sách, rồi so trả góp, "mua trước trả sau" và vay qua app lãi cao bằng tổng tiền phải trả. Không điểm, không xếp hạng, không nói về thẻ hay tài khoản ngân hàng khi chưa kiểm quy định cho tuổi 15–18. **L10-14 "Bộ máy nhà nước 2025"**: sơ đồ kéo thả Quốc hội, Chủ tịch nước, Chính phủ, Toà án, Viện kiểm sát, HĐND/UBND hai cấp tỉnh – xã, và 34 tỉnh, thành. Đợt này chỉ làm sau khi đọc toàn văn NQ 203/2025 và TT 17 PL V.

## Quyết định phiên nghiên cứu đã chốt

Chủ dự án đã giao quyền quyết, nên các điểm dưới đây đã chốt. Phiên làm không cần hỏi lại, trừ chỗ ghi "chủ dự án duyệt" hoặc "sau khi kiểm".

| Việc | Quyết định |
|---|---|
| Phạm vi | Lớp 10 ưu tiên thấp hơn MN → lớp 9. Chỉ L10-0 làm sớm vì người dùng đang gặp lỗi. |
| Thứ tự | L10-0 là **V0k**, nối sau V0j vì `grade.js:50` trộn câu lớp 9. L10-1 → L10-14 làm **sau L9-14**. |
| Lỗi chung | `lifeskills.js:293`, `:444`, `:449`, `science.js:2487` đã chuyển cho phiên làm. V0k thêm test khoá. |
| Môn tự chọn | "Tổ hợp của em" trong hồ sơ, chỉ hiện ở lớp 10–12; chọn và đổi bất kì lúc nào; mặc định xem tất cả; **Lịch sử luôn bật**; không chặn cứng 4 môn; công tắc tuỳ chọn "🔍 khám phá môn chưa chọn". |
| Âm nhạc, Mĩ thuật | Không làm bank; "góc Nghệ thuật lớp 10" dẫn tới Studio và trò sẵn có. |
| GDQP-AN | Nếu làm thì chỉ phần an toàn; **chủ dự án quyết có làm không**. |
| Định dạng đề | Chùm Đ/S 4 ý và trả lời ngắn là **định dạng luyện**: không điểm, không thang 0,1–1, không đồng hồ, sửa từng ý; mỗi chùm có ít nhất 1 Đ và 1 S. Không dựng đề 22 câu 90 phút. |
| Trả lời ngắn | Bàn phím số trong app, tối đa 4 kí tự có "−" và "," (giả định, chờ kiểm phiếu); so khớp theo giá trị; dấu phẩy thập phân; chưa làm tròn thì nhắc, không tính sai. |
| Ôn | "Ôn lớp 10 nhẹ nhàng" dùng lại L9-1, thêm ba định dạng. Ngữ văn không có chế độ ôn riêng, dùng lại máy móc L9-2. |
| Lời và phản hồi | Lớp ≥ 6 dùng `'teen'` ở Toán, Ngữ văn, Khoa học, Kĩ năng sống; `why` tự viết, hỏi cách nghĩ, **không lộ đáp án**; không "bé"; ⭐ vẫn ẩn. |
| Rô-bốt 🤖 | Lớp 10 chỉ véc-tơ (bỏ đối xứng trục); L10-5 thêm cộng hai véc-tơ không lưới và hợp lực. |
| Bể cá 🐠 | Tạm giữ `'prob'` ghi "ôn lớp 8"; khi có `'prob2'` thì thêm "bắt 2 con không thả lại" cho lớp 10. |
| Cân ⚖️ | Giữ `'sys'`; hệ ba ẩn chỉ là chuyên đề, không làm trước. |
| Mức chương trình | Nhị thức chỉ n = 4, 5; tiêu điểm conic giữ với nhãn "mở rộng"; đồng biến/nghịch biến thuộc lớp 10. |
| Ký hiệu | Véc-tơ có mũi tên bằng span CSS; dấu trừ và làm tròn qua hàm chung của V0a. |
| Ngữ văn, nguồn | **Tự phiên âm và tự dịch** *Bình Ngô đại cáo*, *Thu hứng*, *Hiền tài…*, hai-cư; thơ Nôm hết hạn trích nguyên văn có ghi tên, không chép chú thích; chèo kể lại "theo chèo cổ"; Hugo, Sê-khốp, Homer chỉ tóm tắt; Hữu Thỉnh, Nguyễn Tuân không trích. |
| Ngữ văn, sách cũ | Bỏ `worksQ(10)`, `MODE`, `STYLE`, `ARGUE`, `POEM_FORM`, `GENRE` khỏi lớp 10; thay bằng `GENRE10`, `ARGUE10`, `POEM10`. |
| Người thật | Ai cũng 👤; **không người còn sống, kể cả làm nhiễu**; không chân dung; tác giả văn học luôn ghi tên. |
| Địa danh | 34 tỉnh, thành theo NQ 202/2025; không dùng "cấp huyện". |
| Âm thanh | Không thêm tệp âm thanh; lời thoại chèo và trình bày dùng TTS trong máy. |
| Cần chủ dự án duyệt | Quan hệ và đồng thuận, ảnh riêng tư và bị doạ phát tán ảnh, 111 và lối thay thế cho tuổi 16+, chất gây nghiện, hình thể và giảm cân (`:450`), nội dung Hiến pháp 2025, tiền và làm thêm, câu chữ `lifeskills.js:438–440`. |

## Còn phải kiểm

| Việc | Vì sao |
|---|---|
| Toàn văn QĐ 764/QĐ-BGDĐT (thang chấm Đ/S) | Nguồn hiện là trang tin tuyển sinh; thuvienphapluat trả 403 |
| Phiếu Phần III có đúng 4 cột không | Giới hạn 4 kí tự của ô trả lời ngắn đang là giả định |
| Cấu trúc đề tốt nghiệp 2027 trở đi | Nguồn 2026 vẫn mô tả 3 phần, chưa có văn bản cho năm sau |
| Nguyên văn yêu cầu cần đạt Ngữ văn 10 (TT 32/2018 bản PDF của Bộ): lỗi liên kết là lớp 10 hay 11; thi luật Đường luật; yêu cầu chèo/tuồng; điểm nhìn; số văn bản đọc mở rộng | Bàn thi luật, Sân khấu chèo, Kính điểm nhìn đang dựa trên trí nhớ |
| Độ dài đoạn (~200 chữ) và bài (~600 chữ) trong đề THPT | Chưa đọc được câu hỏi đề 2025, 2026 (đề là ảnh) |
| Luật bằng – trắc, niêm, đối của *Câu cá mùa thu*, *Tự tình*; câu chữ phiên âm *Bình Ngô đại cáo*, *Thu hứng*, *Bảo kính cảnh giới 43* | Đối chiếu bản phổ biến trước khi trích; dịch nghĩa do app viết, chủ dự án duyệt |
| Tình trạng bảo hộ: người dịch hai-cư quen thuộc, bản dịch Ngô Tất Tố và các bản hiệu đính, Hàn Mặc Tử, Hữu Thỉnh | Danh sách đen và quyết định trích |
| Quy ước "tham quan / thăm quan" của từ điển bản mới | Sửa `err10:919`, `cite10:936` |
| Nguyên văn nghị quyết UNESCO 1980 về Nguyễn Trãi | Sửa `author10:943` |
| Số liệu rác nhựa có nguồn cho DOC10:894 | Hoặc giữ dạng "bằng chứng còn thiếu gì?" |
| Toàn văn NQ 203/2025 và TT 17/2025 Phụ lục V | Trước khi viết câu về Hiến pháp và bộ máy nhà nước (L10-14, `:2487`) |
| Mục lục Địa lí 10, Tin 10, Công nghệ 10, GDQP-AN 10, Âm nhạc 10, Mĩ thuật 10; bộ CD và CTST các môn khoa học | Mới có mục lục KNTT của Lí, Hoá, Sinh, Sử, KT&PL, HĐTN |
| Câu "bánh mì của công nghiệp" (`:2464`) và "văn minh Thăng Long" (`:2419`) | Chưa có nguồn SGK |
| 111 có nhận người đủ 16 tuổi tự gọi không; đường dây nào hợp cho tuổi 16–18 | Câu `lifeskills.js:440` và thẻ L10-4 |
| Quy định mở tài khoản, thẻ, ví điện tử ở tuổi 15–18 | Trước khi L10-13 nói về thẻ hay tài khoản |
| Văn bản hướng dẫn năm học 2026–27 về đổi môn tự chọn | Nguồn hiện chỉ là một bài báo |
| Mã AI lớp 10 trong QĐ 3439 | Khung chỉ thí điểm tiểu học và THCS; chưa thấy mã THPT |
| Hiển thị trên iPad: "x = −4 + 4t; y = …", ℝ, ∣, ⁿ, mũi tên véc-tơ | Mới kiểm bằng node, chưa chạy test giao diện |
| Hệ số gốc của Graham và cs. 2020, Kaiser và cs. 2022; nghiên cứu hiểu biết thống kê tuổi 15–16; media literacy | Một số con số lấy từ bảng tóm tắt thứ cấp |
| Hiệu quả của chùm Đ/S không điểm, Phòng báo cáo, Sân khấu chèo, Bàn phiên âm, Xưởng nguyên tử | Chưa có nghiên cứu về dạng app; đề xuất dựa trên chương trình và bằng chứng gián tiếp |
| Hiệu năng `plane.js` với miền nghiệm và conic trên iPad cũ | Đo khi làm L10-9 |

## Kết luận

Lớp 10 cho thấy một điều mà lớp 6–9 chưa lộ rõ: **app đã có nhãn đúng hơn nội dung**. Tên chủ đề Toán, Ngữ văn, Khoa học lớp 10 gần như khớp hết chương trình 2018, nhưng sau mỗi nhãn chỉ là câu một bước chọn 1 trong 4. Vì thế giá trị lớn nhất của lớp 10 không nằm ở thêm câu cho từng môn, mà ở **ba mảnh hạ tầng dùng chung**: một bộ lọc theo tổ hợp, hai định dạng câu mới, và một bộ kiểm nguồn gốc. Làm xong ba mảnh này, mọi lớp 11–12 sau đó đều có sẵn khung. Đây cũng là lí do L10-1 đến L10-3 đứng trước mọi nội dung môn.

Điều thứ hai: định dạng đề THPT mới, nhất là chùm đúng/sai, **hợp với quy tắc êm của dự án hơn câu chọn 1 trong 4**. Mỗi ý là một lần nhớ lại nhỏ có phản hồi riêng, đúng thứ bằng chứng ủng hộ. Phần duy nhất trái quy tắc là thang chấm không tỉ lệ, và phần đó bỏ đi được mà không mất gì về học. Cuối cùng, lỗi đáng sợ nhất tìm được trong đợt này là một dấu phẩy, không nằm ở lớp 10. Nó cho thấy test mỗi bản nên kiểm cả **hình dạng dữ liệu** (mọi phần tử là mảng đúng độ dài), không chỉ kiểm đáp án. Đây là kiểu kiểm rẻ nhất, và nó bắt được lỗi mà mọi lớp đều gặp.
