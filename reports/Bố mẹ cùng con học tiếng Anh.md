# Bố mẹ cùng con học tiếng Anh, kể cả khi bố mẹ không giỏi tiếng Anh

Ngày: 2026-12-18.
- Ghi chép kèm nguồn: `research_notes/Bố mẹ cùng con học tiếng Anh/notes.md`.
- Kế hoạch: `docs/superpowers/plans/2026-12-18-cung-con-tieng-anh.md`.

## Tóm tắt

Phim và trò chơi cho bé nghe giọng chuẩn. Phần giúp bé tiến bộ nhanh nhất lại nằm ngoài màn hình: **các lượt trò chuyện qua lại với người lớn**.
- Số lượt qua lại dự báo kỹ năng ngôn ngữ mạnh hơn số từ trẻ nghe được (Romeo 2018). Số lượt lúc nhỏ vẫn liên quan tới vốn từ 10 năm sau (Gilkerson 2018).
- Bố mẹ hỏi chuyện khi cùng con xem video truyện thì con 3 tuổi học được nhiều từ hơn hẳn so với xem một mình (Strouse 2013).
- Bố mẹ **không cần giỏi tiếng Anh**. App là người đọc tiếng Anh, bố mẹ hỏi chuyện bằng tiếng Việt.
- Bố mẹ không phải người bản xứ mà chuyển sang chỉ nói tiếng Anh ở nhà thì hại tiếng mẹ đẻ của con nhiều hơn là giúp tiếng Anh (Hoff). App **không bao giờ** khuyên làm vậy.

App đã có nhiều phần đúng hướng:
- câu gợi ý hỏi con sau mỗi lượt (`js/talk.js`);
- gợi ý tuần (`EN_WEEK_TIPS`);
- `tips` sau mỗi truyện và hoạt cảnh;
- mục "con đã quen";
- Giờ đi ngủ.

Còn thiếu năm điều:
1. Câu gợi ý hiện ra nhưng bố mẹ không được chỉ **cách** trò chuyện: hỏi, chờ con, khen hoặc nói thêm. Chính bước phản hồi mới tạo ra hiệu quả.
2. Chưa có câu tiếng Anh cho các sinh hoạt trong nhà.
3. Chưa có mục tiêu tuần do bố mẹ tự đặt. Đặt mục tiêu có tác dụng, còn chỉ nhắc nhở thì không.
4. Bố mẹ chỉ thấy số từ đã quen, chưa thấy những việc con **làm được**.
5. Chưa có cách giữ tiếng Anh qua kỳ nghỉ dài: nghỉ hè 2 tháng, nghỉ Tết.

## Bằng chứng chính

