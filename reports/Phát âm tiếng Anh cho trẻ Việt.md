# Phát âm tiếng Anh cho trẻ Việt: lộ trình chung từ mầm non đến lớp 9

Ngày: 2026-12-18.
- Ghi chép kèm nguồn: `research_notes/Phát âm cho trẻ Việt/notes.md`.
- Kế hoạch: `docs/superpowers/plans/2026-12-18-phat-am-tre-viet.md`.

## Tóm tắt

Các kế hoạch hiện có đã đúng hướng: cặp "Một hay nhiều?" (E3), "Nghe kỹ nào" (G3), Góc phát âm lớp 6–7 (L6). Tất cả đều nghe trước rồi mới nói, và không chấm điểm. Nghiên cứu lần này chỉ ra bốn chỗ cần chỉnh.

1. **Thứ tự âm phải xếp theo mức gây khó hiểu.**
   - Âm cuối và -s/-ed đứng đầu, rồi đến **cụm phụ âm đầu** (stop, play): Lingua Franca Core coi đây là cốt lõi.
   - Sau đó là các cặp tải chức năng cao chưa có trong kế hoạch nào: **l/n**, **s/sh**, **ee/i ngắn** (sheep/ship), **p/b**, **a/e** (bad/bed).
   - **/θ ð/ để cuối cùng**, và chấp nhận bé nói gần như t hoặc f (Levis 2005; Suzukida & Saito 2021).
   - Kế hoạch L6 hiện đặt /θ ð/ trước trọng âm và chưa có cụm đầu, l/n, s/sh.
2. **Phương ngữ.** Trẻ miền Bắc dễ nói red thành "zed", có vùng lẫn l/n. Trẻ miền Nam dễ lẫn z với j (VietSpeech). Một cài đặt nhỏ "Nhà mình nói giọng…" giúp app thêm đúng cặp âm bé cần.
3. **Dưới 8 tuổi chỉ dùng một giọng khi luyện nghe.** Nhiều giọng không giúp trẻ, trẻ học với một giọng còn nhỉnh hơn (Giannakopoulou 2017; Brekelmans 2025). Từ 8 tuổi mới mời nghe giọng thứ hai.
4. **Nhịp và trọng âm qua vỗ tay.** Tiếng Việt không có trọng âm từ. Vỗ tay theo nhịp từ mới giúp trẻ phát âm tốt hơn (Baills & Prieto 2022). Chant đang có chưa đánh dấu âm tiết nhấn.

## Lộ trình 10 đích âm

| # | Đích | Cặp ví dụ (từ của bé) | Bắt đầu | Trò |
|---|---|---|---|---|
| 1 | Âm cuối tắc, hữu thanh/vô thanh | bee/bead, cap/cat, car/card | Lớp 1 HK2 | Nghe kỹ nào |
| 2 | -s/-z số nhiều, ngôi 3 | cat/cats, dog/dogs, bee/bees | Lớp 1 HK2 | Một hay nhiều? (E3) |
| 3 | Cụm phụ âm đầu | top/stop, pay/play, bed/bread | Lớp 2 | Nghe kỹ nào |
| 4 | Cụm cuối và -ed | bell/belt, net/nest, jump/jumped | Lớp 3 (-ed lớp 4) | Nghe kỹ nào, Góc phát âm |
| 5 | l/n (thêm khi nhà chọn "hay lẫn l/n") | light/night, low/no | Lớp 2 | Nghe kỹ nào |
| 6 | s/sh, ch/sh | sea/she, sip/ship, chair/share | Lớp 2 | Nghe kỹ nào |
| 7 | ee dài / i ngắn | sheep/ship, seat/sit, feet/fit | Lớp 3 | Nghe kỹ nào |
| 8 | r/z (giọng Bắc), z/j (giọng Nam) | rip/zip, red/zed; zoo/Jew, jam/zam | Lớp 2 | Nghe kỹ nào, theo cài đặt |
| 9 | p/b, a/e | pig/big, pear/bear, bad/bed, pan/pen | Lớp 3 | Nghe kỹ nào |
| 10 | Trọng âm từ | TEA-cher, ba-NA-na, ho-TEL | Mầm non (vỗ tay trong chant), lớp 3 (trò) | Chant, "Vỗ tay theo từ" |

/θ ð/ xếp sau cả 10 đích này, từ lớp 5–6.

**Liều luyện.**
- Mỗi đích khoảng 10 buổi ngắn, rải trong ít nhất 2 tuần. Giannakopoulou dùng 10 buổi × 320 lượt cho trẻ 8 tuổi.
- Bé 3–8 tuổi: mỗi buổi 20–40 lượt, khoảng 5 phút. Con số này tự điều chỉnh từ nghiên cứu, chưa kiểm.
- Giữ tỉ lệ đúng 80–90% như E3.

## Vòng nói "Nghe – Nói – Nghe lại"

Dùng cho lớp 1 trở lên, chỉ khi bố mẹ đã bật ghi âm.
- Cách chạy: giọng mẫu → bé nói và app ghi lại → phát giọng mẫu, giọng bé, rồi giọng mẫu lần nữa. Không nhận xét.
- Đây là cách "nhắc lại câu đúng" mà không phán xét (Saito & Lyster 2012).
- Mỗi từ nghe giọng mình tối đa 3 lần liền.
- Gợi ý duy nhất là một câu chỉ chỗ cần nghe, ví dụ "Nghe kỹ âm cuối nhé!". Không bao giờ có "Sai rồi" hay "Thử lại".

## Quyết định (phiên nghiên cứu chốt)

1. **Cài đặt giọng vùng.**
   - `settings.viDialect`: `'bac'|'trung'|'nam'|'khong'`, mặc định `khong`, tức không thêm cặp phương ngữ.
   - Có thêm ô "Nhà mình hay lẫn l/n".
   - Bố mẹ chọn ở khu bố mẹ. App không đoán.
2. **Xếp lại thứ tự L6.** -s/-z/-ɪz → -ed → cụm đầu → cụm cuối → l/n, s/sh, ee/i → trọng âm → /θ ð/ cuối cùng. /θ ð/ không bao giờ là "lỗi".
3. **Một giọng dưới 8 tuổi.** G3 và E3 không mời nghe giọng kia cho tới lớp 3. Từ lớp 3 xen giọng thứ hai nếu đã tải, mỗi buổi một giọng. Mỗi lượt đổi cao độ ±5% cho có chút đa dạng: chi phí thấp, chưa có bằng chứng.
4. **Âm cuối đọc chậm.** Sau câu mẫu, app đọc riêng từ đích một lần nữa bằng `length_scale` chậm (Rogers 2017). Không dùng file âm thanh.
5. **Trọng âm trong chant.** Dữ liệu chant đánh dấu âm tiết nhấn bằng chữ hoa, ví dụ `ba-NA-na`. Khi đọc, nhịp vỗ tay to ở âm tiết đó.

## Điều chưa chắc
- Lỗi theo phương ngữ khi nói tiếng Anh mới suy ra từ âm vị tiếng Việt, chưa có nghiên cứu so sánh trực tiếp.
- Chưa biết Piper đọc từ vô nghĩa (zam, zed) có rõ không. Cần nghe thử cả hai giọng trước khi đưa vào.
- Số lượt mỗi buổi cho trẻ 3–8 tuổi là tự điều chỉnh, cần đo trên bé thật.
