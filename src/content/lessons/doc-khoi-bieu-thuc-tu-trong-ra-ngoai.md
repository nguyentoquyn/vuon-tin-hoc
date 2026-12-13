---
title: "Đọc khối biểu thức lồng nhau từ trong ra ngoài"
summary: "Theo cấu trúc lồng để tìm phép tính bên trong và tránh nhầm với cách đọc phẳng các toán tử."
grades: [8]
topic: "Thứ tự tính của biểu thức lồng"
keywords: ["lớp 8","biểu thức","khối lồng","thứ tự tính"]
---

## Sau bài này

- Xác định các biểu thức con trong một khối đã lắp.
- Viết hai cách lồng khác nhau để đạt hai kết quả có chủ đích.

## Một ô có thể chứa cả biểu thức

Trong công cụ lập trình trực quan, một khối nhân có thể nhận số trong mỗi ô hoặc nhận kết quả của một khối cộng được lồng vào ô. Để dự đoán kết quả, tìm khối sâu nhất rồi tính từ trong ra ngoài. Cặp ngoặc của cách viết trên giấy giúp ghi lại cấu trúc đó.

Khi chuyển từ lời yêu cầu sang khối, đặt ngoặc quanh phần cần tính trước. Quan sát đường viền của khối nào chứa khối nào. Sau khi lắp, dùng số nhỏ để kiểm tra cả kết quả và ý nghĩa của từng giá trị trung gian.

## Ví dụ

Nhóm chuẩn bị 4 khay. Mỗi khay có 3 bút ngắn và 2 bút dài. Đưa khối `3 + 2` vào một ô của khối nhân `4 × (…)`, nên kết quả là 20. Nếu mỗi nhóm có 4 khay với 3 bút và có thêm 2 bút dự phòng chung, lồng `(4 × 3) + 2`, được 14.

## Tự luyện

1. Tính `18 − (3 × 4)` và `(18 − 3) × 4`. Cách lồng nào cho kết quả 6?
2. Một gói có 8 thẻ và bỏ 2 thẻ màu, rồi lấy 3 gói giống nhau. Viết biểu thức đúng để đếm thẻ còn.

### Đáp án gợi ý

1. Cách thứ nhất cho `18 − 12 = 6`. Cách thứ hai cho `15 × 4 = 60`.
2. `3 × (8 − 2)` cho `18`. Lồng phép trừ trong phép nhân vì bỏ 2 thẻ ở từng gói.