| Điều | Bằng chứng | Áp dụng |
|---|---|---|
| Hỏi – chờ – khen hoặc nói thêm | Đọc hỏi–đáp d = 0,59 (Mol 2008). Bố mẹ hỏi khi xem cùng thì con học nhiều từ hơn (Strouse 2013). | Thẻ "Trò chuyện sau phim" gồm 3 bước, câu hỏi bằng tiếng Việt. |
| Đếm lượt trò chuyện, không đếm phút | Romeo 2018; Gilkerson 2018 | Bố mẹ chạm một lần "Đã trò chuyện" (chỉ bố mẹ thấy). Mục tiêu là 3–5 lượt qua lại. |
| Giọng mẫu từ máy, bố mẹ tương tác | Chất lượng đầu vào tăng theo trình độ người nói (Hoff). Tiếp xúc đầu vào chuẩn dự báo khả năng nói (Muñoz 2014). Trẻ học âm khi có người thật (Kuhl 2003). | Câu sinh hoạt do Piper đọc mẫu. Bố mẹ chỉ nói theo tối đa 3 câu cho mỗi sinh hoạt. |
| Lời nhắc ít mà đúng | Tin nhắn READY4K khoảng 3 tin/tuần: hoạt động ở nhà +0,22–0,34 SD. Đặt mục tiêu +0,32 SD, chỉ nhắc thì không có tác dụng (Kalil 2022). | Tối đa 3 thẻ mỗi tuần theo nhịp sự thật / mẹo / khen. Bố mẹ tự chọn mục tiêu tuần. |
| Không áp lực | Áp lực của bố mẹ làm con kém tự tin và lo âu (Choi 2020). Bố mẹ tôn trọng sự tự chủ của con thì kết quả tốt hơn (Butler & Le 2018). | Không điểm, không so sánh, không nói "con chậm hơn". Không chuỗi ngày (QUY-TAC). |
| Việc con làm được | Bộ mô tả "làm được" Pre-A1/A1 cho trẻ 7–10 tuổi (Hội đồng châu Âu), CEFR-J pre-A1. Hồ sơ năng lực: bằng chứng về động lực còn yếu. | Sổ "Con làm được": 6–8 việc mỗi giai đoạn, bố mẹ đánh dấu khi thấy, app gợi ý từ dữ liệu sẵn có. |
| Kỳ nghỉ | 2 tháng hè trẻ mất từ rõ rệt. Ôn rải theo tuần giúp nhớ lâu hơn (Serrano & Huang 2018). | Chế độ kỳ nghỉ: ôn cách quãng 1 ngày, 1 tuần, 1 tháng, truyện Giờ đi ngủ tiếng Anh, gợi ý 10–15 phút mỗi ngày. |

## Quyết định (phiên nghiên cứu chốt)

1. **Không có tin nhắn hay thông báo đẩy.** App chạy offline và không có máy chủ. Thẻ tuần và thẻ "Trò chuyện sau phim" chỉ ở trang bố mẹ. Màn của bé không có thẻ hay câu hỏi cho người lớn (chủ dự án chốt ở Bản 196).
2. **Mục tiêu tuần chỉ bố mẹ thấy.** Bố mẹ chọn 2, 3 hoặc 5 tối mỗi tuần. App hiện "tuần này đã có 2 tối cùng con". Không chuỗi, không chữ "lỡ", không nhắc khi chưa đạt. Tuần mới bắt đầu lại nhẹ nhàng.
3. **Câu sinh hoạt.**
   - 4 sinh hoạt: ăn, tắm, ngủ, ra ngoài.
   - Mỗi sinh hoạt tối đa 3 câu cho mỗi giai đoạn.
   - Câu lấy theo chủ đề con đang học nếu có.
   - Piper đọc mẫu, bố mẹ nói theo.
4. **Sổ "Con làm được".**
   - Các mục là lời tự viết, tham khảo bộ mô tả của Hội đồng châu Âu và CEFR-J, không chép nguyên văn.
   - Có 3 giai đoạn: mầm non, lớp 1–3, lớp 4–5. Lớp 6 trở lên em tự đánh dấu.
5. **Chế độ kỳ nghỉ.**
   - Tự bật trong tháng 6–8 và 7 ngày quanh Tết. Bố mẹ tắt được.
   - Chỉ đổi cách chọn nội dung: ưu tiên ôn từ đến hạn, gợi ý Giờ đi ngủ tiếng Anh.
   - Không thêm việc, không đếm.
6. **Thứ tự làm.** CM1 (thẻ trò chuyện) và CM4 (sổ làm được) làm ngay sau PHIM3. CM2, CM3 và CM5 làm sau TG1.

## Điều chưa chắc
- Chưa có nghiên cứu định lượng về bố mẹ Việt Nam. Các bằng chứng chủ yếu từ Mỹ, châu Âu và Đông Á.
- Hiệu quả của câu tiếng Anh sinh hoạt khi bố mẹ đọc theo giọng chưa chuẩn chưa được đo. Vì vậy giới hạn 3 câu mỗi sinh hoạt và luôn có giọng mẫu.
- Hồ sơ năng lực có giúp con thêm động lực không thì chưa rõ. Sổ "Con làm được" chủ yếu để bố mẹ yên tâm và biết nên trò chuyện về gì.
