---
title: "Tra nhanh – Đánh giá kết quả phân cụm bằng hệ số Silhouette"
summary: "So sánh độ gần trong cụm với cụm khác gần nhất."
grades: [12]
topic: "Đánh giá kết quả phân cụm"
keywords: ["lớp 12", "silhouette", "K-means"]
lesson: "danh-gia-chat-luong-phan-cum-silhouette"
---

## Hệ số

- `a`: khoảng cách trung bình tới các điểm cùng cụm.
- `b`: khoảng cách trung bình nhỏ nhất tới cụm khác.
- `s = (b-a)/max(a,b)`, nằm trong `[-1,1]`.
- Gần 1: tách tốt hơn; gần 0: gần ranh giới; âm: xem lại gán cụm.
- Cần ít nhất hai cụm và số cụm nhỏ hơn số điểm.
- Không có nhãn chuẩn: điểm cao không chứng minh ý nghĩa thực tế.

Ôn [bài Đánh giá cụm bằng hệ số Silhouette](/bai-hoc/danh-gia-chat-luong-phan-cum-silhouette/).
