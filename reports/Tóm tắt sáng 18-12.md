# Tóm tắt buổi sáng 18/12/2026

> **Việc cần anh/chị làm ngay:** đăng nhập lại GitHub trên máy, vì phiên đăng nhập (Git Credential Manager) đã hết hạn.
> - Bản 188 đã commit trên máy (6305fef5) nhưng chưa push được.
> - Bản 189 (cửa 🎤 Nói và 20 món Studio vẽ bằng code) đã qua các test liên quan.
> - Bản 190 (bỏ âm báo sai và mặt buồn ở mọi trò, câu hỏi tự dịu theo lớp) và Bản 191 (lớp 1, mầm non) cũng đã commit trên máy, đang chờ push.
> - Mọi báo cáo và kế hoạch đêm qua sẽ lên main cùng lần push đó.
> - Cách đăng nhập lại: trong phiên làm mã, chạy `! git push` rồi đăng nhập ở cửa sổ hiện ra.

Đêm qua phiên nghiên cứu chạy liên tục.

Kết quả:
- Mỗi chu kỳ có báo cáo, kế hoạch và commit, và đã gửi prompt sang phiên "Push lên main".
- Các commit này **chưa lên main**. Phiên này không được phép push; chúng sẽ lên main cùng lần push kế tiếp của phiên làm mã. Lúc 03:13, origin/main vẫn đang ở Bản 187.

## 1. Đã làm xong

| Chu kỳ | Báo cáo | Kế hoạch |
|---|---|---|
| Thế giới môn học hấp dẫn hơn | Thế giới học thu hút bé | TG0–TG6 |
| Studio rà soát hình + nút | Studio rà soát hình và chức năng | SV |
| Thế giới tiếng Anh | Thế giới tiếng Anh hấp dẫn hơn | TA0–TA4 |
| Mầm non các môn | Mầm non các môn trọng tâm | MN0–MN4 |
| Lớp 2 → lớp 9 các môn | Lớp N các môn trọng tâm | L2-0 … L9-14 |
| Kiểm chứng điểm còn mở | Kiểm chứng điểm còn mở | sửa kế hoạch lớp 5, 9 |
| Lớp 10 các môn | Lớp 10 các môn trọng tâm | L10-0 (V0k) … L10-14 |
| Lớp 11–12 các môn | Lớp 11 12 các môn trọng tâm | V0l, L11-1…8, L12-1…10 |

Thứ tự phiên làm mã đã xác nhận:

> 188 → 189 (TA0: cửa 🎤 khi tắt Studio) → SV → V0a (bỏ phạt, ẩn sao, hàm làm tròn và dấu "−" chung) → V0b … V0j (sửa nhỏ MN, lớp 1 → lớp 9) → MN1 → V1 → TG1 → …

## 2. Lỗi đáng chú ý tìm được trong app

**Toán chấm sai đáp án**
- Lớp 5: tính nhẩm ×0,01 (8,910 và 9,899 sai), so sánh số, làm tròn.
- Lớp 6 và lớp 7: làm tròn số thập phân.

**Câu hỏi có lỗi**
- Lớp 8: một nửa số câu đường phân giác tạo ra tam giác không có thật.
- Lớp 9: phương án có "căn của số âm"; câu vị trí hai đường tròn không bao giờ ra "cắt nhau".
- Nhiều câu có hai đáp án đúng: từ đồng nghĩa lớp 3, thành ngữ lớp 4, tứ giác lớp 8.

**Bản quyền**
- Đoạn đọc lớp 4, 5, 7 chép hoặc phỏng theo sách giáo khoa và tác giả còn bảo hộ (Tô Hoài, Thạch Lam, Đoàn Giỏi).
- Một số câu thơ còn bảo hộ không ghi tên tác giả (Thế Lữ, Trần Đăng Khoa, Giang Nam…).
- Tất cả đã đưa vào V0 để thay bằng câu tự viết.

