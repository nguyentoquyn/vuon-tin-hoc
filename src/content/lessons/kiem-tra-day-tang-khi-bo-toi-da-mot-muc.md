---
title: "Kiểm tra dãy tăng sau khi bỏ tối đa một mục"
summary: "Thử bỏ từng vị trí và dùng phép kiểm tăng nghiêm ngặt để xác nhận một đáp án."
grades: [9]
topic: "Thử một chỉnh sửa trên dãy có thứ tự"
keywords: ["lớp 9","dãy tăng","vị trí ứng viên","kiểm thử","bỏ phần tử"]
---

## Mục tiêu

- Kiểm tra được điều kiện tăng nghiêm ngặt trước và sau một lần bỏ.
- Tìm vị trí hợp lệ hoặc chứng minh rằng mọi lựa chọn trong dãy ngắn đều thất bại.

## Giải thích

Dãy tăng nghiêm ngặt khi mọi cặp kề còn lại thỏa `truoc < sau`. Trước hết thử dãy nguyên vẹn. Nếu chưa đạt, thử từng vị trí cần bỏ. Khi thử, so cả cặp mới được nối qua khoảng vừa bỏ. Có thể tạo một lát cắt trước vị trí và một lát cắt sau vị trí rồi ghép chúng để kiểm.

Cách dễ đọc này hợp với dãy nhỏ vì mỗi vị trí có thể dẫn đến một lượt kiểm riêng. Nếu sửa bài toán thành bỏ đúng một mục, cần ghi rõ yêu cầu đó trước khi chọn đáp án.

## Ví dụ

Dãy `[1, 4, 2, 3]` có cặp 4 rồi 2 đi xuống. Bỏ số 4 cho `[1, 2, 3]`, đạt tăng nghiêm ngặt. Bỏ số 2 cho `[1, 4, 3]`, vẫn còn cặp đi xuống.

## Luyện tập

1. Với `[1, 2, 2, 3]`, có thể bỏ vị trí nào để dãy tăng nghiêm ngặt?
2. Vì sao `[3, 2, 1]` không thể đạt yêu cầu sau khi bỏ tối đa một mục?

### Đáp án gợi ý

1. Chỉ số 1 hoặc 2. Bỏ một trong hai số 2 cho `[1, 2, 3]`.
2. Sau bất kỳ lượt bỏ nào, còn hai số theo thứ tự giảm. Dãy ban đầu cũng giảm.

Xem [cheatsheet của bài](/cheatsheet/kiem-tra-day-tang-khi-bo-toi-da-mot-muc/).
