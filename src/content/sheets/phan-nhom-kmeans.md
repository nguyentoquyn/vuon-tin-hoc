---
title: "Tra nhanh – K-means"
summary: "Lặp gán điểm vào tâm gần nhất và cập nhật tâm bằng trung bình của cụm."
grades: [12]
topic: "Chuyên đề lựa chọn Khoa học máy tính: khoa học dữ liệu và học máy"
keywords: ["lớp 12", "k-means", "phân cụm", "học không giám sát"]
lesson: "phan-nhom-kmeans"
---

## Hai bước lặp

1. Gán mỗi điểm vào tâm gần nhất.
2. Cập nhật tâm bằng trung bình các điểm trong cụm.
3. Dừng khi tâm hầu như không đổi hoặc đã đủ số vòng.

- Phân cụm không cần nhãn đúng cho từng ví dụ.
- Phải chọn số cụm `k` và điểm khởi tạo.
- Tâm khởi tạo khác nhau có thể tạo kết quả khác.
- Cụm rỗng cần quy tắc xử lý; ví dụ bài học giữ tâm cũ.
- Chuẩn hóa thang đo khi đặc trưng có đơn vị/độ lớn khác nhau.

Ôn [bài Phân nhóm k-means](/bai-hoc/phan-nhom-kmeans/).
