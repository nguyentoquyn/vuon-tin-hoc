---
title: "Tạo dải chuyển sắc từ hai màu đầu cuối"
summary: "Tính mức thay đổi cho từng kênh màu và xây ba màu trung gian có khoảng cách đều theo giá trị RGB."
grades: [8]
topic: "Nội suy từng kênh màu RGB"
keywords: ["lớp 8","chuyển sắc","RGB","nội suy"]
---

## Sau bài này

- Tách màu thành các mức R, G, B và tính từng kênh theo cùng tỉ lệ.
- Kiểm hai màu đầu cuối và màu giữa bằng một ví dụ số.

## Kiến thức

Trong mô hình RGB đơn giản, mỗi màu gồm ba thành phần R, G và B. Với đặc tả cần ba màu ở giữa, lấy các tỉ lệ 1/4, 1/2 và 3/4. Cho từng kênh, cộng màu đầu với tỉ lệ nhân chênh lệch từ đầu tới cuối rồi làm tròn nếu cần. Các mức RGB cách đều theo số, còn độ sáng nhìn bằng mắt có thể không cách đều.

## Ví dụ

Màu đầu (40, 80, 120), màu cuối (120, 40, 200). Màu giữa là (80, 60, 160). Một số kênh có thể giảm trong lúc những kênh khác tăng.

## Tự luyện

1. Ở tỉ lệ 1/4, màu ví dụ là gì?
2. Kênh đỏ đầu và cuối đều 60. Các màu trung gian có kênh đỏ bao nhiêu?

### Đáp án gợi ý

1. (60, 70, 140). Lấy chênh lệch (80, −40, 80) nhân 1/4 rồi cộng màu đầu.
2. Đều 60, vì chênh lệch kênh đỏ bằng 0.
