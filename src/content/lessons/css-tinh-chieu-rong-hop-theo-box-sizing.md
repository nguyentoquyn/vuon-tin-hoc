---
title: "CSS Box Model – Tính chiều rộng gồm nội dung, đệm và viền"
summary: "Tính chiều rộng thực tế của hai hộp CSS và chọn box-sizing theo phạm vi kích thước cần đặt."
grades: [9]
topic: "Chiều rộng hộp nội dung và hộp viền"
keywords: ["lớp 9","CSS","box-sizing","padding","border"]
---

## Mục tiêu

- Tính chiều rộng đến mép viền khi đặt `width`, `padding` và `border`.
- Tính chiều rộng vùng nội dung từ một hộp dùng `border-box`.

## Giải thích

Đi từ trong ra ngoài có vùng nội dung, vùng đệm, viền và khoảng cách ngoài. Với `box-sizing: content-box`, `width` đặt chiều rộng vùng nội dung. Chiều rộng đến mép viền là `width` cộng đệm trái, đệm phải, viền trái và viền phải. Với `box-sizing: border-box`, `width` đặt chiều rộng đến mép viền trong những trường hợp vùng đệm và viền nằm vừa bên trong. Tìm vùng nội dung bằng cách trừ các phần đệm và viền.

Khoảng cách ngoài `margin` vẫn nằm bên ngoài phép tính đến mép viền ở cả hai chế độ.

## Ví dụ

Một thẻ có `width: 200px`, đệm hai bên đều `12px`, viền hai bên đều `2px`. Ở chế độ `content-box`, thẻ rộng `200 + 12 + 12 + 2 + 2 = 228px` tới mép viền. Ở chế độ `border-box`, thẻ rộng 200 px tới mép viền và phần nội dung còn 172 px.

## Luyện tập

1. Tính chiều rộng tới mép viền của hộp mặc định có `width: 100px`, đệm hai bên 5 px và viền hai bên 1 px.
2. Hộp dùng `border-box`, rộng 140 px đến mép viền, đệm hai bên 10 px và viền hai bên 2 px. Nội dung rộng bao nhiêu?

### Đáp án gợi ý

1. 112 px.
2. 116 px, bằng `140 - 20 - 4`.

Xem [cheatsheet của bài](/cheatsheet/css-tinh-chieu-rong-hop-theo-box-sizing/).
