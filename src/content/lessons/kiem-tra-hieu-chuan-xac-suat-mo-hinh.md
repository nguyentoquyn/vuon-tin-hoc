---
title: "Hiệu chuẩn xác suất dự đoán của mô hình"
summary: "Kiểm tra xác suất mô hình đưa ra có gần với tần suất xảy ra thực tế hay không."
grades: [12]
topic: "Đánh giá mô hình học máy"
keywords: ["lớp 12", "calibration", "xác suất dự đoán", "reliability diagram"]
---

## Sau bài này

- Phân biệt thứ tự xếp hạng với độ tin cậy của xác suất.
- Đọc ý nghĩa của nhóm dự đoán quanh mức 0.7.
- Hiểu hiệu chuẩn cần dữ liệu riêng và không bảo đảm dự đoán đúng từng trường hợp.

## 0,8 có nghĩa là gì?

Nếu một mô hình gán xác suất 0,8 cho nhiều trường hợp tương tự, trong dài hạn khoảng 80% nhóm đó nên thật sự thuộc lớp dương để xác suất được xem là hiệu chuẩn tốt. Một mô hình có thể xếp trường hợp nguy cơ cao lên trước nhưng xác suất 0,8 lại xảy ra đúng chỉ 55% lần; thứ tự tốt không đồng nghĩa xác suất đáng tin.

Ta có thể gom dự đoán thành các khoảng như `[0,6; 0,7)` và so sánh xác suất trung bình với tỷ lệ dương thực tế. Biểu đồ reliability đặt hai giá trị đó cạnh nhau. Brier score đo sai số bình phương giữa xác suất và nhãn 0/1; điểm thấp hơn thường tốt hơn trên cùng dữ liệu và định nghĩa. Hiệu chuẩn thường cần tập validation riêng. Không sửa mô hình dựa trên tập test cuối cùng.

## Tự luyện

Trong nhóm 100 dự đoán quanh 0,7, có 68 trường hợp dương. Nhóm này có vẻ hiệu chuẩn gần không?

### Đáp án gợi ý

Khá gần vì 68% gần 70%, nhưng cần xem độ bất định, kích thước nhóm và các khoảng xác suất khác.
