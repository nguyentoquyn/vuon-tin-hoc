---
title: "B+ tree quét nhanh một khoảng khóa"
summary: "Theo dõi đường tìm tới lá rồi đọc các trang lá liên tiếp để lấy giá trị trong khoảng."
grades: [12]
topic: "Chỉ mục phân trang cho truy vấn khoảng"
keywords: ["lớp 12", "B+ tree", "chỉ mục", "truy vấn khoảng", "trang lá"]
---

## Mục tiêu

- Phân biệt nút trong dùng khóa chỉ đường với trang lá chứa khóa và vị trí bản ghi.
- Mô phỏng tìm trang lá đầu tiên rồi quét theo liên kết để trả lời truy vấn khoảng.
- Giải thích vì sao cây cân bằng giữ số lần đọc trang ở mức thấp.

## Từ khóa chỉ đường tới trang lá

B+ tree lưu khóa theo thứ tự. Nút trong chứa một số khóa phân cách và con trỏ tới trang con. Khi tìm khóa, ta so sánh để chọn nhánh. Các giá trị bản ghi nằm ở trang lá; các lá thường được nối theo thứ tự để duyệt một khoảng liên tiếp. Một hệ quản trị thật có chi tiết triển khai riêng, nhưng mô hình trang giúp ước lượng số lần đọc từ bộ lưu trữ.

Muốn đọc các khóa từ 14 tới 26, trước tiên đi từ nút gốc tới lá có thể chứa 14. Sau đó đọc lá hiện tại và các lá kế tiếp, dừng khi khóa lớn hơn 26. Không cần quay về gốc cho từng khóa trong khoảng.

## Ví dụ

Các trang lá là [8, 13] → [17, 21] → [25, 29] → [34, 40]. Truy vấn từ 14 đến 26 bắt đầu ở trang thứ hai, lấy 17, 21, 25, rồi dừng vì 29 > 26. Nếu phải tìm từng giá trị riêng, hệ thống có thể đi qua các nút trong nhiều lần.

## Luyện tập

1. Với các lá [3, 6] → [9, 12] → [15, 18], truy vấn từ 8 đến 15 trả về những khóa nào?
2. Vì sao sau khi tới lá đầu tiên, truy vấn khoảng có thể đọc các lá kế tiếp thay vì tìm lại từ gốc?

## Đáp án gợi ý

1. Trả về 9, 12, 15.
2. Các lá giữ thứ tự khóa và có liên kết kế tiếp; quét tuần tự tránh lặp lại đường tìm trong cây.

Xem [cheatsheet của bài](/cheatsheet/b-plus-tree-quet-khoang/).
