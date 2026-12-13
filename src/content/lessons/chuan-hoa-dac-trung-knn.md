---
title: "Chuẩn hóa đặc trưng cho mô hình dựa trên khoảng cách"
summary: "Đưa các thang đo về mức so sánh được khi mô hình dùng khoảng cách giữa điểm."
grades: [12]
topic: "Chuẩn bị dữ liệu cho học máy"
keywords: ["lớp 12", "feature scaling", "KNN", "StandardScaler"]
---

## Sau bài này

- Nêu lý do đơn vị đo lớn có thể chi phối khoảng cách Euclid.
- Dùng scaler trong pipeline cho KNN.
- Tránh fit scaler trên tập kiểm tra.

## Để đơn vị không quyết định kết quả

KNN so sánh các điểm theo khoảng cách. Nếu đặc trưng “thu nhập” có giá trị hàng triệu còn đặc trưng “số lần” chỉ từ 0 đến 5, đặc trưng lớn có thể chi phối khoảng cách dù không quan trọng hơn. `StandardScaler` trừ trung bình và chia độ lệch chuẩn theo dữ liệu huấn luyện.

```python
from sklearn.neighbors import KNeighborsClassifier
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

knn = make_pipeline(
    StandardScaler(),
    KNeighborsClassifier(n_neighbors=3),
)
knn.fit(X_train, y_train)
diem = knn.score(X_test, y_test)
```

Pipeline gọi `fit` scaler trên tập huấn luyện và áp dụng cùng phép biến đổi cho kiểm tra. Khi dùng kiểm định chéo, pipeline giúp mỗi fold học thống kê riêng. Chuẩn hóa không tự làm mô hình tốt hơn; cần so sánh trên dữ liệu kiểm định phù hợp. Một số mô hình cây ít nhạy hơn với đơn vị đo.

## Tự luyện

Vì sao không nên tính trung bình/độ lệch chuẩn từ cả train và test trước khi đánh giá?

### Đáp án gợi ý

Vì thông tin của tập test sẽ lọt vào bước tiền xử lý; điểm đánh giá có thể lạc quan hơn. Hãy fit scaler trên train rồi chỉ transform test.
