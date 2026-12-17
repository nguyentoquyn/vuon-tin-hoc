---
title: "Tra nhanh – K-fold"
summary: "Đổi phần kiểm định qua K lượt và giữ tập kiểm tra cuối riêng."
grades: [12]
topic: "Đánh giá mô hình học máy"
keywords: ["lớp 12", "cross validation", "K-fold"]
lesson: "kiem-dinh-cheo-k-fold"
---

## Các bước

1. Chia tập huấn luyện thành `K` phần.
2. Với phân loại, `StratifiedKFold` giữ tỷ lệ lớp gần nhau; mỗi lớp cần đủ ví dụ cho số fold. Với hồi quy, có thể dùng `KFold`.
3. Mỗi lượt kiểm định một phần, huấn luyện trên phần còn lại.
4. Báo trung bình và độ dao động của điểm qua các lượt.
5. Chọn mô hình dựa trên kiểm định chéo.
6. Giữ tập kiểm tra cuối riêng tới khi quy trình đã chốt.

Dữ liệu thời gian cần cách chia giữ nguyên thứ tự.

Ôn [bài Đánh giá mô hình bằng kiểm định chéo K-fold](/bai-hoc/kiem-dinh-cheo-k-fold/).
