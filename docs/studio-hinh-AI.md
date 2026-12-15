# Hình cho 🎬 Studio của bé: danh sách và câu lệnh tạo bằng AI

Dùng công cụ nào cũng được. **Gemini cho hình 3D rất chân thực và đẹp**, nên dùng Gemini. Câu lệnh viết bằng tiếng Anh vì các công cụ hiểu tốt hơn.

**Lưu ý khi dùng Gemini** (đã thử với hình mẫu "3 bạn chạy trong bong bóng"):
- Dấu ✦ của Gemini ở góc ảnh: **không cần xoá**, công cụ tự bỏ.
- Nền trắng hay nền đen đều được, công cụ tự nhận màu nền ở mép ảnh. Nền **trắng** vẫn tốt nhất.
- **Không** để vật nằm trong bong bóng, khối kính, khói, tia sáng hay vệt chuyển động: phần bên trong những thứ đó không cắt được, sẽ còn một mảng nền.
- Mỗi ảnh **một vật**, đứng tách hẳn khỏi mép ảnh.

## Quy tắc chung (dán kèm mọi câu lệnh)

```
high-quality 3D animated film style render, realistic materials and soft studio lighting, high detail,
cute and friendly for young children, single object centered, fully visible with nothing cut off,
plain pure white background, no bubble, no glass, no smoke, no motion streaks, no light rays,
no text, no shadow on the ground, not resembling any existing cartoon or brand character
```

- **Nền trắng trơn** (hoặc nền trong suốt nếu công cụ có tùy chọn "transparent background", ví dụ ChatGPT). Tôi sẽ tự cắt nền.
- Ảnh **vuông, càng lớn càng tốt** (1024×1024 trở lên).
- **Không** giống nhân vật có bản quyền (Elsa, Hello Kitty, Disney…).
- Mỗi món tạo vài lần, chọn hình đẹp nhất. Đặt tên file đúng như cột "Tên file".
- Gửi cho tôi bằng cách chép cả thư mục vào `D:\Document\MyData\2026\AI\LearnChildren\promo\studio-raw\`.

## 1. Đồ đội đầu (nhìn thẳng từ phía trước)

| Tên file | Câu lệnh (thêm quy tắc chung phía sau) |
|---|---|
| crown-gold.png | a golden princess crown with red ruby gems and small pearls, front view |
| tiara-silver.png | a delicate silver tiara with sparkling small diamonds, front view |
| flower-wreath.png | a wreath of fresh pink roses, daisies and green leaves worn on the head, front view |
| party-hat.png | a colorful striped birthday party cone hat with a fluffy pompom on top, front view |
| witch-hat.png | a cute purple witch hat with little golden stars, front view |
| big-bow.png | a big shiny pink satin hair bow, front view |

## 2. Tai thú (một cặp tai trên băng đô, nhìn thẳng)

| Tên file | Câu lệnh |
|---|---|
| ears-cat.png | a pair of fluffy cat ears on a thin headband, white fur with pink inside, front view |
| ears-bunny.png | a pair of tall fluffy white bunny ears with pink inside on a thin headband, front view |
| ears-bear.png | a pair of round fluffy brown teddy bear ears on a thin headband, front view |
| horn-unicorn.png | a glittery pastel rainbow unicorn horn with two small flowers on a thin headband, front view |
| ears-fox.png | a pair of fluffy orange fox ears with white tips on a thin headband, front view |

## 3. Đồ trên mặt (nhìn thẳng)

| Tên file | Câu lệnh |
|---|---|
| glasses-heart.png | pink heart-shaped sunglasses, front view |
| glasses-star.png | gold star-shaped party glasses, front view |
| nose-clown.png | a shiny red round clown nose, front view |
| whiskers-cat.png | cute cat nose with whiskers, like face paint stickers, front view |
| cheeks-sparkle.png | two round pink blush cheek circles with small sparkles, front view |

## 4. Khung phủ cả màn hình (ảnh dọc 9:16, chừa trống ở giữa)

Với nhóm này **không** dùng câu "single object centered". Thay bằng:
`decorative frame around the edges only, the center is completely empty plain white, vertical 9:16`

| Tên file | Câu lệnh |
|---|---|
| frame-castle.png | fairytale princess castle towers and pink flags along the edges |
| frame-flowers.png | lush garden flowers and butterflies along the edges |
| frame-stars.png | night sky with glowing stars and a crescent moon along the edges |
| frame-sea.png | underwater coral, bubbles and small friendly fish along the edges |

## 5. Bạn nhảy (đứng cạnh bé, toàn thân)

Thêm vào câu lệnh: `full body, standing, front view, arms slightly away from the body, friendly smile, simple pose`.

| Tên file | Câu lệnh |
|---|---|
| buddy-princess.png | a little princess girl with golden hair in a pink ball gown and a small tiara |
| buddy-prince.png | a little prince boy in a blue royal outfit with a small crown |
| buddy-teddy.png | a soft brown teddy bear with a red bow tie |
| buddy-kitten.png | a white kitten standing on two legs with a pink ribbon |
| buddy-puppy.png | a golden puppy standing on two legs with a blue collar |
| buddy-unicorn.png | a small white unicorn with a pastel rainbow mane, standing |

**Nếu được thì tách mảnh** (để bạn nhảy vẫy tay, nghiêng đầu): với mỗi bạn nhảy, nhờ công cụ sửa ảnh tạo thêm 3 hình **cùng nhân vật, cùng góc nhìn**:
- `buddy-princess-body.png`: nhân vật **không có đầu và hai tay**;
- `buddy-princess-head.png`: chỉ phần đầu;
- `buddy-princess-arm.png`: chỉ một cánh tay (tay phải của nhân vật), từ vai tới bàn tay.

Không tách được cũng không sao. Chỉ cần hình nguyên con, bạn nhảy vẫn nhún, lắc, nghiêng theo nhạc.

## Ưu tiên nếu ít thời gian

Làm trước 10 món này là đủ cho bé thử: crown-gold, tiara-silver, flower-wreath, ears-cat, ears-bunny, horn-unicorn, glasses-heart, frame-castle, buddy-princess, buddy-teddy.
