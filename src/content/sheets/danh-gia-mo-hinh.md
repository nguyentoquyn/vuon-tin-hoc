---
title: "Tra nhanh – Đánh giá mô hình phân loại"
summary: "Tính accuracy, precision, recall từ TP, TN, FP, FN và đọc đúng ý nghĩa từng chỉ số."
grades: [12]
topic: "Chuyên đề lựa chọn Khoa học máy tính: khoa học dữ liệu và học máy"
keywords: ["lớp 12", "accuracy", "precision", "recall", "TP", "FP", "FN"]
lesson: "danh-gia-mo-hinh-phan-loai"
---

## Bốn loại kết quả

- **TP:** dự đoán dương tính, thực tế dương tính.
- **TN:** dự đoán âm tính, thực tế âm tính.
- **FP:** báo dương tính nhầm.
- **FN:** bỏ sót dương tính thật.

```text
accuracy  = (TP + TN) / tổng số
precision = TP / (TP + FP)
recall    = TP / (TP + FN)
```

Accuracy cao có thể che việc bỏ sót lớp hiếm. Giữ tập kiểm tra riêng khỏi bước điều chỉnh mô hình.

Ôn [bài Đánh giá mô hình phân loại](/bai-hoc/danh-gia-mo-hinh-phan-loai/).