**Người thật**
- Lê Văn Tám: bỏ, vì sử gia còn tranh luận.
- Phạm Tuân còn sống: bỏ khỏi phương án nhiễu.
- Võ Nguyên Giáp: giữ, có nhãn 👤. Anh/chị có thể bác.

**Âm báo sai và ⭐**
- Còn ở nhiều trò.
- Lớp 6–12 thực ra vẫn có âm báo sai trong Toán, Tiếng Việt, Khoa học, dù chú thích ở `core.js` nói là không.

## 3. Những gì tôi đã tự quyết thay anh/chị (ghi trong kế hoạch)

- **Học kì:** bài nào sách xếp khác kì thì mở ở cả hai kì; không có ô chọn bộ sách.
- **Cách xưng hô:** lớp 4 trở lên dùng lời trung tính, không gọi "Bé".
- **Nội dung vượt lớp:** đưa lên lớp đúng, ví dụ tỉ lệ nghịch lên lớp 7, véc-tơ lên lớp 10.
- **Máy tính cầm tay ảo:** làm ở lớp 5, vì đã kiểm có trong chương trình.
- **Dậy thì (lớp 5) và sinh sản (lớp 8):** phần trung tính để trong app; phần riêng tư để trong "Thẻ cùng bố mẹ", có khoá bố mẹ, mặc định ẩn.
- **Lớp 9:**
  - Hai chế độ ôn "Ôn lớp 9 nhẹ nhàng" và "Ôn vào 10 dưới gốc đa": không đồng hồ, không điểm, không chữ "đề thi thử".
  - Theo thứ tự lớp thì hai chế độ này còn lâu mới tới lượt. Nếu anh/chị muốn kịp mùa thi tháng 6/2027, hãy bảo tôi kéo L9-1 và L9-2 lên trước.
- **Người thật thế kỉ XX:** chỉ dùng người có trong sách giáo khoa, có nhãn 👤; không dùng người còn sống; không ảnh, không số thương vong.
- **Hướng nghiệp:** không chấm điểm, không mã Holland.
- **Sức khoẻ tinh thần:** không chẩn đoán, không lưu câu trả lời.

## 4. Cần anh/chị duyệt (nội dung bé nghe hoặc thấy)

1. **Nội dung an toàn của từng lớp:**
   - V1, L2-1, L3-1, L4-1, L4-7, L5-1, L5-4, L6-1, L7-1, L8-1, L9-3;
   - mầm non MN3;
   - các câu chủ đề tiếng Anh TA2.
2. **Thẻ cùng bố mẹ:** dậy thì lớp 5, sinh sản lớp 8, ranh giới lớp 9.
3. **Lớp 9:**
   - "Mùa thi êm";
   - mô phỏng "Nhà cái luôn thắng" bằng xu ảo;
   - lịch sử 1945–1991 (bài B18);
   - danh sách nghề.
4. **Võ Nguyên Giáp:** giữ hay bỏ.
5. **Giao diện các lớp trên** (từ lớp 6):
   - hình và tên các khu "Phố chợ thị trấn", "thư viện dưới gốc đa", "Viện nghiên cứu của con";
   - cách xưng "mình/bạn".
6. **Nội dung còn lại:** dữ liệu chủ quyền biển đảo (đã có danh sách 34 tỉnh, Hoàng Sa thuộc Đà Nẵng, Trường Sa thuộc Khánh Hòa), kho câu đố vui, mẫu chữ hoa lớp 2.

## 5. Nhờ anh/chị kiểm trên iPad

- Mở trang **🔍 Kiểm tra Studio**, thử micro và các nút.
- Nghe thử giọng đọc với cao độ khác nhau.

## 6. Lỗi mới tìm thấy sau 03:00

