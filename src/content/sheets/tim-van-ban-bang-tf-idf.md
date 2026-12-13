---
title: "Tra nhanh về TF-IDF"
summary: "Đếm từ trong đoạn và giảm trọng số từ xuất hiện ở nhiều tài liệu."
grades: [12]
topic: "Khoa học dữ liệu và truy xuất thông tin"
keywords: ["lớp 12","TF-IDF","tần số từ","tần số tài liệu","tìm kiếm","xếp hạng"]
lesson: "tim-van-ban-bang-tf-idf"
---

## Tính trọng số từ

- **TF** đếm số lần từ xuất hiện trong tài liệu đang xét.
- **df** đếm số tài liệu có từ, mỗi tài liệu chỉ thêm một đơn vị.
- **IDF** trong bài bằng `ln(N / df)` với từ có trong tập.
- **TF-IDF** bằng tích của TF và IDF.
- **Từ có ở mọi tài liệu** nhận IDF bằng 0 theo công thức đã chọn.
- **Điểm truy vấn** trong ví dụ cộng trọng số các từ truy vấn phân biệt.

Ôn [bài học đầy đủ](/bai-hoc/tim-van-ban-bang-tf-idf/).
