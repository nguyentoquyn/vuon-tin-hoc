---
title: "Đánh giá kết quả phân cụm bằng hệ số Silhouette"
summary: "So sánh độ gần điểm với cụm của mình và cụm lân cận gần nhất."
grades: [12]
topic: "Đánh giá kết quả phân cụm"
keywords: ["lớp 12", "K-means", "silhouette", "phân cụm"]
---

## Sau bài này

- Mô tả khoảng cách trung bình trong cùng cụm và cụm gần nhất khác.
- Đọc hệ số Silhouette từ gần `-1` tới `1`.
- Nêu giới hạn của chỉ số khi không có nhãn đúng.

## Hai khoảng cách để xem cụm có tách không

Với một điểm, `a` là khoảng cách trung bình tới các điểm trong cụm của nó; `b` là khoảng cách trung bình nhỏ nhất tới một cụm khác. Hệ số là `s = (b - a) / max(a, b)`. Giá trị gần 1 gợi ý điểm gần cụm mình và xa cụm khác; quanh 0 có thể nằm gần ranh giới; âm có thể gần cụm khác hơn.

```python
from sklearn.metrics import silhouette_score

# X_scaled: đặc trưng đã chuẩn bị; nhan_cum: nhãn cụm K-means
so_cum = len(set(nhan_cum))
if 2 <= so_cum < len(nhan_cum):
    s = silhouette_score(X_scaled, nhan_cum)
```

Chỉ số cần từ hai cụm trở lên và ít cụm hơn số điểm; dữ liệu cũng cần phù hợp với khoảng cách đã chọn. Điểm cao không chứng minh các cụm có ý nghĩa thực tế; hãy xem trực quan hóa, mục đích và chất lượng dữ liệu. So sánh số cụm trên cùng quy trình tiền xử lý.

## Tự luyện

Nếu Silhouette trung bình gần 0, em có thể kết luận chắc chắn số cụm sai không?

### Đáp án gợi ý

Không. Các điểm có thể nằm gần ranh giới, nhưng cần xem dữ liệu, khoảng cách, mục tiêu và các chỉ số khác trước khi kết luận.
