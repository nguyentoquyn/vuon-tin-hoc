---
title: "Tra nhanh · R-tree và truy vấn vùng"
summary: "Ôn hộp giới hạn, cắt nhánh và bước lọc chính xác."
grades: [12]
topic: "Chỉ mục truy vấn dữ liệu không gian"
keywords: ["lớp 12", "R-tree", "chỉ mục không gian", "truy vấn"]
lesson: "rtree-chi-muc-khong-gian"
---

## Tra cứu nhanh

- R-tree nhóm đối tượng bằng các hộp chữ nhật giới hạn.
- Nút trong lưu hộp bao các hộp ở tầng dưới.
- Hộp không giao vùng hỏi cho phép bỏ qua cả nhánh.
- Các hộp chồng lấn có thể khiến phải kiểm tra nhiều nhánh.
- Hộp giao truy vấn chỉ tạo ứng viên, chưa chứng minh hình thật giao.
- Dùng phép hình học chính xác để lọc ứng viên thừa.

Ôn [bài học](/bai-hoc/rtree-chi-muc-khong-gian/).
