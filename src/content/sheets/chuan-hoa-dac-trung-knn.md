---
title: "Tra nhanh – Feature scaling"
summary: "Fit bộ chuẩn hóa trên train trong pipeline rồi áp dụng sang dữ liệu mới."
grades: [12]
topic: "Chuẩn bị dữ liệu cho học máy"
keywords: ["lớp 12", "scaler", "KNN"]
lesson: "chuan-hoa-dac-trung-knn"
---

## Quy tắc

- Khoảng cách có thể bị đặc trưng đơn vị lớn chi phối.
- Scaler học thống kê từ train.
- Đặt scaler trước mô hình trong `Pipeline`.
- Dùng cùng biến đổi cho validation/test.
- Cây quyết định thường ít nhạy thang đo hơn KNN.

Ôn [bài Chuẩn hóa đặc trưng cho mô hình dựa trên khoảng cách](/bai-hoc/chuan-hoa-dac-trung-knn/).
