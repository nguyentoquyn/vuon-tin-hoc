---
title: "Tra nhanh – Rò rỉ dữ liệu ML"
summary: "Giữ thông tin kiểm tra và tương lai bên ngoài quy trình huấn luyện."
grades: [12]
topic: "Đánh giá và kiểm định dữ liệu học máy"
keywords: ["lớp 12", "data leakage", "train test"]
lesson: "roi-ri-du-lieu-trong-hoc-may"
---

## Phòng tránh

- Chia train/test trước khi `fit` scaler, bộ chọn đặc trưng hoặc phép biến đổi.
- Dùng pipeline để mỗi fold học phép biến đổi riêng.
- Không dùng cột chứa đáp án hay chỉ xuất hiện sau thời điểm dự đoán.
- Với dự báo thời gian, chia theo thứ tự thời gian.
- Chỉ dùng tập kiểm tra cuối sau khi đã chốt quy trình.

Ôn [bài Nhận biết rò rỉ dữ liệu khi huấn luyện mô hình](/bai-hoc/roi-ri-du-lieu-trong-hoc-may/).
