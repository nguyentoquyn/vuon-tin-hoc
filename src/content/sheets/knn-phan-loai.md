---
title: "Tra nhanh – KNN"
summary: "Tìm K ví dụ gần nhất rồi chọn nhãn đa số cho điểm mới."
grades: [12]
topic: "Khoa học dữ liệu và học máy"
keywords: ["lớp 12", "KNN", "phân loại", "khoảng cách", "láng giềng"]
lesson: "knn-phan-loai"
---

## Các bước

1. Lưu ví dụ huấn luyện có nhãn.
2. Tính khoảng cách từ điểm mới tới từng ví dụ.
3. Chọn `K` điểm gần nhất.
4. Lấy nhãn phổ biến nhất; quy định cách xử lý khi hòa.

- `K` nhỏ nhạy với điểm lạ; `K` quá lớn có thể bỏ qua nhóm gần.
- Chuẩn hóa đặc trưng nếu đơn vị/thang đo khác xa nhau.
- Dùng dữ liệu kiểm tra riêng để đánh giá.

Ôn [bài Phân loại bằng KNN](/bai-hoc/knn-phan-loai/).
