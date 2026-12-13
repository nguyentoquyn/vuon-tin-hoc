---
title: "Tra nhanh về chỉ mục duy nhất có điều kiện"
summary: "Chọn tập hàng cần ràng buộc và khóa phải duy nhất trong tập đó."
grades: [12]
topic: "Ràng buộc và tổ chức cơ sở dữ liệu"
keywords: ["lớp 12","SQLite","UNIQUE INDEX","chỉ mục một phần","WHERE","ràng buộc duy nhất"]
lesson: "sql-chi-muc-duy-nhat-co-dieu-kien"
---

## Ràng buộc theo trạng thái

- **WHERE của chỉ mục** chọn các hàng được đưa vào chỉ mục.
- **UNIQUE** buộc khóa duy nhất trong tập hàng đã chọn.
- **NOT NULL** bảo đảm mã dùng làm khóa luôn có giá trị.
- **Hàng ngoài điều kiện** vẫn được lưu trong bảng.
- **INSERT và UPDATE** đều chịu ràng buộc nếu hàng kết quả thuộc chỉ mục.
- **Đóng lượt cũ trước** giúp có chỗ cho lượt mới có cùng mã trong giao dịch.

Ôn [bài học đầy đủ](/bai-hoc/sql-chi-muc-duy-nhat-co-dieu-kien/).
