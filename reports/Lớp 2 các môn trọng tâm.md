# Lớp 2 cần hình, đoạn văn và diễn tập an toàn

Thông tư 101/2026 không sửa nội dung Toán, Tiếng Việt hay các môn khác của lớp 2. Nó chỉ sửa kế hoạch giáo dục cấp tiểu học và môn Ngoại ngữ ([hethongphapluat – TT 101/2026](https://hethongphapluat.com/thong-tu-101-2026-tt-bgddt-75ec05f45dc8e966158049ce4fb76746.html)), nên chuẩn để so vẫn là chương trình 2018. So với chuẩn đó, Bé Học Vui đã có **tên** gần đủ chủ đề lớp 2, nhưng thiếu đúng ba thứ mà lớp 2 dồn sức nhiều nhất. Thứ nhất là **hình để hiểu toán có nhớ**: khối trăm – chục – đơn vị, mảng chấm cho phép nhân, sơ đồ đoạn thẳng cho bài toán lời văn. Thứ hai là **đọc trơn và viết đoạn**: lớp 2 phải đọc 60–70 tiếng/phút và viết đoạn 4–5 câu, nhưng app chỉ có trắc nghiệm, còn Studio "Bé đọc to" vẫn đưa bé lớp 2 câu đồng dao mầm non. Thứ ba là **các mạch an toàn và cơ thể mới của lớp 2**: ngộ độc, thiên tai kèm luyện tập ứng phó, lạc đường, cơ quan bên trong cơ thể. Ngoài ra còn bốn lỗi chung giống lớp 1. Bài vẫn trộn cả năm học vào một rổ. Toán, Tiếng Việt vẫn kêu âm báo sai, và trò 🕐 Đồng hồ & tiền cũng vậy, mà chưa kế hoạch nào sửa trò này. Có câu sai cấp (đồng hồ bước 5 phút, "ngày 34"). Khoa học lớp 2 bị ghép từ hai đợt nên trùng câu. Bằng chứng mạnh nhất cho tuổi 7–8 là đọc to lặp lại, dạy viết theo chiến lược (SRSD), giải toán lời văn theo lược đồ, trục số trống và mảng. Tôi đề xuất sáu đợt **L2-0 → L2-5**. Đợt sửa nhỏ L2-0 gộp ngay vào V0. Năm đợt còn lại làm sau khi xong lớp 1 (V1–V6, TG0–TG6), mỗi đợt dùng lại bộ máy mà đợt lớp 1 tương ứng đã dựng.

## Phần dành cho chủ dự án: tám điều cần biết

Phần này viết ngắn, không dùng thuật ngữ. Chi tiết, nguồn và dòng mã ở các phần sau.

**Một: chương trình lớp 2 khác vài điều so với điều ta hay nghĩ.** Lớp 2 **chưa học mi-li-mét** (mm học ở lớp 3). Lớp 2 **không học "khoảng thời gian"**. Đồng hồ chỉ cần đọc khi **kim phút chỉ số 3 hoặc số 6**, tức giờ đúng, giờ 15 phút và giờ rưỡi; trò đồng hồ của app lại ra cả bước 5 phút. Tiền Việt Nam **có** ở lớp 2 nhưng chỉ ở mức "nhận biết qua hình ảnh một số tờ tiền". Lớp 2 **phải học** tính có hai dấu cộng, trừ (làm từ trái sang phải), và app chưa có bài này. Lớp 2 chưa học số chẵn, số lẻ, nhưng app lại để bài này ở lớp 2 ([CT 2018 Toán lớp 2 – navi.edu.vn](https://navi.edu.vn/thu-vien/wp-content/uploads/2024/08/chuong-trinh-moi-gdpt-2018-mon-toan-lop-2.pdf)).

**Hai: ở trường, HK1 lớp 2 chỉ quanh số đến 100, app thì đưa số đến 1000 ngay từ tháng 9.** Theo bộ Kết nối tri thức, 90 tiết HK1 gần như toàn bộ là cộng trừ có nhớ trong 20 và 100, kg, lít, hình phẳng. Nhân chia, số đến 1000 và cộng trừ trong 1000 là HK2 ([Hoatieu – PPCT Toán 2 KNTT](https://hoatieu.vn/phan-phoi-chuong-trinh-mon-toan-lop-2-sach-ket-noi-tri-thuc-voi-cuoc-song-208614)). Trong app, khoảng 9 trên 26 bộ câu lớp 2 là nội dung HK2.

**Ba: Toán lớp 2 hầu như chỉ có chữ.** Bé 7 tuổi hiểu "có nhớ" khi tự tay đổi 10 khối lẻ thành 1 thanh chục, hiểu phép nhân khi thấy các hàng bằng nhau, giải được bài "ít hơn" khi thấy hai thanh dài ngắn. Ngôi làng đã có khối trăm – chục – đơn vị, Bể cá đã có đàn cá bằng nhau; chỉ cần đem các hình này vào bài học.

**Bốn: Tiếng Việt lớp 2 trong app đang dạy "biết về" chữ, còn trường dạy "dùng" chữ.** App có nhiều bài phân loại từ, chọn dấu câu. Cái lớp 2 cần nhất là **đọc to nhiều lần một đoạn cho trơn**, **viết đoạn 4–5 câu**, và **đọc văn bản thông tin** (mục lục, thời gian biểu). Cả ba đều chưa có.

**Năm: an toàn lớp 2 có ba bài mới quan trọng.** Đó là *thứ lạ không nếm* (năm 2025, 32 học sinh tiểu học ở Tuyên Quang uống nhầm thuốc diệt chuột vì tưởng là siro), *khi bão lũ đến* (cả nhà cùng tập), và *lạc đường, ai giúp được con*. App có câu hỏi về ngộ độc, nhưng lại hỏi bé "cất thuốc diệt chuột ở đâu", vốn là việc của bố mẹ.

**Sáu: trò 🕐 Đồng hồ & tiền vẫn "phạt".** Chỉnh giờ sai, trả tiền thiếu hay chọn sai tiền thừa đều kêu âm báo sai và gấu buồn. Kế hoạch V0 và TG0 chưa có trò này trong danh sách sửa. Tôi đã đưa nó vào đợt L2-0.

**Bảy: không cần thêm tệp âm thanh nào.** Giọng máy đọc được đoạn văn, đổi cao độ cho lời nhân vật, và đọc đánh vần tiếng khó khi bé chạm vào (phương án B anh/chị đã chốt). Tiếng song loan, maracas thì tổng hợp ngay trong máy.

**Tám: tôi đã tự chốt các điểm còn mở** (xem mục "Quyết định phiên nghiên cứu đã chốt"). Chỉ còn hai việc cần anh/chị xem bằng mắt hoặc bằng tai trước khi làm: mẫu nét chữ hoa viết tay, và giọng máy trên iPad đọc lời nhân vật có tự nhiên không.

## Chương trình lớp 2 gọn hơn ta tưởng ở đo lường, nặng hơn ở tính toán

### Toán: 175 tiết, trọng tâm là cộng trừ có nhớ, rồi mới tới nhân chia

Văn bản yêu cầu cần đạt lớp 2 chia bốn mạch ([CT 2018 Toán lớp 2](https://navi.edu.vn/thu-vien/wp-content/uploads/2024/08/chuong-trinh-moi-gdpt-2018-mon-toan-lop-2.pdf)). **Số và phép tính** gồm: đọc, viết, so sánh số đến 1000; viết số thành tổng trăm, chục, đơn vị; tia số; ước lượng số đồ vật theo nhóm chục; tên các thành phần của phép cộng, trừ; cộng trừ có nhớ không quá một lượt trong 1000; **"tính toán trong trường hợp có hai dấu phép tính cộng, trừ (theo thứ tự từ trái sang phải)"**; ý nghĩa và thành phần của phép nhân, chia; bảng nhân, chia 2 và 5; bài toán một bước (thêm, bớt, nhiều hơn, ít hơn). **Hình học** gồm điểm, đoạn thẳng, đường cong, đường thẳng, đường gấp khúc, ba điểm thẳng hàng "thông qua hình ảnh trực quan"; tứ giác; khối trụ, khối cầu; vẽ đoạn thẳng có độ dài cho trước; gấp, cắt, ghép hình. **Đo lường** gồm kg, lít, dm – m – km, "một ngày có 24 giờ; một giờ có 60 phút", số ngày trong tháng, **"Nhận biết được tiền Việt Nam thông qua hình ảnh một số tờ tiền"** và **"Đọc được giờ trên đồng hồ khi kim phút chỉ số 3, số 6"**. **Thống kê – xác suất** gồm kiểm đếm, biểu đồ tranh, và "có thể, chắc chắn, không thể" qua "thí nghiệm, trò chơi" (cùng nguồn).

Bảng dưới là những chỗ hay bị nhớ sai.

| Hay nghĩ | Văn bản thật | Trong app |
|---|---|---|
| Lớp 2 học mm | **Không có mm**; mm ở lớp 3 | Đúng: mm ở lớp 3 (`math.js:430`, `math.js:582`) |
| Lớp 2 học khoảng thời gian | **Không có**; gần nhất là "sắp xếp thời gian biểu" trong phần trải nghiệm | Không có, đúng |
| Đồng hồ đọc theo bước 5 phút | Chỉ khi kim phút chỉ **số 3, số 6** (giờ đúng, :15, :30) | **Sai cấp**: `clockmoney.js:84` lớp 2 trộn `:45` và `FIVES`; `math.js:376` hỏi "kim phút chỉ số 9" |
| Lớp 2 tính tiền, trả tiền thừa | Chỉ **nhận biết tờ tiền qua hình** | Trò 🕐 lớp 2 có tiền thừa (`clockmoney.js:279`, `:343-366`): vượt chuẩn nhưng chấp nhận được nếu không phạt |
| Hai dấu phép tính để lớp 3 | **Bắt buộc ở lớp 2** | Thiếu hẳn |
| Số chẵn, số lẻ ở lớp 2 | **Không có** ở lớp 2 | `math.js:1917` đặt ở lớp 2; app đã có chẵn lẻ ở lớp 4 (`math.js:696`) |

Ba bộ sách đi chung một trục số ([VietJack – Toán 2 KNTT](https://vietjack.com/toan-2-ket-noi/ly-thuyet-toan-lop-2.jsp); [VietJack – Toán 2 Cánh Diều](https://vietjack.com/toan-2-canh-dieu/index.jsp)). **HK1** là cộng trừ qua 10 trong 20, rồi có nhớ trong 100, kèm kg, lít và hình phẳng. **HK2** là nhân chia 2 và 5, số đến 1000, cộng trừ trong 1000, m, km, khối trụ – khối cầu. Các bộ chỉ lệch nhau ở bốn chủ đề nhỏ. Giờ – lịch: KNTT dạy HK1, Cánh Diều HK2. Thống kê: Chân trời sáng tạo dạy HK1, hai bộ kia cuối HK2. dm: KNTT dạy HK2, hai bộ kia HK1. Tiền: KNTT dạy HK2, chỉ **1 tiết** (Bài 56, tiết 134); thống kê – xác suất cả năm chỉ 5 tiết ([Hoatieu – PPCT KNTT](https://hoatieu.vn/phan-phoi-chuong-trinh-mon-toan-lop-2-sach-ket-noi-tri-thuc-voi-cuoc-song-208614)). Vì vậy app nên chia theo trục số chung, còn bốn chủ đề lệch thì mở ở cả hai kì.

### Tiếng Việt: lớp 2 là năm đọc tự động và viết thành đoạn

Chuẩn đọc lớp 2 là **"60 - 70 tiếng trong 1 phút"**, ngắt nghỉ đúng dấu câu và nhịp thơ, **phân biệt lời nhân vật với lời người kể**, đọc thầm. Mỗi năm bé đọc mở rộng **ít nhất 35 văn bản văn học và 18 văn bản thông tin**. Văn bản thông tin gồm mục lục, thời khoá biểu, thời gian biểu, văn bản giới thiệu loài vật hoặc đồ vật, văn bản hướng dẫn. Viết chính tả nghe – viết **50–55 chữ trong 15 phút**, viết đúng chữ hoa, và **"viết đúng một số từ dễ viết sai do đặc điểm phát âm địa phương"**. Viết đoạn **khoảng 4–5 câu, có gợi ý**, theo bốn kiểu: thuật lại việc, tả đồ vật, nói tình cảm với người thân, giới thiệu loài vật hoặc đồ vật. Quy trình là xác định nội dung, viết nháp rồi sửa. Phần kiến thức có **tên chữ cái (a, bê, xê) khác với âm (a, bờ, cờ)**, từ chỉ sự vật, hoạt động, đặc điểm, và công dụng của dấu chấm, chấm hỏi, chấm than, dấu phẩy ([Hoatieu – CT GDPT môn Ngữ văn](https://hoatieu.vn/chuong-trinh-giao-duc-pho-thong-tong-the-mon-ngu-van-161474)). Các cách gọi "câu giới thiệu, câu nêu hoạt động, câu nêu đặc điểm" là của sách giáo khoa, không có trong văn bản chương trình; Cánh Diều vẫn dùng mẫu "Ai (cái gì, con gì) là gì?" ([Hoatieu – YCCĐ Cánh Diều lớp 2](https://hoatieu.vn/yeu-cau-can-dat-cac-mon-lop-2-sach-canh-dieu-210278)).

Tốc độ 60–70 tiếng/phút **gần gấp đôi** mốc lớp 1 (40–60). Ba bộ sách cùng một hướng chủ điểm. **HK1 xoay quanh bản thân, trường, bạn bè, gia đình. HK2 chuyển sang thiên nhiên, con vật, mùa, quê hương, đất nước** ([VietJack – mục lục KNTT](https://vietjack.com/tieng-viet-lop-2/index.jsp); [VietJack – CTST](https://vietjack.com/tieng-viet-2-chan-troi/index.jsp); [Hoatieu – SGV Cánh Diều](https://hoatieu.vn/muc-luc-sach-giao-vien-tieng-viet-2-209279)). App nên dùng 8 chủ điểm chung tự đặt tên: Em lớn lên · Trường lớp · Bạn bè & tuổi thơ · Gia đình | Thiên nhiên & bốn mùa · Con vật & cây · Quê hương & con người Việt Nam · Trái Đất xanh. Truyện và đoạn đọc đều tự viết, không chép sách.

### Các môn khác: cơ thể nhìn từ bên trong, tiền, thiên tai, cảm xúc

Tự nhiên và Xã hội 2 (KNTT) vẫn có 6 chủ đề như lớp 1, nhưng thêm nhiều bài mới. Gia đình có **các thế hệ trong gia đình, nghề của người lớn, phòng tránh ngộ độc khi ở nhà, giữ sạch nhà ở**. Trường học có **an toàn khi ở trường, giữ vệ sinh trường học**. Cộng đồng có **hoạt động mua bán và thực hành mua bán hàng hoá**. Thực vật và động vật có **nơi sống và bảo vệ môi trường sống**. Con người và sức khoẻ có **cơ quan vận động, hô hấp, bài tiết nước tiểu**, mỗi cơ quan một bài "tìm hiểu" và một bài "chăm sóc, bảo vệ". Trái Đất và bầu trời có **các mùa, thiên tai thường gặp và luyện tập ứng phó** ([Hoatieu – PPCT lớp 2 KNTT các môn](https://hoatieu.vn/tai-lieu/phan-phoi-chuong-trinh-lop-2-sach-ket-noi-tri-thuc-voi-cuoc-song-208645)).

Đạo đức 2 chuyển trọng tâm từ tự chăm sóc sang **quản lí bản thân và quan hệ**, gồm quê hương, kính thầy yêu bạn, **quý trọng thời gian**, **nhận lỗi và sửa lỗi**, bảo quản đồ dùng, **cảm xúc và kiềm chế cảm xúc tiêu cực**, **tìm kiếm sự hỗ trợ** (ở trường, ở nhà, nơi công cộng), tuân thủ quy định nơi công cộng (cùng nguồn). Hoạt động trải nghiệm 2 thêm "Quý trọng đồng tiền", "Câu chuyện lạc đường", "Phòng tránh bị bắt cóc", "Chia sẻ khó khăn với người khuyết tật", "Lao động an toàn". Âm nhạc 2 có **Đọc nhạc Bài số 1–3**, nhạc cụ **song loan**, **maracas** và thường thức **đàn bầu**. Mĩ thuật 2 học các yếu tố tạo hình: **nét, hình, mảng màu, khối**. Giáo dục thể chất 2 thêm đội hình vòng tròn, và ở HK2 có **dẫn bóng, tung bắt bóng, tâng cầu** (cùng nguồn). Mạch "tìm sự trợ giúp" lặp ở cả ba môn Đạo đức, Hoạt động trải nghiệm và Tự nhiên và Xã hội, nên app chỉ cần làm **một bộ "Ai giúp được con?" dùng chung**.

## Bé 7–8 tuổi học nhanh nhất khi được làm bằng tay, đọc lại và viết theo bước

### Toán: khối, trục số trống, mảng và lược đồ

**Khối thập phân có kích thước thật** là nền của cộng trừ nhiều chữ số. Ở 42 lớp 2 trong nghiên cứu của Fuson, khi các bước tính được giải thích bằng kích thước khối, làm trên khối rồi mới ghi bằng chữ số, phần lớn học sinh học được ít nhất phép cộng 4 chữ số, và nhiều em ở 35 lớp học được cả phép trừ 4 chữ số ([NCTM JRME 1997 – Fuson và cs.](https://nctm.org/Publications/journal-for-research-in-mathematics-education/1997/Vol28/Issue2/Children_s-Conceptual-Structures-for-Multidigit-Numbers-and-Methods-of-Multidigit-Addition-and-Subtraction)). Nghiên cứu này chưa có hệ số hiệu ứng, nên chỉ xếp mức vừa. EEF cũng khuyên dùng đồ dùng và hình biểu diễn cho lứa tuổi này ([EEF – Maths KS2–3](https://educationendowmentfoundation.org.uk/tools/guidance-reports/maths-ks-2-3/)). Điều này có nghĩa là bài "có nhớ" phải cho bé **tự đổi 10 lẻ ↔ 1 chục** ở cả phép cộng lẫn phép trừ (tháo bó), không chỉ xem hình.

**Trục số trống** là cầu nối từ khối sang tính nhẩm. Klein, Beishuizen và Treffers (1998) so hai chương trình tính nhẩm cho 275 học sinh lớp 2 ở Hà Lan và kết luận trục số trống là "mô hình rất mạnh" cho cộng trừ trong 100 ([NCTM JRME 1998 – Klein và cs.](https://nctm.org/Publications/journal-for-research-in-mathematics-education/1998/Vol29/Issue4/The-Empty-Number-Line-in-Dutch-Second-Grades_-Realistic-Versus-Gradual-Program-Design)). Bé nhảy +10, +10, +5 trên một dây không vạch. Trò 🌉 trong app đã có dây không vạch, chỉ cần dùng cho lớp 2.

**Mảng và nhóm bằng nhau** dạy ý nghĩa phép nhân tốt hơn trục số. Barmby và cs. (2009) thấy mảng giúp trẻ tiểu học lập luận về phép nhân, dù có em khó thấy được ý toán trong mảng ([Durham – Barmby 2009](https://dro.dur.ac.uk/5458)). Một nghiên cứu đo chuyển động mắt, mẫu nhỏ, thấy trục số gợi tư duy nhân kém hơn hình nhóm bằng nhau và mảng ([Durham – Bolden và cs. 2015](https://durham-repository.worktribe.com/output/1453329/how-young-children-view-mathematical-representations-a-study-using-eye-tracking-technology)). App phải giữ quy ước sách Việt: thừa số thứ nhất là số trong mỗi nhóm (2 + 2 + 2 = 2 × 3).

**Giải toán lời văn theo lược đồ** có bằng chứng mạnh nhất. Một thử nghiệm ngẫu nhiên ở lớp 2 tại 21 trường được WWC xếp "đạt chuẩn không bảo lưu" ([WWC Study 94764](https://ies.ed.gov/ncee/WWC/Study/94764)). Tổng hợp 52 nghiên cứu can thiệp giải toán lời văn ở tiểu học cho **g ≈ 0,81** sau khi bỏ giá trị ngoại lai ([Penn State – meta-analysis](https://pure.psu.edu/en/publications/a-meta-analysis-of-mathematics-word-problem-solving-interventions/)). Riêng **sơ đồ đoạn thẳng** giúp ở cả câu thuận lẫn câu ngược nghĩa, và giúp nhiều nhất ở câu ngược nghĩa, ví dụ "Lan có 30, **ít hơn** Nam 5" mà phải làm phép cộng ([Springer ESM 2022 – de Koning và cs.](https://link.springer.com/article/10.1007/s10649-022-10150-8)). Nghiên cứu này làm với lớp 5, nên áp cho lớp 2 là mức vừa.

**Không đồng hồ đếm ngược.** Lo âu toán đã có từ lớp 1–2 (ghi chú lớp 1). Lời khuyên bỏ bài tính giờ của Boaler là ý kiến chuyên gia, chưa phải bằng chứng nhân quả ([Stanford News 2015](https://news.stanford.edu/stories/2015/01/math-learning-boaler-012915)). Luyện xen kẽ giúp nhớ lâu hơn luyện theo khối ở lớp 3–4 ([NSF PAR 10518320](https://par.nsf.gov/servlets/purl/10518320)). Truy hồi có lợi khoảng 0,5 SD, nhưng gần như vô ích nếu bé không nhớ ra được mà cũng không có phản hồi ([PMC10950551](https://pmc.ncbi.nlm.nih.gov/articles/PMC10950551)). Vì thế bảng nhân 2 và 5 nên luyện rải nhiều ngày, đo tốc độ ngầm như đã chốt cho lớp 1, và sai thì có gợi ý ngay.

### Tiếng Việt: đọc lại có hướng dẫn, viết theo SRSD, chữ sáng chỉ là giàn đỡ

**Đọc to lặp lại có hướng dẫn** là bằng chứng chắc nhất cho đọc trơn. Hội đồng Đọc quốc gia Mỹ (NRP) đo được hiệu quả trung bình **0,41** ([NRP chương 3 – NICHD](https://www.nichd.nih.gov/sites/default/files/publications/pubs/nrp/Documents/ch3.pdf)). Phân tích gộp của Therrien (2004) cho **0,75 về đọc trơn và 0,73 về đọc hiểu**, chủ yếu đo trên chính bài đã đọc lại; với bài mới, mức tiến bộ thấp hơn ([ASHA Evidence Map](https://apps.asha.org/EvidenceMaps/Articles/ArticleSummary/903ec865-92fd-4ca5-9cea-8534b161420a); [PMC5097019](https://pmc.ncbi.nlm.nih.gov/articles/PMC5097019)). Với trẻ Việt, đọc trơn đoạn giải thích riêng **47%** khác biệt về đọc hiểu cuối lớp 1 ([Pham & Snow 2021](https://pmc.ncbi.nlm.nih.gov/articles/PMC7963025)). Nghĩa là ở lớp 2, muốn hiểu bài thì trước hết phải đọc trơn.

**Chữ sáng theo giọng phải rút dần.** Máy đọc cho nghe giúp đọc hiểu ở người đọc khó với **d = 0,35** ([PMC5494021 – Wood và cs. 2018](https://pmc.ncbi.nlm.nih.gov/articles/PMC5494021)). Nhưng tổng hợp 30 nghiên cứu (1.945 người) cho thấy đọc kèm nghe so với tự đọc chỉ có lợi ích **"trivial"**, tức gần như bằng không ([ERIC EJ1403866 – Clinton-Lisell 2023](https://files.eric.ed.gov/fulltext/EJ1403866.pdf)). Cho nên chữ sáng chỉ nên là giàn đỡ: lần đọc đầu sáng từng tiếng, lần hai sáng theo câu, lần ba tắt sáng để bé tự đọc, chạm vào tiếng khó mới nghe.

**Dạy viết theo chiến lược có tự điều chỉnh (SRSD)** cho hiệu quả rất lớn ở lớp 2–3. Trong một thử nghiệm ngẫu nhiên với giáo viên lớp 2–3, hiệu quả là **0,89–1,65** về số phần đủ của bài và chất lượng truyện, cả ngay sau khi học lẫn khi kiểm tra lại sau một thời gian ([Reading Rockets – SRSD lớp 2](https://www.readingrockets.org/resources/resource-library/effects-self-regulated-strategy-development-writing-performance-second-0); [WWC 74401](https://ies.ed.gov/ncee/WWC/Study/74401)). **Ghép câu** có hiệu quả ở lớp 2–4 ([ASU – sentence combining](https://asu.elsevierpure.com/en/publications/the-effect-of-sentence-combining-instruction-with-second-to-fourt)), nhưng phải luyện đủ lượt thì trẻ mới nhập tâm được ([Springer 2021 review](https://link.springer.com/article/10.1007/s11145-021-10135-8)). Ghép "Vườn có cam. Vườn có bưởi." thành "Vườn có cam, bưởi." trúng luôn yêu cầu dùng dấu phẩy của lớp 2.

**Chính tả theo vùng** có cơ sở trong nước. Học sinh tiểu học sai theo vùng ở các cặp l/n, ch/tr, s/x, d/gi/r, v/d/gi, và bài chữa lỗi nên dựng theo cặp dễ nhầm của vùng ([VJOL – Tạp chí GD&ĐT](https://vjol.info.vn/tctbgd/article/download/101478/85607)). Nhận thức từ ghép chỉ góp phần rõ vào đọc hiểu từ khoảng lớp 5 ở trẻ Trung Quốc ([Frontiers 2019](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2019.00054/pdf)), nên lớp 2 không cần đặt trọng tâm vào phần này.

### Các môn khác: nhắm vào quan niệm sai, diễn tập cùng gia đình, phòng ngộ độc là việc của người lớn

**Cơ thể bên trong.** Hiểu biết về cơ quan bên trong tăng dần theo tuổi, và có cơ quan được biết nhiều hơn hẳn các cơ quan khác ([UCL – Reiss & Tunnicliffe 2001](https://discovery-pp.ucl.ac.uk/id/eprint/10000114)). Ý tưởng hình thành lúc nhỏ thì "bám dai" ([RSB – Tunnicliffe](https://www.rsb.org.uk/images/Whats_inside_5.pdf)). Các quan niệm sai hay gặp: không khí chỉ hít vào thở ra chứ không để làm gì; ống dẫn khí nối phổi với tim; có "hai ống riêng", một cho phân, một cho nước tiểu; cơ thể là cái bình rỗng chứa thức ăn ([SciMAP – Allen 2010](https://wordpressua.uark.edu/scimap/?p=484)). Vì vậy bài nên dạy theo **đường đi** (không khí vào mũi, qua khí quản, xuống phổi; nước uống thành nước tiểu qua thận, bàng quang) và hỏi thẳng vào các quan niệm sai, không chỉ hỏi tên cơ quan.

**Thiên tai.** Tổng quan 35 nghiên cứu cho thấy phần lớn chương trình giáo dục thiên tai cho trẻ được coi là "hiệu quả" vì trẻ trả lời đúng nhiều hơn. Bằng chứng rằng chương trình làm gia đình chuẩn bị tốt hơn hay giúp trẻ tự bảo vệ được thì **còn rất hạn chế** ([IAEM – Johnson và cs. 2014](https://www.iaem.org/portals/25/documents/Evaluations-of-Disaster-Education-Programs-for-Children-Methodological-Review-2014.pdf)). Cách có bằng chứng tốt nhất là kết hợp lí thuyết với thực hành ở trường, gia đình và cộng đồng ([Codreanu và cs. 2014](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/3B2B45CD3D163762DCB853418AE345BD/S1049023X14001083a.pdf/does-disaster-education-of-teenagers-translate-into-better-survival-knowledge-knowledge-of-skills-and-adaptive-behavioral-change-a-systematic-literature-review.pdf)). Năm 2025, hơn **3 triệu học sinh Việt Nam** bị gián đoạn việc học vì thiên tai khí hậu, chủ yếu là bão và lũ ([UNICEF Việt Nam](https://www.unicef.org/vietnam/press-releases/more-171-million-students-had-their-schooling-disrupted-climate-hazards-2025-over-3)). Trong app, bài diễn tập chỉ là phần bổ trợ. Phần tạo ra hành vi là **nhiệm vụ cả nhà cùng làm**: chọn chỗ trú, học số điện thoại, chuẩn bị túi đồ.

**Ngộ độc.** Theo WHO, thuốc là nguyên nhân ngộ độc phổ biến nhất ở trẻ nhỏ, và phần lớn ca ngộ độc phòng được ([NCBI – WHO World report on child injury prevention](https://ncbi.nlm.nih.gov/books/NBK310644/)). Biện pháp phòng chủ yếu là **việc của người lớn**: cất cao, khoá tủ, giữ trong bình gốc, không rót hoá chất sang chai nước ngọt, không tự gây nôn ([HealthyChildren – AAP](https://www.healthychildren.org/English/safety-prevention/all-around/pages/Poison-Prevention.aspx)). Phần trẻ 7 tuổi cần học là nhận ra rủi ro. Tháng 1/2025, **32 học sinh, phần lớn ở Trường Tiểu học Phú Bình (Tuyên Quang)**, phải vào Bạch Mai vì chia nhau uống thuốc diệt chuột màu đỏ tưởng là siro ([Người Quan Sát](https://nguoiquansat.vn/32-tre-uong-nham-thuoc-diet-chuot-co-ca-ton-thuong-nao-tim-194444.html)). Thông điệp cho bé là **"thứ lạ không nếm"**: thứ trông như siro, nước ngọt hay kẹo, nhặt được hoặc bạn đưa, thì không ăn, không uống, đưa cho người lớn. Hiện chưa có nghiên cứu nào đo hiệu quả của bài kiểu này trên app.

**Cảm xúc và xin lỗi.** Tổng hợp 424 nghiên cứu (575.361 học sinh) xác nhận học kĩ năng xã hội – cảm xúc (SEL) cải thiện kĩ năng, hành vi, quan hệ bạn bè và kết quả học tập, nhưng hiệu quả phụ thuộc chất lượng triển khai ([Child Development 2023 – Cipriano và cs.](https://academic.oup.com/chidev/article-abstract/94/5/1181/8255238)). Trẻ từ 4–5 tuổi đã đánh giá người xin lỗi có hối lỗi là tốt hơn ([UVA Today – Oostenbroek & Vaish](https://news.virginia.edu/node/351811)). Từ đây và từ chương trình Đạo đức 2, app nên dạy xin lỗi gồm ba bước: nói xin lỗi, nói mình đã làm gì, rồi làm gì để sửa. Bước "sửa" là suy luận từ chương trình, chưa có nghiên cứu đo trực tiếp.

## App đã có tên chủ đề nhưng thiếu hình, thiếu đoạn văn và còn phạt

### Toán lớp 2

Ngân hàng `MATH[2]` có 26 bộ sinh câu (`math.js:1804-1811`) và 7 bài kiểu mới (`math.js:1905-1921`). Không có trường `term` hay `order` nào, nên câu số đến 1000 và câu "thương là gì" có thể ra ngay tháng 9.

| Chỗ | Vấn đề | Loại |
|---|---|---|
| `math.js:1804-1811` | Trộn cả năm; khoảng 9/26 bộ là nội dung HK2, chỉ khoảng 3/26 là cộng trừ có nhớ trong 100 và qua 10 | Thiếu chia kì |
| `math.js:385` | `dd=randInt(1,20)` cộng `plus` tới 14 nên có thể ra "Ngày 34 là thứ mấy?" | **Lỗi** |
| `clockmoney.js:84` | Lớp 2 ra cả `:45` và bước 5 phút (`FIVES`) | **Sai cấp** |
| `math.js:376` | "Kim phút chỉ số 9 → 45 phút" | Vượt chuẩn |
| `math.js:423` | "Bạn Lan ___ được điểm 10 trong bài kiểm tra tới": ngữ cảnh điểm số, trái QUY-TAC | Sửa chữ |
| `math.js:1917` | Số chẵn, số lẻ ở lớp 2 | **Sai cấp** |
| `math.js:299`, `math.js:1805-1806`, `math.js:313-318` | Nhiễu ±10 ngẫu nhiên, không có 47 hay 470 cho 407, không mô phỏng lỗi quên nhớ (47 + 25 → 62) hay trừ ngược cột (52 − 27 → 35) | Nhiễu yếu |
| `math.js:325-330` | Bài tên "thành phần phép cộng, trừ" chỉ tìm ô trống, không hỏi số hạng, tổng, số bị trừ, hiệu | Thiếu |
| `math.js:344-350` | 3/4 kiểu con của `g2MulMean` là hỏi tên (tích, thương), lấn mất phần ý nghĩa | Lệch trọng tâm |
| `math.js:388-399`, `:391-392` | Hình học hoàn toàn bằng chữ; "Hình nào là hình tứ giác?" mà đáp án là chữ | Trái yêu cầu "hình ảnh trực quan" |
| `math.js:403-409` | Biểu đồ tranh là ba hàng emoji, không tên hàng, không thẳng cột | Yếu |
| `numline.js:42` | 🌉 lớp 2 chỉ có dây 0–100; dây 0–1000 chỉ mở cho lớp 3 (`numline.js:43`) | Thiếu HK2 |
| `race.js:10`, `:26` | 🏎️ lớp 2 vẫn là đường 20 ô của lớp 1 | Yếu |
| `aquarium.js:7`, `:29` | Đàn cá ra cả 3 × 4, không giới hạn ở bảng 2 và 5 | Lệch nhẹ |
| — | Không có: hai dấu phép tính, ước lượng theo nhóm chục, kiểm đếm, vẽ đoạn thẳng, tiền trong bài theo lớp, đọc vạch cân và ca lít, túi bi "chắc chắn – có thể" | Thiếu |

Phần đã làm tốt nên giữ: 🏡 Ngôi làng lớp 2 trả giá bằng tấm trăm, thanh chục, khối lẻ tới 999 (`village.js:6-7`, `:21-24`), và đây là chỗ **duy nhất** có khối thập phân. Que tính có bó chục khi nhớ (`math.js:1906-1909`). Câu tổng các số hạng bằng nhau đúng quy ước Việt Nam (`math.js:342-343`). Phần ôn lớp dưới chiếm khoảng 1/6 số câu (`grade.js:50-52`).

### Tiếng Việt lớp 2

`VIET[2]` có 14 kiểu trắc nghiệm (`viet.js:1197`) và 3 bài kéo thả (`viet.js:1282-1287`). Các bài này phủ tạm phần kiến thức, nhưng ba phần lõi của lớp 2 gần như trống.

| Chỗ | Vấn đề |
|---|---|
| `studio-cards.js:27-34` | `band()` xếp mọi bé từ lớp 0 đến lớp 2 vào `'low'`, và `STUDIO_READ.low` chỉ có 3 câu đồng dao ("Con cò bé bé…"). **Bé lớp 2 (và lớp 1) đọc to câu mầm non.** |
| `viet.js:398-410` | `DOC2` có 10 đoạn, mỗi đoạn 25–35 tiếng và một câu hỏi tìm chi tiết. Không có đoạn 40–90 tiếng, không đo tốc độ, không có ngữ điệu lời nhân vật. |
| `viet.js:404` | Đoạn bạn Nam bị ngã: "Mách cô giáo" bị tính là sai, trong khi báo cô cũng là việc nên làm. |
| — | Không có văn bản thông tin (mục lục, thời gian biểu, giới thiệu con vật, hướng dẫn). Không có viết đoạn 4–5 câu (mẫu đoạn văn chỉ có từ lớp 6: `viet.js:675`, `736`, `1117`). Không có nghe – viết. Không có bài tên chữ cái và âm (`data.js:17-27` chỉ có cách đọc theo âm). |
| `viet.js:1283` | Lớp 2 dùng lại `vSent(SENT1)`, tức câu của lớp 1. |
| `viet.js:1196` | `wordKind2` (từ chỉ sự vật, hoạt động) nằm ở lớp 1. V0 đã có mục dời đi. |
| `viet.js:37-40`, `1284-1285`, `1294-1295` | Mỗi kho từ loại chỉ 12 từ, dùng chung cho lớp 1–3 và cả lớp 4. Bài kéo lớp 2 chỉ có 2 giỏ (thiếu "đặc điểm"), còn giỏ 3 loại lại nằm ở lớp 3. |
| `viet.js:143-148`, `368-375`, `153-161` | Chính tả có s/x, ch/tr, l/n, gi/d/r và 6 cặp vần, khá tốt. Nhưng không chọn theo vùng, thiếu các cặp vần cuối phía Nam (at/ac, ân/âng, in/inh, ươn/ương…) và v/d/gi; `HOI_NGA` chỉ dùng từ lớp 3. |
| `strokes.js:3-5` | Chỉ có chữ in hoa. Trường dạy chữ hoa **viết tay**, có ô li. |
| `viet.js:388` | `SYN2` còn cặp "chết – mất". Dòng 389 đã cắt bằng `slice(0,9)`, nhưng nên xoá hẳn. |
| `rhyme.js:3`, `:6` | 🚂 Tàu vần ghi "lớp 1–2", chỉ ôn `VAN1`, "xong được sao và rương". |
| `viet.js:1308-1311` → `core.js:881`; `stories.js:170` | Không truyền `gentle` nên vẫn có `sfx.bad()` và `Mascot.oops()`; hết truyện hiện ⭐☆ theo số câu đúng. V0 đã có hai mục này. |

Phần đã làm tốt nên giữ: viết hoa tên riêng (`viet.js:379-386`), dấu câu có 4 câu dấu phẩy (`viet.js:46-53`), truyện chữ sáng và chạm tiếng (`stories.js:185-215`), gấu hỏi giữa truyện với bốn loại câu hỏi (`storyask.js:10-23`), Studio "Bé kể lại" 3 tranh (`studio-cards.js:5`, `:12`), và KidRec.

### Tự nhiên và Xã hội, Đạo đức, Hoạt động trải nghiệm, nghệ thuật, thể chất

Khoa học lớp 2 được đẩy vào `SCI[2]` từ **hai nơi**: `SCI2_X` (`science.js:300-357`, thêm phần push ở `586-616`) và `SCI2` "6 chủ đề" (`science.js:930-1013`). Hai nơi được ghép ở `science.js:795` và `science.js:1024`, nên trùng nhau nhiều.

| Chỗ | Vấn đề |
|---|---|
| `science.js:303` & `:980`, `:304` & `:981` | Xương rồng, lạc đà: trùng gần nguyên văn |
| `science.js:320` & `:994`, `:322` & `:995` | "Lọc máu tạo nước tiểu", "uống đủ nước": trùng |
| `science.js:346` & `:961` | Hai bank "mua bán" cùng tên; không có thực hành trả tiền, nhận tiền thừa |
| `science.js:308-322`, `985-997` | Cơ quan cơ thể chỉ hỏi tên, không có kéo theo đường đi, không câu nào nhắm vào quan niệm sai |
| `science.js:943`, `:947` | Hỏi bé "thuốc diệt chuột, nước tẩy để ở đâu", vốn là việc của người lớn; thiếu tình huống "nước giống siro, bạn cho hoặc nhặt được" |
| `science.js:323-329`, `1003-1012` | Có bão, lũ, hạn, sét, động đất; **thiếu sạt lở đất, lũ quét** (chỉ có ở lớp 5, `science.js:561`), thiếu túi khẩn cấp và trình tự trước – trong – sau bão |
| `science.js:323-325` | Địa hình đồng bằng, vùng núi là mạch lớp 3 |
| `science.js:952` | "26/3 thành lập Đoàn Thanh niên": xa với trẻ 7 tuổi |
| `science.js:976` & `:280` | Câu biển báo tròn viền đỏ trùng với lớp 1 |
| — | Thiếu "Các thế hệ trong gia đình" (chỉ có ở mầm non, `science.js:658`), "Giữ sạch nhà ở", "Giữ vệ sinh trường học" |

Kỹ năng sống có 16 câu Đạo đức gắn cấp 2 (`lifeskills.js:256-271`), khớp sát 8 chủ đề trừ "Quê hương em". Nhưng mỗi chủ đề chỉ có 1–2 câu đúng/sai. `SOLVE` (`lifeskills.js:575-595`, ghi chú "mầm non thí điểm" ở `:568`) và `EMOS` (`lifeskills.js:127`) **không chia lớp**, còn tab An toàn chỉ tách mầm non với phần còn lại (`lifeskills.js:551`). Kết quả là bé lớp 2 gặp lại tình huống mầm non. Lạc ở siêu thị (`lifeskills.js:540`) và người lạ cho kẹo (`:532`) chỉ ở mức đơn giản; chưa có nhớ số điện thoại, điểm hẹn, hay **người quen rủ đi mà bố mẹ không biết**. Câu "That is not a kind way" (`lifeskills.js:606`) đã có trong V0.

Âm nhạc: `band` lớp 2 có thêm dấu lặng (`band.js:5`), nhưng app không có song loan, maracas, thanh phách hay đàn bầu, không có bài đọc nhạc theo mẫu, và nhịp 3/4 chỉ có ở lớp 5. `music.js` và `paint.js` không đọc cấp lớp. Phòng vẽ chưa có đề theo nét, hình, mảng, khối. Thể chất chỉ có `dance` và Studio nhảy.

### Các lỗi chạy ngang nhiều môn

| Lỗi | Chỗ | Đã có trong kế hoạch nào? |
|---|---|---|
| Âm báo sai và gấu buồn ở Toán, Tiếng Việt lớp 2 | `core.js:881`; `math.js:1952-1957`, `viet.js:1308-1311` không truyền `gentle` | V0 mục 1, TG0 (mầm non – lớp 3). Cần test có lớp 2. |
| **Âm báo sai ở 🕐 Đồng hồ & tiền** | `clockmoney.js:217` (chỉnh giờ sai), `:338` (trả tiền thiếu), `:366` (chọn sai tiền thừa) | **Chưa có.** V0 chỉ sửa `clockmoney.js:83`. MN0 chỉ cất trò khỏi mầm non và chỉ quét các trò Đóng vai, mà 🕐 nằm ở cửa "Chữ và số" (`home.js:7`). |
| Không chia học kì | `MATH[2]`, `VIET[2]`, `SCI[2]` | V2/V5 chỉ cho lớp 1 |
| Studio "Bé đọc to" đưa câu mầm non cho lớp 1–2 | `studio-cards.js:27-34` | **Chưa có** |
| Bài lớp 2 nằm ở lớp 1 | `viet.js:1196` (`wordKind2`) | V0 mục 4 |
| Khoa học lớp 2 trùng hai đợt | `SCI2_X` và `SCI2` | **Chưa có** |
| Sao và rương theo số câu đúng | `rhyme.js:6`, `stories.js:170` | V0 mục 3, TG0 (ẩn sao toàn app) |
| Lời nhắc sai không gợi cách nghĩ | `grade.js:67` | V0 mục 2 |

## Sáu đợt làm, mỗi đợt nối vào đúng thế giới và đúng đợt lớp 1

Nguyên tắc xếp đợt là **đi theo lớp**. Đợt L2-0 chỉ gồm việc sửa sai, nên gộp ngay vào V0. Bé lớp 2 đang dùng app sẽ không phải nghe âm báo sai, gặp "ngày 34" hay đọc đồng dao mầm non trong khi chờ. L2-1 đến L2-5 làm **sau khi xong V6 và TG6**. Mỗi đợt mượn bộ máy của đợt lớp 1 tương ứng: `term`/`order` của V2, đọc lại 3 lần của V5, `vi_check` của V3, thế giới của TG1–TG6. Vì vậy lớp 2 chủ yếu là **thêm dữ liệu và hai dạng bài mới** (bàn khối thập phân, sơ đồ đoạn thẳng), không dựng lại bộ máy. Đúng như kế hoạch thế giới đã ghi: "Mỗi lớp thêm chủ đề vào cùng các thế giới".

| Đợt | Đi sau | Nội dung chính | Thế giới | Cỡ |
|---|---|---|---|---|
| **L2-0** | Gộp vào V0/TG0/MN0 | Sửa phạt, sai cấp, câu hỏng của lớp 2 | — | Nhỏ |
| **L2-1** | V1 (an toàn lớp 1), sau V6 | Thứ lạ không nếm · Khi bão lũ đến · Ai giúp được con | 🏠 Nhà bà (Mèo), 🌾 Ruộng lúa (Trâu) | Vừa |
| **L2-2** | V2/TG2 | Toán lớp 2 HK1 | 🏪 Chợ quê (Heo đất), Ngôi làng | Lớn |
| **L2-3** | V3/TG3 và bộ đọc lại của V5 | Tiếng Việt lớp 2 HK1 | 🌳 Gốc đa (Sáo) | Lớn |
| **L2-4** | V4/TG4 và V6/TG6 | TNXH, Đạo đức, HĐTN, nghệ thuật, thể chất lớp 2 | 🌾 Ruộng lúa, 🏠 Nhà bà, 🏪 Chợ quê, 🏮 Phố lồng đèn (Công) | Vừa |
| **L2-5** | V5/TG5 | Toán và Tiếng Việt lớp 2 HK2 | 🏪 Chợ quê, 🌳 Gốc đa | Lớn |

### L2-0: sửa nhỏ, gộp vào bản V0

1. **🕐 Đồng hồ & tiền không phạt:** bỏ `sfx.bad(); Mascot.oops()` ở `clockmoney.js:217`, `:338`, `:366` cho **mọi lớp**. Thay bằng gợi ý: "Kim ngắn chỉ giờ, kim dài chỉ phút nhé", "Mình đếm lại số tiền đã đưa nhé".
2. **Đồng hồ lớp 2 chỉ :00, :15, :30:** sửa `clockmoney.js:84` (bỏ `:45` và `FIVES`). Dời câu "kim phút chỉ số 9" (`math.js:376`) lên lớp 3.
3. **Toán:** sửa "ngày 34" (`math.js:385`: `dd ≤ 28 − plus`). Đổi câu "điểm 10" (`math.js:423`) sang tình huống đời thường, ví dụ "Ngày mai trời ___ mưa". Dời "Số chẵn, số lẻ" (`math.js:1917`) lên lớp 4.
4. **Studio "Bé đọc to":** sửa `studio-cards.js:34` để chỉ mầm non dùng `'low'`. Lớp 2 tạm dùng `'mid'` cho tới khi có kho đoạn L2-3. Lớp 1 giữ `'low'` tới V5 (vì câu `'mid'` có vần lớp 1 chưa học, như "sưởi").
5. **Tiếng Việt:** sửa nhiễu "Mách cô giáo" (`viet.js:404`). Xoá cặp "chết – mất" (`viet.js:388`). Thêm giỏ "đặc điểm" cho bài kéo lớp 2 (`viet.js:1284-1285`). Đáp án kiểu câu ghi cả hai cách gọi, ví dụ "Câu giới thiệu (Ai là gì?)" (`viet.js:42-45`). Mục `wordKind2` ra khỏi lớp 1 đã có trong V0.
6. **Khoa học, dời phần lệch cấp:** địa hình (`science.js:323-325`) lên lớp 3; "26/3 Đoàn Thanh niên" (`science.js:952`) lên lớp 3 trở lên; bỏ câu biển báo trùng (`science.js:976`). Đổi hai câu cất giữ hoá chất (`science.js:943`, `:947`) thành câu ở góc nhìn của bé ("Bạn đưa em chai nước màu đỏ lạ, em làm gì?"). Phần cất giữ chuyển thành thẻ bố mẹ ở L2-1.
7. **Test `grade2-l20`:** Toán, Tiếng Việt lớp 2 và 🕐 mọi lớp chọn sai không gọi `sfx.bad`/`Mascot.oops`. Sinh 2.000 câu lịch lớp 2 không có ngày > 31. Đồng hồ lớp 2 chỉ ra phút 0, 15, 30. Studio lớp 2 không ra câu `STUDIO_READ.low`.

### L2-1: an toàn lớp 2 (đi sau V1)

Đợt này đi đầu trong các đợt lớp 2, giống V1 đi đầu ở lớp 1, vì đụng tới an toàn thật và đã có sẵn khung "người lớn tin cậy" cùng thẻ bố mẹ từ V1.

- **"Thứ lạ không nếm"** (TNXH 2 Gia đình), ở 🏠 Nhà bà. Mèo tìm thấy chai đỏ giống siro, gói kẹo nhặt ở cổng trường, nấm lạ trong vườn. Bé chọn "không nếm, đưa bà" hoặc "để nguyên, gọi người lớn"; cả hai đều tốt. Kèm thẻ bố mẹ: không rót hoá chất sang chai nước, cất cao, khoá tủ, không gây nôn, gọi 115.
- **"Khi bão lũ đến"** (TNXH 2 Luyện tập ứng phó), ở 🌾 Ruộng lúa vào mùa mưa bão. Bé xếp thứ tự trước – trong – sau bão, chọn đồ cho túi khẩn cấp (đèn pin, nước, thuốc, áo mưa, giấy ghi số điện thoại). Thêm sạt lở đất, lũ quét và giông sét: không lội nước lũ, tránh xa sườn đồi khi mưa to kéo dài. Màn kết là **nhiệm vụ cả nhà**: chọn chỗ trú, học số điện thoại. Không có hình nhà sập hay người bị thương, nhạc dịu.
- **"Ai giúp được con?"** (Đạo đức 2 CĐ7, HĐTN "Câu chuyện lạc đường", "Phòng tránh bị bắt cóc"), ở 🏠 Nhà bà. Ba bối cảnh nhà, trường, nơi công cộng; bé chọn người giúp phù hợp (cô giáo, bác bảo vệ, cô bán hàng ở quầy, chú công an) và câu nhờ giúp. Khi lạc: đứng yên, nói tên bố mẹ và số điện thoại; bé tập "đọc số của mẹ" do bố mẹ nhập, chỉ lưu trên máy. Phòng bắt cóc có cả **người quen rủ đi mà bố mẹ không biết**.
- Mọi câu ở mạch này không có âm báo sai ở mọi lớp. Nội dung AI viết phải đưa chủ dự án duyệt trước khi commit.
- **Test `grade2-safety`:** có đủ ba mạch; không câu nào hỏi bé chỗ cất hoá chất; có sạt lở và lũ quét; không có "người lạ" đứng một mình làm đáp án duy nhất; số điện thoại không rời máy.

### L2-2: Toán lớp 2 HK1 (đi sau V2/TG2)

- `MATH[2]` có `term`/`order`, dùng nguyên bộ máy V2. HK1 chỉ ra số ≤ 100. Giờ – lịch, dm, thống kê mở ở cả hai kì.
- **Bàn khối thập phân dùng chung** (dạng bài mới trong `formats.js`). Bé kéo khối, đổi 10 lẻ ↔ 1 chục (cả nhớ lẫn tháo bó), rồi ghi phép tính bằng chữ số. Lần đầu gặp một dạng có nhớ thì luôn có khối. Hình lấy từ Ngôi làng. Câu nhiễu theo lỗi bé hay mắc: quên nhớ, trừ ngược cột, bỏ chữ số 0.
- **Sơ đồ đoạn thẳng theo lược đồ** (dạng bài mới). Ba loại: thêm – bớt, gộp – tách, so sánh (nhiều hơn, ít hơn, hơn kém nhau bao nhiêu). Có câu ngược nghĩa. Thêm bài "bớt" và "hơn kém nhau bao nhiêu" còn thiếu.
- **Trục số trống** ở 🌉 cho cộng trừ nhẩm qua 10 và tròn chục.
- Tên thành phần phép cộng, trừ (S8). kg và lít bằng cân đồng hồ, ca lít ở sạp chợ. Hình phẳng bằng hình vẽ thật: chọn tứ giác trong nhiều hình (có tứ giác lệch), kéo thước qua ba điểm thẳng hàng, **thước ảo vẽ đoạn thẳng** dùng lại thước cm của V5. Tờ lịch tháng có 19/5 và Tết.
- **Chợ quê, tầng lớp 2:** sạp cân, sạp nước, bảng kiểm đếm khách (gạch ||||, rồi tự dựng biểu đồ tranh có tên hàng). Hoạt cảnh: "Heo đất có 47 quả trứng, bán 25…" kèm sơ đồ, dừng chờ bé. "10 phút cùng con": cân rau thật, xem lịch nhà, gạch kiểm đếm xe qua cửa.
- **Test `grade2-math-hk1`:** HK1 không ra số > 100; không đồng hồ đếm ngược; không `sfx.bad`; câu có nhớ có hình ở lần đầu gặp; nhiễu của câu có chữ số 0 có dạng bỏ số 0.

### L2-3: Tiếng Việt lớp 2 HK1 (đi sau V3/TG3, dùng bộ đọc lại của V5)

- **Đọc lại 3 lần ở mức đoạn**, dùng chung bộ máy V5. Mỗi chủ điểm HK1 có 2–3 đoạn tự viết dài 40–60 tiếng. Lần 1, Sáo đọc mẫu, chữ sáng từng tiếng. Lần 2, đọc cùng, sáng theo câu. Lần 3, bé tự đọc, tắt sáng, KidRec thu. Bé nghe lại lần 1 cạnh lần 3. Trang bố mẹ hiện số tiếng/phút của lần 3; bé không thấy số. Lời nhân vật trong ngoặc kép đổi màu, giọng máy đổi `pitch`/`rate`. `StudioCards` lớp 2 lấy đoạn theo chủ điểm.
- **✍️ Xưởng viết** trong Gốc đa (không thêm ô dải thế giới). Năm bước theo tinh thần SRSD: nói trước theo 4 ô gợi (Cái gì? Trông thế nào? Dùng làm gì? Em thấy thế nào?), chọn câu từ 2–3 thẻ mỗi ô, xếp thứ tự bằng `FORMATS.order`, chạm để viết hoa và chọn dấu kết câu, rồi Sáo đọc lại đoạn của bé. Đoạn thành một trang trong tủ sách gốc đa. HK1 có hai kiểu: giới thiệu bản thân hoặc đồ dùng, và kể việc đã làm; thêm bưu thiếp, lời cảm ơn. Không chấm, không đúng/sai cho phần tự chọn.
- **Đọc hiểu theo khung truyện:** `doc2` có 2–3 câu hỏi mỗi đoạn (ai, ở đâu, chuyện gì, vì sao, nhân vật thấy thế nào). Studio "Bé kể lại" lớp 2 có 4–5 tranh và từ nối. Bật KidRec cho truyện nhóm vn (`stories.js:211`).
- **Văn bản thông tin HK1:** mục lục ("truyện Gà trống ở trang mấy?"), thời khoá biểu, thời gian biểu của Sáo (nối với bài xem giờ của Toán).
- **Chính tả theo vùng:** khu bố mẹ chọn Bắc / Trung / Nam / tất cả. HK1 làm âm đầu. Bài "nghe cụm hai tiếng rồi kéo thẻ âm đầu, vần, dấu" dùng lại `FORMATS.spell`, giấu hình.
- Bài nhỏ **tên chữ cái và âm** đọc bằng giọng máy. Kho từ loại lên khoảng 40 từ mỗi loại, gắn chủ điểm.
- `tools/vi_check.mjs --grade 2`: kiểm độ dài đoạn theo học kì, câu ≤ 15 tiếng, từ ngoài danh sách lớp 2 phải có chú giải, không chép câu sách giáo khoa.
- **Test `grade2-viet-hk1`:** `vi_check --grade 2` qua; Studio lớp 2 không ra đồng dao; Xưởng viết không có đúng/sai; không thêm tệp âm thanh.

### L2-4: TNXH, Đạo đức, HĐTN, nghệ thuật, thể chất lớp 2 (đi sau V4/TG4 và V6/TG6)

- **Dọn Khoa học lớp 2:** gộp các cặp bank trùng giữa `SCI2_X` và `SCI2` (Nơi sống, Vận động, Hô hấp, Bài tiết, Mùa, Mua bán) và bỏ câu trùng. Bù câu mới để mỗi lớp vẫn có ≥ 60 câu khác nhau (`science.js:645`, test `content-science`). Thêm bank "Các thế hệ trong gia đình" (kéo ông bà, bố mẹ, con vào đúng tầng), "Giữ sạch nhà ở, trường học" (có thể thành cảnh mới trong `clean`), "Bảo vệ môi trường sống". Khoa học lớp 2 có `term`.
- **"Hành trình trong cơ thể"**, ở 🌾 Ruộng lúa (bạn Trâu hít thở, kéo cày, uống nước). Bé kéo phổi, thận, bàng quang, xương, cơ vào hình bóng người, chạm theo đường đi của không khí và của nước. Có câu nhắm vào quan niệm sai ("Không khí đi xuống bụng hay xuống phổi?"). Kèm cảnh chăm sóc: tư thế ngồi học, không nhịn tiểu. Tên song ngữ có IPA, ví dụ "phổi · lungs /lʌŋz/".
- **Kỹ năng sống chia lớp:** `SOLVE` và `EMOS` có trường cấp lớp như `DOS`. Ở 🏠 Nhà bà, lớp 2 có "Nhận lỗi – sửa lỗi" nhiều bước (làm vỡ cốc của bà: xin lỗi, nói mình đã làm gì, dọn hoặc nhờ bà) và "Bình tĩnh lại": chọn cảm xúc, rồi chọn một chiến lược (thở chậm 3 lần, đếm đến 5, ra góc yên, nói "con đang giận vì…"). Mọi chiến lược hợp lí đều đúng; Mèo không bao giờ chấm cảm xúc. Thêm câu "Quê hương em" lớp 2.
- **Phiên chợ** (TNXH Thực hành mua bán, HĐTN Quý trọng đồng tiền), ở 🏪 Chợ quê, có Trâu ghé chợ. Bé bán rau cho bạn thú, đọc giá, nhận tiền. Có lựa chọn "cần hay muốn" và "để dành vào ống heo". Tiền chỉ là nội dung học, không bao giờ là phần thưởng.
- **Âm nhạc ở 🏮 Phố lồng đèn:** thêm song loan, maracas, thanh phách vào `music` và `band`, tổng hợp bằng Web Audio. `band` lớp 2 có "đọc nhạc theo mẫu" (Công hát 4–8 nốt Đô–Rê–Mi–Son, bé vỗ phách theo) và nhịp 3/4 bằng hoa đỏ, hoa vàng.
- **Mĩ thuật:** "Đề vẽ hôm nay" lớp 2 theo yếu tố: ba loại nét; ghép tròn, vuông, tam giác thành con vật; mảng màu nóng, lạnh; gương mặt người thân; bữa cơm gia đình.
- **Thể chất:** chỉ là nhiệm vụ ngoài đời ở khu bố mẹ (tung bắt bóng 10 lần, đi theo vạch kẻ, tâng cầu). App không đo, không dùng camera.
- **Test `grade2-life-arts`:** `SCI[2]` không có câu trùng chuẩn hoá; mỗi lớp ≥ 60 câu; `SOLVE`/`EMOS` lọc theo lớp; bài cảm xúc không có đáp án sai; không thêm tệp âm thanh.

### L2-5: Toán và Tiếng Việt lớp 2 HK2 (đi sau V5/TG5)

- **Toán HK2 ở Chợ quê:**
  - Nhân chia theo thứ tự nhóm bằng nhau → mảng → tổng các số hạng bằng nhau → bảng 2 và 5. Bể cá xếp đàn thành mảng, chỉ 2 hoặc 5 con mỗi đàn. Thêm chia theo nhóm ("10 bánh, mỗi đĩa 2 → mấy đĩa"). Hạ câu hỏi tên gọi trong `g2MulMean` xuống khoảng 1/4. Luyện thuộc đo ngầm.
  - Số đến 1000 bằng tấm trăm ở Ngôi làng; dây 0–1000 ở 🌉 mở cho lớp 2 HK2; 🏎️ đường 1–100 nhảy theo chục; ước lượng "khoảng mấy chục" (rổ quả: ước rồi đếm theo chục để kiểm).
  - Cộng trừ trong 1000 trên bàn khối. Nhẩm tròn chục, tròn trăm. **Hai dấu phép tính** từ trái sang phải.
  - m, km. Tiền Việt Nam ở quầy chợ: nhận biết tờ tiền, trả đúng giá.
  - Khối trụ, khối cầu bằng đồ thật ở chợ (lon, bóng, quả cam). Túi bi của Heo đất cho "chắc chắn – có thể – không thể": bé tự bỏ bi vào túi rồi đoán.
- **Tiếng Việt HK2 ở Gốc đa:**
  - Đoạn đọc lại 60–90 tiếng theo chủ điểm thiên nhiên, con vật, quê hương.
  - Xưởng viết thêm tả đồ vật, giới thiệu con vật, nói tình cảm với người thân, với ít gợi hơn. Ghép câu có dấu phẩy.
  - Văn bản thông tin: thẻ giới thiệu con vật có nhan đề, hình, chú thích; hướng dẫn gieo hạt bằng `FORMATS.order`.
  - Chính tả: vần dễ lẫn và hỏi/ngã (đưa `HOI_NGA` xuống lớp 2 cho vùng Trung và Nam).
  - Tập tô **chữ hoa viết tay** có ô li, làm cùng khung với tập tô chữ thường của V5, sau khi chủ dự án duyệt mẫu nét.
  - Kệ sách tự đọc có nhãn độ khó; sổ đọc chỉ bố mẹ thấy, đếm văn bản văn học và văn bản thông tin, không chuỗi ngày.
- **Test `grade2-hk2`:** HK2 mới ra số > 100; bảng nhân chỉ có 2 và 5; mảng có thừa số thứ nhất là số mỗi nhóm; có câu hai dấu phép tính; đồng hồ vẫn chỉ :00/:15/:30.

## Quyết định phiên nghiên cứu đã chốt

Chủ dự án đã giao quyền quyết, nên các điểm dưới đây đã chốt, phiên làm không cần hỏi lại.

| Việc | Quyết định |
|---|---|
| Thứ tự | L2-0 gộp vào V0. L2-1 → L2-5 chỉ bắt đầu sau khi V6 và TG6 xong, theo quy tắc đi theo lớp. Không chen trước Bản 188 hay các bản tiếng Anh đang chạy. |
| Đồng hồ lớp 2 | Chỉ :00, :15, :30. `:45` và bước 5 phút sang lớp 3. |
| Tiền lớp 2 | Bài theo lớp chỉ có nhận biết tờ tiền và trả đúng giá, ở HK2. Trò 🕐 lớp 2 giữ phần tiền thừa vì tính theo nghìn vẫn hợp, nhưng không phạt. |
| Hai dấu phép tính | Có ở lớp 2, đặt ở HK2 (L2-5). Riêng lớp 1 vẫn chờ kiểm văn bản gốc như V5 đã ghi. |
| Chẵn lẻ | Rời lớp 2, nhập vào lớp 4 cạnh `g4Even`. |
| Học kì | Dùng nguyên khung của V2: mặc định theo tháng, bố mẹ chọn "con đang học tới đâu". **Không thêm chọn bộ sách.** Bốn chủ đề lệch giữa các bộ (giờ – lịch, dm, thống kê, tiền) mở ở cả hai kì. |
| Hình trước chữ số | Lần đầu gặp mỗi dạng có nhớ hoặc nhân chia thì luôn có hình (khối, mảng, sơ đồ). Hình chỉ rút đi khi sổ "quen rồi" đã ghi bé quen dạng đó. |
| Tốc độ đọc | Chỉ bố mẹ thấy. Mục tiêu cuối năm 60–70 tiếng/phút, ghi rõ là số tham khảo (không có nhận dạng giọng nói, bỏ dòng thì số lệch). |
| Giọng | Không thêm tệp âm thanh nào. Lời nhân vật đổi `pitch`/`rate` của giọng máy; tiếng khó dùng `VI_SPELL_SAY` khi bé chạm. Nhạc cụ tổng hợp bằng Web Audio. |
| Viết | Dùng thẻ, không bàn phím. Không chấm chất lượng. Xưởng viết nằm trong Gốc đa, không thêm ô dải thế giới (tổng vẫn ≤ 5). |
| Chính tả vùng | Mặc định "tất cả", bố mẹ chọn vùng ở khu bố mẹ. |
| Phiên chợ | Đặt ở Chợ quê, không làm chợ thứ hai ở Ruộng lúa. Trâu là khách ghé chợ để giữ nối với TNXH. |
| Ngộ độc | Bé học "thứ lạ không nếm, đưa người lớn". Mọi câu về cất giữ chuyển thành thẻ bố mẹ. |
| Thiên tai | Thêm sạt lở, lũ quét, giông sét. Giữ động đất nhưng không ưu tiên. Không hình gây sợ. Có nhiệm vụ cả nhà. |
| Thể chất | Chỉ nhiệm vụ ngoài đời, không camera, không đo. |
| Không làm | Ô chữ tiếng Việt; trọng tâm từ ghép ở lớp 2 (bằng chứng yếu). |

## Còn phải kiểm

| Việc | Vì sao |
|---|---|
| Nguyên văn TT 101/2026 | Câu "không đổi nội dung lớp 2" dựa vào bản trích và việc báo chí không nhắc tới |
| Bản gốc TT 32/2018 phần Toán và Ngữ văn lớp 2 | Bản đang dùng do trường hoặc trang tài liệu đăng lại (navi.edu.vn, Hoatieu) |
| Mẫu chữ hoa viết tay chính thức cho tiểu học | Cần trước khi vẽ nét; chủ dự án duyệt mẫu |
| Thứ tự chữ hoa theo tuần của từng bộ sách | Mới biết Cánh Diều bắt đầu A, Ă, Â |
| Giọng máy trên iPad đổi `pitch` đọc lời nhân vật có tự nhiên không | Điều kiện để dạy ngữ điệu không cần tệp |
| Yêu cầu cần đạt nguyên văn Âm nhạc 2 (nốt, cao độ của Bài đọc nhạc 1–3), Mĩ thuật 2, GDTC 2 | Mới có mức tên bài |
| Bảng tiết đầy đủ Toán 2 Cánh Diều, Chân trời sáng tạo | Trang VietJack của CTST có thể bị trộn nhãn |
| `smartPick` có chịu được ngân hàng lọc theo `term` không | Lớp 1 chưa làm nên chưa có tiền lệ |
| Tỉ lệ ra câu thực tế của Toán và Tiếng Việt lớp 2 | Chưa chạy app; con số 9/26 tính theo danh sách bộ sinh |
| Gộp trùng Khoa học có làm lớp 2 xuống dưới 60 câu | Test `content-science` |
| Âm tổng hợp song loan, đàn bầu nghe có giống không | Chưa thử |
| Số điện thoại khẩn cấp về thiên tai cho trẻ | Tạm dùng 113, 114, 115 như app đang có (`lifeskills.js:542-547`) |
| Nguyên văn 8 khuyến nghị EEF KS1 | Ba đường dẫn đều lỗi 403 |
| Hiệu quả của app dạy ngộ độc, thiên tai, tiền cho trẻ 7–8 tuổi | Chưa có nghiên cứu; đề xuất dựa trên chương trình và bằng chứng gián tiếp |
| Lộ trình chưa thử với trẻ thật | App chưa có người dùng thật; bé ở nhà mới 4 tuổi |
| Số dòng mã | Phiên khác đang sửa cùng cây thư mục; đã kiểm lại ngày 18/12 (`core.js:881`, `clockmoney.js:84/217/338/366`, `studio-cards.js:27-34`, `math.js:385/423/1917`, `science.js:300/930`) |

## Kết luận

Ở lớp 1, việc lớn là sắp lại những gì đã có. Ở lớp 2, việc lớn là **chuyển từ hỏi sang cho bé làm**. App đã có câu hỏi về gần đủ chủ đề, nhưng ở cả ba môn chính, phần có bằng chứng mạnh nhất lại là phần bé phải tự tay làm: đổi khối khi có nhớ, kéo thanh của sơ đồ đoạn thẳng, đọc đi đọc lại một đoạn, xếp thẻ thành một đoạn văn của mình, xếp thứ tự việc cần làm khi bão tới. Điều đáng mừng là hầu hết nguyên liệu đã nằm sẵn trong các trò Đóng vai (Ngôi làng, Bể cá, 🌉), trong Studio và KidRec. Lớp 2 vì thế rẻ hơn lớp 1 nhiều, miễn là bộ máy học kì và thế giới của lớp 1 được làm đúng một lần.

Bài học thứ hai đến từ chính các lỗi tìm được. Những chỗ vẫn còn phạt hay sai cấp đều nằm ở mép kế hoạch, như trò 🕐 ở cửa "Chữ và số" hay thẻ Studio dùng chung nhiều lớp, nơi danh sách sửa theo môn không quét tới. Từ nay, mỗi kế hoạch theo lớp nên có một test quét toàn app theo cấp lớp (không `sfx.bad`, không nội dung lớp dưới hoặc lớp trên), thay vì chỉ liệt kê từng file.
