---
title: "So sánh sai số mô hình giữa các nhóm"
summary: "Phân tích chỉ số theo nhóm để tìm chênh lệch bị che khuất bởi điểm trung bình."
grades: [12]
topic: "Đánh giá công bằng của mô hình"
keywords: ["lớp 12", "fairness", "TPR", "FPR", "nhóm dữ liệu"]
---

## Sau bài này

- Tính tỷ lệ phát hiện và báo nhầm trong từng nhóm.
- Nhận ra điểm trung bình chung có thể che chênh lệch.
- Thảo luận giới hạn dữ liệu và sự đánh đổi giữa tiêu chí.

## Nhìn sâu hơn điểm tổng

Giả sử mô hình phân loại hồ sơ ở hai nhóm. Accuracy chung có thể giống nhau dù nhóm A bỏ sót nhiều trường hợp dương hơn nhóm B. Với từng nhóm, tính:

- `TPR = TP / (TP + FN)`: tỷ lệ phát hiện được trường hợp dương.
- `FPR = FP / (FP + TN)`: tỷ lệ báo dương nhầm trong nhóm âm.

| Nhóm | TPR | FPR |
| --- | ---: | ---: |
| A | 0,80 | 0,10 |
| B | 0,55 | 0,09 |

Nếu mẫu số của TPR hoặc FPR bằng 0, chỉ số tương ứng không xác định và không nên ghi thành 0. Chênh lệch TPR gợi ý cần điều tra thêm, nhưng không tự nó chứng minh nguyên nhân hay quyết định cách xử lý. Nhãn có thể không đồng đều, mẫu nhỏ và các tiêu chí công bằng có thể xung đột. Chỉ dùng thuộc tính nhóm có cơ sở, quyền truy cập phù hợp và dữ liệu được phép; báo cáo ở mức tổng hợp.

## Tự luyện

Hai nhóm có FPR gần nhau nhưng TPR khác rõ. Em nên kết luận ngay mô hình công bằng không?

### Đáp án gợi ý

Không. Cần xem mục tiêu, kích thước mẫu, chất lượng nhãn, khoảng bất định và các tiêu chí liên quan trước khi kết luận.
