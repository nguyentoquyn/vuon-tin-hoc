---
title: "Kênh alpha tạo độ trong suốt trong ảnh"
summary: "Phân biệt màu RGB với độ trong suốt và tính màu hiển thị khi lớp ảnh phủ lên nền."
grades: [9]
topic: "Kênh alpha trong hình ảnh số"
keywords: ["lớp 9","alpha","RGBA","độ trong suốt","pixel"]
---

## Mục tiêu

- Phân biệt ba kênh màu RGB với kênh alpha.
- Đọc giá trị alpha từ trong suốt đến đục.
- Ước lượng màu của một pixel bán trong suốt trên nền.

## Giải thích

Một pixel RGB lưu cường độ đỏ, xanh lá và xanh dương. Ảnh có thêm **kênh alpha** lưu mức độ đục của pixel. Với thang 8 bit thường dùng, alpha 0 hoàn toàn trong suốt, còn 255 hoàn toàn đục. Giá trị ở giữa cho phép nhìn thấy cả lớp ảnh phía trước và nền phía sau.

Alpha không phải là một màu thứ tư. Màu cuối cùng phụ thuộc vào cả màu của lớp trước, alpha của nó và màu nền. Với alpha chuẩn hóa từ 0 đến 1, có thể ước lượng từng kênh theo công thức: màu cuối = alpha × màu trước + (1 − alpha) × màu nền.

## Ví dụ

Một lớp đỏ (255, 0, 0) có alpha xấp xỉ 0,5 phủ lên nền xanh dương (0, 0, 255) sẽ hiện gần (128, 0, 127), tức màu tím. Cùng pixel đó trên nền trắng sẽ cho màu khác; vì vậy một biểu tượng trong suốt cần được xem trên nền dự kiến.

## Luyện tập

1. Pixel có alpha 0 hiện thế nào trên nền?
2. Lớp đen bán trong suốt phủ lên nền trắng sẽ tối hay sáng hơn nền?
3. Vì sao lưu alpha hữu ích cho biểu tượng có hình không chữ nhật?

## Đáp án gợi ý

1. Trong suốt, nên nhìn thấy nền.
2. Tối hơn, vì màu đen của lớp trước hòa với màu trắng phía sau.
3. Những pixel ngoài đường viền có thể trong suốt thay vì bị tô thành một hình chữ nhật.

