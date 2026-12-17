---
title: "Tra nhanh – C++17 – Biểu diễn bảng nhiều hàng bằng vector lồng nhau"
summary: "Mô hình hóa bảng kích thước thay đổi bằng vector của các vector."
grades: [10]
topic: "C++17 · cấu trúc dữ liệu vector"
keywords: ["C++17", "STL", "vector lồng nhau", "bảng", "ma trận"]
lesson: "cpp10-stl-long-nhieu-dong"
---

## Ghi nhớ
- vector<vector<int>> biểu diễn dãy các hàng.
- Khởi tạo r hàng cột tạo rc giá trị nếu mọi hàng dài c.
- Truy cập a[i][j] là O(1) khi chỉ số hợp lệ.
- Mỗi hàng quản lý vùng nhớ riêng và có thể dài khác nhau.
- Không giả định toàn bảng là một khối liên tục.
- Tạo rc phần tử tốn O(rc) thời gian và bộ nhớ.

Ôn [bài biểu diễn bảng nhiều hàng bằng vector lồng nhau](/bai-hoc/cpp10-stl-long-nhieu-dong/).
