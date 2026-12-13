---
title: "Kiểm tra các điểm thẳng hàng bằng tích chéo"
summary: "So hướng của hai độ dời từ cùng một điểm mà vẫn xử lý đường thẳng đứng."
grades: [10]
topic: "Kiểm tra thẳng hàng bằng tọa độ nguyên"
keywords: ["lớp 10","thuật toán","tọa độ","thẳng hàng","tích chéo"]
---

## Mục tiêu

- Chọn hai điểm mốc phân biệt làm hướng chuẩn.
- Tính tích chéo bằng 0 để kiểm một điểm còn lại.

## Giải thích

Chọn hai điểm khác nhau `A` và `B`. Tạo độ dời `u = B - A`. Với mỗi điểm `P` cần kiểm, tạo `v = P - A`. Điểm nằm trên cùng đường thẳng khi `u_x * v_y - u_y * v_x = 0`. Khi đó hai độ dời có cùng phương hoặc `v` bằng 0. Công thức dùng cả hai tọa độ nên đường thẳng đứng xử lý được theo cùng cách.

Nếu mọi điểm đều trùng nhau, chúng nằm trên một đường thẳng bất kỳ đi qua điểm đó. Có thể báo riêng trường hợp chưa xác định một hướng duy nhất.

## Ví dụ

Cho A(1,2), B(3,4) và P(5,6). Hai độ dời là (2,2) và (4,4), tích chéo bằng `2 × 4 - 2 × 4 = 0`. Điểm Q(4,6) cho độ dời (3,4), tích chéo `2 × 4 - 2 × 3 = 2` nên nằm ngoài đường thẳng.

## Luyện tập

1. A(2,1), B(2,4), P(2,7) có thẳng hàng không?
2. Vì sao cần tìm B khác A trước khi chạy kiểm tra cho các điểm còn lại?

### Đáp án gợi ý

1. Có. Hai độ dời (0,3) và (0,6) cho tích chéo bằng 0.
2. Nếu B trùng A, độ dời chuẩn (0,0) cho tích chéo 0 với mọi điểm, nên chưa phân biệt được điểm ngoài đường.

Xem [cheatsheet của bài](/cheatsheet/kiem-tra-cac-diem-thang-hang-bang-tich-cheo/).