- **`lifeskills.js:293` thiếu một dấu phẩy.** Vì vậy bộ "Nên / Không nên" có một thẻ hỏng ở mọi lớp, và mất thẻ lớp 4 "cảm ơn cô lao công". Đã báo phiên làm mã sửa ngay trong V0a.
- **Lớp 10–12:**
  - Toán có câu ra hai đáp án đúng (phương trình đường thẳng, Oxyz).
  - Số 111 đang hiện cho học sinh 16–17 tuổi, trong khi 111 chỉ nhận trẻ dưới 16.
  - Còn tên tỉnh cũ và phương án nhiễu "63 tỉnh thành".
  - Câu mỉa mai nhắm vào học sinh.
  - Có câu thơ còn bảo hộ không ghi tên: Hữu Thỉnh, Tố Hữu.

## 7. Tiếp theo

Kế hoạch các môn đã đủ **từ mầm non đến lớp 12**. Lớp 10–12 xếp cuối hàng đợi; riêng phần sửa nhỏ (V0k, V0l) làm ngay sau V0j.

Đã rà xong toàn app để tìm lỗi lặp (`docs/superpowers/plans/2026-12-18-lint-loi-lap.md`), làm ngay sau V0a.

- **Đáp án hay nằm ở giữa.** Hàm sinh phương án của Toán đặt các phương án nhiễu cân hai bên đáp án. Vì vậy đáp án ít khi là số nhỏ nhất hay lớn nhất, và chọn bừa một trong hai số ở giữa đã đúng khoảng 50%.
- **Đáp án hay là câu dài nhất.** Ở Tiếng Việt lớp 10–12 và Khoa học lớp 1–5, đáp án đúng là phương án dài nhất ở 52% số câu.
- **Phân số có hai phương án nhiễu bằng nhau**, và có đáp án chưa rút gọn.
- **Còn âm báo sai ở vài trò, sao ở 3 trò.** Trò phản xạ còn đồng hồ đếm 45 giây; tôi chọn mặc định bỏ đồng hồ, anh/chị có thể chốt lại.
- **Bộ test chung mới `content-lint`** chạy dưới 2 phút, để bắt lại các lỗi trên ở mọi bản sau.

## 8. Khung AI chính thức (QĐ 2422/2026)

- Từ năm học 2026–27, mỗi lớp từ 1 đến 12 có 12 tiết AI mỗi năm. Không chấm điểm.
- App sẽ có Góc AI chạy hoàn toàn trong máy:
  - không chatbot, không camera, không tài khoản;
  - bé "dạy máy" bằng thẻ hình, máy đoán, sai thì bé sửa;
  - rô-bốt luôn nói rõ "mình là máy, mình có thể sai".
- Đợt đầu là AI-1 cho lớp 1, làm sau V1. Kế hoạch: `docs/superpowers/plans/2026-12-18-khung-ai-theo-lop.md`.

## 9. Soát sự thật mầm non – lớp 5

Đã soát và thấy đúng: thủ đô các nước, các số khẩn cấp, mốc lịch sử, lời khuyên khi cháy, động đất, sét, đuối nước.

Có 14 lỗi mới. Quan trọng nhất là an toàn giao thông:
- **Qua đường:** app đang dạy lớp 1 tự "nhìn trái, nhìn phải" rồi qua đường. Luật 2024 yêu cầu trẻ dưới 7 tuổi phải **nắm tay người lớn**.
- **Đèn vàng:** app dạy "đi chậm lại". Đúng ra là **dừng trước vạch**; "đi chậm" là nghĩa của đèn vàng nhấp nháy.
- **Ghế ô tô (thiếu):** app chưa có câu nào. Từ 1/1/2026, trẻ dưới 10 tuổi và cao dưới 1,35 m không ngồi ghế trước.

Cả 14 mục đã gộp vào bản LINT và các đợt V0 của từng lớp.

**Cần anh/chị chọn:** sau khi đánh răng thì "súc miệng" (cách dạy quen ở Việt Nam) hay "chỉ nhổ bọt, không súc" (theo NHS)?

