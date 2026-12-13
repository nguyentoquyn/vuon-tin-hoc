---
title: "Tra nhanh về phân trang theo khóa"
summary: "Ghi đầy đủ khóa sắp xếp của dòng cuối rồi so đúng chiều ở truy vấn tiếp theo."
grades: [12]
topic: "Tổ chức và tối ưu cơ sở dữ liệu"
keywords: ["lớp 12","SQL","keyset pagination","con trỏ","ORDER BY","khóa phụ"]
lesson: "sql-phan-trang-bang-con-tro"
---

## Con trỏ bám theo ORDER BY

- **Thứ tự đầy đủ** kết thúc bằng cột hoặc nhóm cột giúp phân biệt mọi hàng.
- **Con trỏ** giữ mọi giá trị sắp xếp của dòng cuối trang.
- **Điểm giảm dần** tìm điểm thấp hơn sau con trỏ.
- **Mã tăng dần** tìm mã cao hơn khi cùng điểm.
- **LIMIT** giới hạn số hàng của trang tiếp theo.
- **Cập nhật điểm** có thể làm hàng đổi vị trí giữa các trang.
- **Ảnh chụp dữ liệu** hoặc mốc phiên bản giúp giữ danh sách nhất quán qua nhiều lần đọc.

Ôn [bài học đầy đủ](/bai-hoc/sql-phan-trang-bang-con-tro/).
