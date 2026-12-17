---
title: "Điền giá trị thiếu trong quy trình xử lý dữ liệu"
summary: "Điền dữ liệu thiếu theo quy tắc học từ tập huấn luyện để tránh rò rỉ khi đánh giá mô hình."
grades: [12]
topic: "Chuẩn bị dữ liệu cho học máy"
keywords: ["lớp 12", "missing values", "imputer", "pipeline", "scikit-learn"]
---

## Sau bài này

- Phân biệt giá trị thiếu với số 0 có ý nghĩa.
- Chọn cách điền phù hợp kiểu dữ liệu.
- Đặt imputer trong pipeline để chỉ học quy tắc từ dữ liệu huấn luyện.

## Không biến ô trống thành một con số tùy tiện

Ô trống có thể có nhiều nguyên nhân: chưa đo, người dùng bỏ qua hoặc dữ liệu không áp dụng. Thay mọi ô trống bằng `0` có thể tạo ý nghĩa sai. Với đặc trưng số, trung vị thường ít bị ảnh hưởng bởi giá trị ngoại lệ hơn trung bình; với nhãn văn bản, có thể dùng giá trị phổ biến hoặc nhãn “không rõ” nếu phù hợp.

```python
from sklearn.impute import SimpleImputer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import make_pipeline

mo_hinh = make_pipeline(
    SimpleImputer(strategy="median", add_indicator=True),
    LogisticRegression(max_iter=1000),
)
mo_hinh.fit(X_train, y_train)
du_doan = mo_hinh.predict(X_test)
```

Pipeline chỉ `fit` quy tắc điền trên `X_train`, rồi áp dụng cùng quy tắc cho dữ liệu kiểm tra. Dữ liệu hỗn hợp cần xử lý riêng cột số và cột phân loại. Không điền thiếu trước khi chia tập nếu thống kê từ toàn bộ dữ liệu có thể tiết lộ thông tin của tập kiểm tra.

## Tự luyện

Vì sao không nên tính trung vị từ cả tập huấn luyện lẫn tập kiểm tra?

### Đáp án gợi ý

Vì thống kê từ tập kiểm tra sẽ lọt vào tiền xử lý, làm đánh giá không còn độc lập. Hãy fit imputer trên tập huấn luyện rồi transform tập kiểm tra.