## 10. Tiến độ phiên làm mã lúc khoảng 04:50

**Bản 192 (LINT)** đã xong trong cây làm việc. Phiên làm mã đang chạy toàn bộ test cho cả ba bản 190–192.

**Bộ test chung `content-lint`**
- Chạy khoảng 56 giây, kiểm 1.621 hàm sinh đề.
- Những gì bản 192 đã sửa:
  - Vị trí đáp án số được trải đều.
  - Định dạng Toán đã sạch.
  - Bỏ các phương án nhiễu trùng nhau.
  - Ẩn sao, bỏ đồng hồ ở trò phản xạ.
  - Sửa các lỗi an toàn giao thông.

**Còn chờ anh/chị duyệt:** câu ghế an toàn ô tô, dòng 22 trong phiếu duyệt.

## 11. Soát nội dung tiếng Anh: 81 lỗi mới (bản EN-FIX, làm sau LINT)

**Tra nghĩa sai.** Hàm tra từ cắt đuôi trước khi tìm nguyên từ, nên:
- "uses" hiện là "chúng tôi";
- "hates" hiện là "cái mũ";
- "notes" hiện là "không".

**Phiên âm giọng Mỹ (giọng mặc định) sai** ở các từ viết giống nhau mà đọc khác:
- "read" luôn hiện /red/;
- "live" luôn hiện /laɪv/.

**Câu sai ngữ pháp**, ví dụ "How much is the noodles?".

**Mầm non thấy số nhiều sai**: "strawberrys", "peachs".

**Lớp 12**: một nửa số câu trùng với lớp 10 trở xuống.

Phiên âm giọng Anh của mầm non đến lớp 3 đều đúng.

## 12. Soát nội dung tiếng Việt: 34 lỗi mới (bản VI-FIX, làm sau EN-FIX)

Chính tả gần như sạch. Các lỗi thật nằm ở những chỗ sau.

- **Chữ N dạy bằng "nho".** "Nho" có âm đầu là nh, không phải n, nên đổi sang "nấm".
- **Cách bỏ dấu không thống nhất.**
  - App phần lớn viết kiểu mới: hoà, khoẻ, thuỷ.
  - Bài vần lớp 1 lại viết "tòa, khỏe, thủy".
  - Tôi đã chốt theo kiểu mới cho thống nhất, vì sách giáo khoa hiện hành cũng viết như vậy.
- **Bài nghe âm đầu của mầm non.** Giọng Bắc đọc "chuối" và "trứng" có âm đầu giống nhau, nhưng app chấm là khác.
- **Bài xếp câu chỉ nhận một thứ tự.** "Em quét nhà giúp mẹ" và "Em giúp mẹ quét nhà" đều đúng.
- **Phương án sai lẫn từ gần nghĩa** với đáp án, ví dụ "to" và "lớn".

## 13. Soát kho truyện: 68 truyện, 26 lỗi mới (bản ST-FIX, làm sau VI-FIX)

- **Giờ đi ngủ:** app hiện có thể tự kể tiếp cả truyện đánh giặc, chằn tinh, sói. Sẽ không chọn các truyện này lúc đi ngủ nữa.
- **"Sự tích cây vú sữa":** truyện kết thúc khi mẹ chưa về. Đề xuất thêm kết mẹ về, mẹ con ôm nhau.
- **Tác quyền:** ba câu của "Sự tích cây vú sữa" gần như nguyên văn bài tập đọc trong sách giáo khoa. Sẽ tự viết lại.
- **Nhãn:** 6 truyền thuyết chưa có nhãn "📖 Truyền thuyết".
- **Câu hỏi sai:** câu hỏi "Củ cải khổng lồ" lấy củ cà rốt làm đáp án.

Có 5 câu cần anh/chị chọn. Đã thêm vào phiếu duyệt, mục D, dòng 23–27.
