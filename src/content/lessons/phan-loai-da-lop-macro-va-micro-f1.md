---
title: "Đọc macro F1 và micro F1 trong phân loại đa lớp"
summary: "Tính F1 cho từng lớp, đối chiếu hai cách gộp và giải thích chênh lệch khi số mẫu không đều."
grades: [12]
topic: "Đánh giá mô hình học máy"
keywords: ["lớp 12","phân loại đa lớp","macro F1","micro F1","ma trận nhầm lẫn","F1"]
---

## Mục tiêu

- Đếm TP, FP và FN của một lớp từ ma trận nhầm lẫn.
- Tính macro F1 và micro F1 từ cùng dữ liệu.
- Giải thích vì sao hai số có thể chênh lệch khi một lớp hiếm.

## Hai cách gộp F1

Với một lớp, TP là số mẫu của lớp được nhận đúng. FP đến từ lớp khác nhưng bị dự đoán vào lớp đó. FN thuộc lớp đó nhưng bị gán sang lớp khác. Dùng `F1 = 2TP / (2TP + FP + FN)` khi mẫu số dương.

Macro F1 lấy trung bình F1 của các lớp. Micro F1 cộng tất cả TP, FP, FN trước khi tính. Khi mỗi mẫu có đúng một nhãn thật và một nhãn dự đoán, xét toàn bộ lớp thì micro F1 bằng tỷ lệ mẫu được dự đoán đúng. [Tài liệu scikit-learn về các cách tính F1](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.f1_score.html)

## Ví dụ dữ liệu ba loại

| Lớp thật | Dự đoán A | Dự đoán B | Dự đoán C |
| --- | ---: | ---: | ---: |
| A | 80 | 0 | 0 |
| B | 10 | 5 | 0 |
| C | 5 | 0 | 0 |

F1 của A là `160 / 175 ≈ 0,914`. B có F1 bằng 0,5 và C có F1 bằng 0. Macro F1 xấp xỉ 0,471. Tổng đúng là 85 trên 100, nên micro F1 bằng 0,85. Lớp C chiếm ít mẫu nhưng đóng góp một phần ba vào phép trung bình macro.

## Thực hành

1. Liệt kê TP, FP và FN cho lớp B, rồi tính F1.
2. Tính tổng TP, FP và FN của cả ba lớp để kiểm tra micro F1.
3. Nếu chuyển đúng cả 5 mẫu C từ cột A sang cột C, F1 của C thành bao nhiêu?

### Đáp án gợi ý

1. TP = 5, FP = 0, FN = 10. F1 là `10 / 20 = 0,5`.
2. TP = 85, FP = 15, FN = 15. Micro F1 là `170 / 200 = 0,85`.
3. TP = 5, FP = 0, FN = 0 nên F1 bằng 1.

Xem [cheatsheet của bài](/cheatsheet/phan-loai-da-lop-macro-va-micro-f1/).
