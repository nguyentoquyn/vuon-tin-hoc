---
title: "Nhận biết rò rỉ dữ liệu khi huấn luyện mô hình"
summary: "Phát hiện khi thông tin từ tập kiểm tra hoặc tương lai lọt vào bước huấn luyện."
grades: [12]
topic: "Đánh giá và kiểm định dữ liệu học máy"
keywords: ["lớp 12", "data leakage", "rò rỉ dữ liệu", "học máy"]
---

## Sau bài này

- Nhận biết ví dụ rò rỉ từ thời điểm tương lai hoặc từ nhãn mục tiêu.
- Tách dữ liệu trước khi học tham số tiền xử lý.
- Giải thích vì sao điểm đánh giá có thể đẹp giả tạo.

## Dữ liệu kiểm tra phải còn xa lạ

Rò rỉ dữ liệu xảy ra khi mô hình hoặc quy trình huấn luyện nhận được thông tin mà lúc dự đoán thực tế không có. Ví dụ: chuẩn hóa toàn bộ dữ liệu trước khi chia train/test làm thống kê của tập kiểm tra lọt vào bước học. Với dữ liệu theo thời gian, dùng cả quan sát tương lai để dự báo quá khứ cũng gây rò rỉ.

Quy trình an toàn là chia tập trước; `fit` phép biến đổi trên tập huấn luyện, rồi chỉ `transform` tập kiểm tra:

```python
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=3, stratify=y
)
quy_trinh = make_pipeline(StandardScaler(), LogisticRegression())
quy_trinh.fit(X_train, y_train)
diem_test = quy_trinh.score(X_test, y_test)
```

Pipeline bảo đảm scaler được học từ từng phần huấn luyện khi dùng kiểm định chéo. Cũng cần xem lại cột đầu vào: một cột có thể vô tình chứa đáp án hoặc chỉ xuất hiện sau sự kiện cần dự đoán.

## Tự luyện

Muốn dự báo kết quả ngày mai, nhóm xáo trộn ngẫu nhiên dữ liệu nhiều năm rồi chia train/test. Nêu rủi ro.

### Đáp án gợi ý

Thông tin tương lai có thể xuất hiện trong tập huấn luyện còn dữ liệu quá khứ nằm ở tập kiểm tra. Nên chia theo thời gian để mô phỏng đúng tình huống dự báo.
