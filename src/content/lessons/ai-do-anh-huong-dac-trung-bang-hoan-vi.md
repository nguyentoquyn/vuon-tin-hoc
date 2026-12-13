---
title: "Đo mức phụ thuộc vào đặc trưng bằng hoán vị dữ liệu kiểm tra"
summary: "Xáo trộn một cột ở tập giữ lại và đo mức giảm của điểm mô hình đã huấn luyện."
grades: [12]
topic: "Giải thích mô hình trên dữ liệu giữ lại"
keywords: ["lớp 12", "permutation importance", "đặc trưng", "tập kiểm tra", "chỉ số"]
---

## Mục tiêu

- Đo điểm gốc của một mô hình trên tập giữ lại.
- Xáo trộn đúng một cột và tính thay đổi điểm.
- Diễn giải thận trọng khi nhiều đặc trưng tương quan.

## Giải thích

Phương pháp bắt đầu từ một mô hình đã huấn luyện. Tính điểm gốc trên tập giữ lại, rồi xáo trộn giá trị của một cột giữa các dòng và tính điểm lại. Việc này giữ phân bố riêng của cột nhưng làm mất liên hệ cũ giữa cột với nhãn và các trường khác. Với chỉ số lớn hơn là tốt hơn, chênh lệch lấy điểm gốc trừ điểm sau xáo.

Lặp nhiều kiểu hoán vị để thấy độ dao động. Nếu hai cột mang thông tin giống nhau, cột còn nguyên có thể bù cho cột xáo. Kết quả đo mức phụ thuộc của mô hình và dữ liệu đang xét. [Tài liệu permutation importance của scikit-learn](https://scikit-learn.org/stable/modules/permutation_importance.html).

## Ví dụ

Mô hình phân loại bưu kiện giả lập đạt độ chính xác `0,90`. Xáo riêng cột kích thước làm điểm còn `0,67`, giảm `0,23`. Khôi phục dữ liệu gốc rồi xáo riêng cột mã phiên cho `0,89`, giảm `0,01`. Trên tập này, phép đo cho thấy mô hình nhạy với việc đổi cột kích thước hơn.

## Luyện tập

1. Khi điểm gốc là `0,88` và điểm sau xáo là `0,81`, chênh lệch bằng bao nhiêu?
2. Vì sao phải khôi phục cột đầu trước khi đổi sang thử cột thứ hai?

## Đáp án gợi ý

1. `0,88 − 0,81 = 0,07`.
2. Để điểm thay đổi ở lần thử mới do hoán vị của cột đang xét. Giữ cột cũ bị xáo sẽ làm lần thử đánh giá hai thay đổi cùng lúc.

Xem [cheatsheet của bài](/cheatsheet/ai-do-anh-huong-dac-trung-bang-hoan-vi/).
