---
title: "Đánh giá mô hình bằng kiểm định chéo K-fold"
summary: "Lặp lại việc chia tập huấn luyện/kiểm định để đo độ ổn định của mô hình."
grades: [12]
topic: "Đánh giá mô hình học máy"
keywords: ["lớp 12", "K-fold", "kiểm định chéo", "học máy"]
---

## Sau bài này

- Mô tả cách chia dữ liệu thành `K` phần.
- Tính điểm trung bình qua các lượt kiểm định.
- Giữ riêng tập kiểm tra cuối để đánh giá sau khi chọn mô hình.

## Mỗi phần một lượt kiểm định

Với `K-fold`, chia dữ liệu huấn luyện thành `K` phần gần bằng nhau. Mỗi lượt dùng một phần làm kiểm định và `K−1` phần còn lại để huấn luyện. Mỗi phần lần lượt được kiểm định một lần.

Ví dụ năm lượt có điểm `0.82, 0.78, 0.84, 0.80, 0.76`; trung bình là `0.80`. Hãy xem cả độ dao động, không chỉ báo một điểm duy nhất. Việc chọn mô hình dựa trên kiểm định; tập kiểm tra cuối chỉ dùng sau khi đã chốt cách làm.

```python
from sklearn.model_selection import StratifiedKFold, cross_val_score
from sklearn.tree import DecisionTreeClassifier

chia = StratifiedKFold(n_splits=5, shuffle=True, random_state=7)
mo_hinh = DecisionTreeClassifier(max_depth=3, random_state=7)
diem = cross_val_score(mo_hinh, X_huan_luyen, y_huan_luyen,
                       cv=chia, scoring="accuracy")
print(diem.mean(), diem.std())
```

`X_huan_luyen` và `y_huan_luyen` là dữ liệu huấn luyện đã tách trước khỏi tập kiểm tra cuối. `StratifiedKFold` dành cho phân loại và cố gắng giữ tỷ lệ lớp trong mỗi fold; mỗi lớp cần đủ ví dụ cho số fold đã chọn. Nếu làm hồi quy có thể dùng `KFold`. Khi dữ liệu có thứ tự thời gian, chia ngẫu nhiên có thể làm rò rỉ tương lai; cần phương pháp tách phù hợp thời gian.

## Tự luyện

Vì sao không nên dùng tập kiểm tra cuối cho mỗi vòng thử tham số?

### Đáp án gợi ý

Vì lựa chọn sẽ dần thích nghi với tập đó; điểm kiểm tra không còn là đánh giá độc lập. Dùng các fold để chọn, chỉ mở tập kiểm tra cuối sau khi chốt quy trình.
