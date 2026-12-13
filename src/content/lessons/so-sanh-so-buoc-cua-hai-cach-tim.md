---
title: "So sánh cách tìm bằng số lần kiểm tra"
summary: "Ước lượng số phép so sánh cần thiết khi danh sách tăng kích thước."
grades: [5]
topic: "Hiệu quả thuật toán tìm kiếm"
keywords: ["lớp 5","Hiệu quả thuật toán tìm kiếm","so sanh so buoc cua hai cach tim"]
---

## Mục tiêu
- Đếm số lần kiểm tra của cách tìm tuần tự.
- Mô tả vì sao chia đôi giảm vùng tìm.
- Không nhầm số bước với thời gian thực trên mọi thiết bị.

## Giải thích
Đếm số lần so sánh giúp ước lượng thuật toán có mở rộng tốt không. Tìm tuần tự có thể phải xem gần như mọi mục; khi danh sách đã sắp xếp, tìm bằng cách chia đôi bỏ được nửa sau mỗi lần. Đây là so sánh số bước trong mô hình, không phải dự đoán chính xác thời gian trên mọi máy hoặc mọi mạng.

## Ví dụ cụ thể
Danh sách 8 mục có thể cần tối đa 8 lần tìm tuần tự; chia đôi có thể thu hẹp còn 4, rồi 2, rồi 1 mục.

## Bài luyện tập
Danh sách đã sắp xếp có 16 mục. Sau ba lần chia đôi, vùng còn lại tối đa bao nhiêu mục?

### Đáp án
16 → 8 → 4 → 2, nên còn tối đa 2 mục sau ba lần chia đôi; lần tiếp theo có thể xác định một mục.

