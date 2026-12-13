---
title: "Tìm giá trị gần nhất ở hai bên vị trí chèn"
summary: "Đối chiếu hai giá trị kề một số cần tra và chọn theo khoảng cách, có quy tắc xử lý hòa."
grades: [7]
topic: "Tìm lân cận trong dãy đã sắp xếp"
keywords: ["lớp 7","giá trị lân cận","khoảng cách","thứ tự"]
---

## Sau bài này

- Xác định giá trị kề bên dưới và bên trên khóa trong dãy tăng.
- Tính hai khoảng cách và chọn kết quả theo quy tắc đã nêu.

## Sau khi xác định vị trí cần tra

Trong một dãy tăng, giả sử khóa nằm giữa hai mục. Mục ngay bên trái là giá trị lớn nhất chưa vượt khóa. Mục ngay bên phải là giá trị nhỏ nhất lớn hơn khóa trong trường hợp khóa vắng. Những mục xa hơn về cùng một phía có khoảng cách bằng hoặc lớn hơn mục kế bên.

Để chọn giá trị gần nhất, so khóa với hai mục kề. Nếu khóa trùng một mục, khoảng cách là 0. Nếu nằm ngoài hai đầu dãy, chỉ có một phía để chọn. Khi khoảng cách bằng nhau, áp dụng quy ước của bài, chẳng hạn ưu tiên giá trị nhỏ hơn.

## Ví dụ

Kệ có hộp dài `12, 18, 24, 31` cm. Đồ vật gợi ý một hộp gần `26 cm`. Hai ứng viên là 24 và 31, có khoảng cách 2 và 5. Nếu nhiệm vụ là tìm kích thước gần nhất về số, đáp án là 24 cm. Bài toán cần hộp chứa vừa đồ vật sẽ dùng thêm điều kiện kích thước tối thiểu.

## Tự luyện

1. Trong dãy `5, 11, 15, 28`, giá trị nào gần `13` nhất nếu ưu tiên số nhỏ hơn khi hòa?
2. Tra `32` rồi `11` trong dãy trên. Kết quả gần nhất lần lượt là gì?

### Đáp án gợi ý

1. Cả 11 và 15 cách 13 đúng 2 đơn vị. Theo quy ước, chọn 11.
2. `32` nằm ngoài đầu trên nên chọn 28. `11` có trong dãy nên chọn 11.
