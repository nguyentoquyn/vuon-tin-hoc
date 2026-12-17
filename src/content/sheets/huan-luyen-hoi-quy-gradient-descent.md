---
title: "Tra nhanh – Gradient descent cho hồi quy"
summary: "Tính gradient của MSE rồi trừ tốc độ học nhân gradient khỏi từng hệ số."
grades: [12]
topic: "Chuyên đề lựa chọn Khoa học máy tính: khoa học dữ liệu và học máy"
keywords: ["lớp 12", "gradient descent", "MSE", "hồi quy"]
lesson: "huan-luyen-hoi-quy-gradient-descent"
---

## Một bước cập nhật

Với dự đoán `a*x + b` và sai số `e = a*x + b - y`:

```text
grad_a = 2/n × Σ(e × x)
grad_b = 2/n × Σ(e)
a = a - tốc_độ_học × grad_a
b = b - tốc_độ_học × grad_b
```

- Trừ gradient để đi theo hướng giảm MSE.
- Tốc độ học quá lớn có thể làm sai số tăng hoặc dao động.
- Đo khả năng khái quát bằng dữ liệu không dùng cập nhật hệ số.
- Theo dõi MSE sau từng bước để quan sát quá trình.

Ôn [bài Huấn luyện hồi quy bằng gradient descent](/bai-hoc/huan-luyen-hoi-quy-gradient-descent/).
