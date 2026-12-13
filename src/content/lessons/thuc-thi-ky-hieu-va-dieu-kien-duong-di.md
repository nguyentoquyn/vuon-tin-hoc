---
title: "Theo dấu điều kiện đường chạy bằng thực thi ký hiệu"
summary: "Thay một giá trị cụ thể bằng ký hiệu để suy ra miền đầu vào đi tới mỗi nhánh."
grades: [11]
topic: "Phân tích chương trình bằng thực thi ký hiệu"
keywords: ["lớp 11", "symbolic execution", "điều kiện đường chạy", "kiểm thử", "nhánh"]
---

## Mục tiêu

1. Gán ký hiệu cho đầu vào thay vì chọn ngay một số cụ thể.
2. Cập nhật điều kiện khi chương trình đi qua nhánh.
3. Tìm giá trị cụ thể thỏa một điều kiện đường chạy.

## Kiến thức

Thực thi ký hiệu chạy mô hình chương trình với biến tượng trưng như x. Khi gặp if x > 0, nhánh đúng thêm điều kiện x > 0; nhánh sai thêm x ≤ 0. Các điều kiện tích lũy mô tả miền đầu vào đi tới đường chạy đó. Bộ giải ràng buộc có thể tìm một giá trị đại diện cho mỗi đường. Số đường có thể tăng rất nhanh theo số nhánh, nên đây là kỹ thuật hỗ trợ kiểm thử chứ không phải cách tự động chứng minh mọi chương trình.

## Ví dụ

Đoạn mã kiểm tra x > 0 rồi kiểm tra x % 2 == 0. Đường tới thông báo “số dương chẵn” có điều kiện x > 0 và x chia hết cho 2; giá trị 2 thỏa cả hai.

## Luyện tập

1. Điều kiện đường tới nhánh sai của if x > 0 là gì?
2. Nêu một giá trị đi vào thông báo “x dương và chẵn”.

### Đáp án gợi ý

1. x ≤ 0.
2. x=2 hoặc x=4.

Xem [cheatsheet của bài](/cheatsheet/thuc-thi-ky-hieu-va-dieu-kien-duong-di/).

