---
title: "Partition Pruning – Bỏ qua phân vùng không cần truy vấn"
summary: "Tổ chức dữ liệu theo phân vùng rồi dùng điều kiện ngày để không quét thư mục không liên quan."
grades: [12]
topic: "Phân vùng dữ liệu cho truy vấn lớn"
keywords: ["lớp 12", "partition pruning", "phân vùng", "ngày", "truy vấn"]
---

## Mục tiêu

- Đọc quy tắc phân vùng từ giá trị khóa, chẳng hạn năm và tháng.
- Xác định phân vùng nào có thể chứa các hàng thỏa truy vấn.
- Nhận biết phân vùng quá nhỏ hoặc quá nhiều làm tăng chi phí quản lý.

## Bỏ thư mục không thể có kết quả

Phân vùng chia tập dữ liệu thành các phần theo một khóa như ngày, lớp hoặc khu vực. Với dữ liệu nhật ký theo tháng, mỗi phần có thể mang nhãn năm/tháng. Khi truy vấn nêu một khoảng ngày, hệ thống dùng điều kiện để bỏ các phần nằm ngoài khoảng, rồi mới đọc tệp bên trong.

Việc này gọi là partition pruning. Điều kiện lọc cần tương thích với khóa phân vùng; bọc cột bằng một phép đổi dạng hoặc thiếu giới hạn có thể khiến hệ thống khó suy ra phần nào bỏ được. Quá nhiều phân vùng nhỏ cũng làm tăng số tệp và công lập lịch.

## Ví dụ

Kho nhật ký có phân vùng theo năm/tháng: 2026/01 đến 2026/12. Truy vấn từ 10/04/2026 đến 20/05/2026 chỉ cần mở phân vùng 2026/04 và 2026/05 rồi lọc biên ngày bên trong; các tháng còn lại không thể chứa kết quả.

## Luyện tập

1. Dữ liệu chia phân vùng theo năm. Truy vấn chỉ lấy năm 2024. Có thể bỏ các phân vùng năm nào?
2. Vì sao chia mỗi ngày thành hàng nghìn tệp rất nhỏ có thể làm truy vấn chậm dù tổng dữ liệu không lớn?

## Đáp án gợi ý

1. Có thể bỏ mọi phân vùng có nhãn năm khác 2024.
2. Hệ thống phải mở, lập lịch và quản lý nhiều tệp nhỏ; chi phí metadata có thể vượt phần đọc dữ liệu.

Xem [cheatsheet của bài](/cheatsheet/partition-pruning-theo-khoang-ngay/).
