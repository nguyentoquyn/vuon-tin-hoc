---
title: "Mã hóa đặc trưng phân loại bằng One-Hot Encoding"
summary: "Biến nhãn rời rạc thành các cột nhị phân để mô hình dùng mà không tạo thứ tự giả."
grades: [12]
topic: "Chuẩn bị dữ liệu cho học máy"
keywords: ["lớp 12", "one-hot encoding", "đặc trưng", "scikit-learn"]
---

## Sau bài này

- Giải thích vì sao tên nhóm không thể luôn chuyển trực tiếp thành số thứ tự.
- Chuyển một đặc trưng phân loại thành các cột 0/1.
- Đặt bộ mã hóa trong pipeline để fit trên tập huấn luyện.

## Không áp đặt thứ tự không có thật

Giả sử màu xe gồm đỏ, xanh và vàng. Gán đỏ=1, xanh=2, vàng=3 có thể khiến mô hình tưởng vàng “lớn hơn” đỏ. One-hot encoding tạo ba cột riêng, mỗi hàng bật cột tương ứng:

| Màu | đỏ | xanh | vàng |
| --- | ---: | ---: | ---: |
| đỏ | 1 | 0 | 0 |
| xanh | 0 | 1 | 0 |
| vàng | 0 | 0 | 1 |

```python
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import OneHotEncoder
from sklearn.tree import DecisionTreeClassifier

ma_hoa = ColumnTransformer(
    [("mau", OneHotEncoder(handle_unknown="ignore"), ["mau_xe"])],
    remainder="passthrough",
)
quy_trinh = make_pipeline(ma_hoa, DecisionTreeClassifier(random_state=2))
quy_trinh.fit(X_train, y_train)
```

Pipeline học danh sách nhãn từ tập huấn luyện; `handle_unknown="ignore"` giúp xử lý nhãn mới theo quy tắc của encoder. Tạo quá nhiều cột khi có vô số giá trị riêng lẻ có thể tốn bộ nhớ, nên chọn cách mã hóa theo đặc điểm dữ liệu.

## Tự luyện

Vì sao mã hóa `nhỏ=1, vừa=2, lớn=3` có thể hợp lý hơn one-hot trong một số trường hợp?

### Đáp án gợi ý

Khi các mức thật sự có thứ tự (nhỏ < vừa < lớn), thứ tự đó có ý nghĩa. Cần chọn cách mã hóa phù hợp với ý nghĩa biến và mô hình.
