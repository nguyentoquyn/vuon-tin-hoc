---
title: "So sánh hai danh sách đã sắp xếp bằng hai con trỏ"
summary: "Di chuyển dấu chỉ ở danh sách có khóa nhỏ hơn để tìm các mục chung trong một lượt."
grades: [7]
topic: "Tìm mục chung bằng hai dấu chỉ"
keywords: ["lớp 7","hai dấu chỉ","danh sách tăng","mục chung"]
---

## Sau bài này

- So hai mục hiện tại và biết nên chuyển dấu chỉ nào.
- Mô phỏng quy trình tìm mục chung của hai danh sách tăng có khóa duy nhất.

## Mục nhỏ hơn đã đi qua cơ hội khớp

Hai danh sách đều xếp tăng theo cùng quy tắc và mỗi khóa xuất hiện tối đa một lần trong từng danh sách. Đặt một dấu chỉ ở đầu mỗi danh sách. Khi hai khóa cùng giá trị, ghi một mục chung và dịch cả hai dấu chỉ sang phải.

Khi hai khóa khác nhau, dịch dấu chỉ đang trỏ khóa nhỏ hơn. Những khóa phía sau của danh sách kia đều lớn hơn khóa nhỏ ấy. Vì thế mục nhỏ ấy có thể bỏ qua. Kết thúc khi một dấu chỉ đi hết danh sách.

## Ví dụ

So danh sách vật tư chuẩn bị `[12, 17, 25, 31]` với danh sách đã kiểm `[14, 17, 21, 31]`. Bỏ qua 12 rồi 14, ghi 17. Sau đó so 25 với 21 và bỏ 21, rồi bỏ 25 khi gặp 31. Cuối cùng ghi 31.

## Tự luyện

1. Tìm mục chung của `[2, 5, 8]` và `[1, 2, 7, 8]`. Viết các cặp giá trị khớp.
2. Khi đang so 9 ở danh sách thứ nhất với 12 ở danh sách thứ hai, dịch dấu nào? Giải thích bằng thứ tự tăng.

### Đáp án gợi ý

1. Khớp `(2, 2)` rồi `(8, 8)`, nên tập mục chung gồm 2 và 8.
2. Dịch dấu ở danh sách thứ nhất. Mọi giá trị từ 12 trở đi ở danh sách thứ hai đều lớn hơn 9.
