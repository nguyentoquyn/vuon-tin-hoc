---
title: "Đánh giá bộ phân loại khi lớp dương rất hiếm"
summary: "Dùng precision, recall và đường PR để đọc kết quả khi dữ liệu mất cân bằng."
grades: [12]
topic: "Đánh giá mô hình học máy"
keywords: ["lớp 12", "class imbalance", "precision", "recall", "PR curve"]
---

## Sau bài này

- Giải thích vì sao accuracy có thể gây hiểu lầm khi lớp hiếm.
- Tính precision và recall từ số dự đoán đúng/sai.
- Chọn đường PR khi cần chú ý chất lượng phát hiện lớp dương.

## Đếm đúng loại lỗi

Giả sử chỉ 10 trong 1000 giao dịch là bất thường. Mô hình đoán tất cả “bình thường” đạt accuracy 99%, nhưng không phát hiện trường hợp bất thường nào. Vì thế cần xem các loại lỗi:

| | Thực tế dương | Thực tế âm |
| --- | ---: | ---: |
| Dự đoán dương | TP | FP |
| Dự đoán âm | FN | TN |

`precision = TP / (TP + FP)` cho biết trong những cảnh báo, bao nhiêu cảnh báo đúng. `recall = TP / (TP + FN)` cho biết phát hiện được bao nhiêu trường hợp dương. Đường Precision–Recall cho thấy đánh đổi khi đổi ngưỡng; nó thường dễ đọc hơn khi lớp dương hiếm. Chọn ngưỡng theo chi phí bỏ sót và cảnh báo nhầm, không chỉ theo một điểm số. Chỉ đánh giá trên dữ liệu được phép và có nhãn đủ tin cậy.

## Tự luyện

Mô hình phát hiện 8 trong 10 trường hợp dương, nhưng tạo 12 cảnh báo nhầm. Tính recall và precision.

### Đáp án gợi ý

`TP=8`, `FN=2`, `FP=12`; recall `8/10 = 0.8`, precision `8/(8+12) = 0.4`.
