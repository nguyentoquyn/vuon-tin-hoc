---
title: "Ghép hai danh sách bằng cách lấy xen kẽ"
summary: "Tạo danh sách chung từ hai dãy và xử lý khi một dãy hết trước."
grades: [6]
topic: "Ghép danh sách luân phiên"
keywords: ["lớp 6","xen kẽ","lượt lấy","thứ tự trong dãy"]
---

## Sau bài này

- Mô phỏng được lượt lấy một mục từ từng dãy theo thứ tự.
- Hoàn thành danh sách chung khi hai dãy dài khác nhau.

## Giữ thứ tự trong từng dãy

Chọn dãy bắt đầu. Trong mỗi vòng, lấy mục chưa dùng đầu tiên của dãy A nếu còn, rồi làm tương tự với dãy B. Dừng khi cả hai đã hết mục. Một cách làm trên giấy là gạch mục vừa lấy và đặt bút đánh dấu trước mục chưa dùng đầu tiên.

Quy tắc giữ thứ tự riêng của mỗi dãy. Khi một dãy hết, các mục còn lại đi vào kết quả theo đúng thứ tự ban đầu.

## Ví dụ

Dãy A có `A1, A2, A3`, dãy B có `B1, B2`. Bắt đầu ở A, kết quả là `A1, B1, A2, B2, A3`. Lượt lấy cuối từ A vẫn được thực hiện.

## Luyện tập

1. Ghép `[đỏ, cam]` và `[trắng, đen, xám, tím]`, bắt đầu ở dãy đầu.
2. Nếu A trống và B có ba mục, kết quả có bao nhiêu mục và thứ tự thế nào?

### Đáp án gợi ý

1. Kết quả là đỏ, trắng, cam, đen, xám, tím.
2. Kết quả có ba mục theo đúng thứ tự của B.

Xem [cheatsheet Ghép danh sách luân phiên](/cheatsheet/gop-hai-day-xen-ke/).
