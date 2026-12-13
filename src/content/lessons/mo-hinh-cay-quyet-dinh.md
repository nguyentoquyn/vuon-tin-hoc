---
title: "Cây quyết định và khả năng giải thích mô hình"
summary: "Theo dõi các câu hỏi phân nhánh để hiểu mô hình đưa ra dự đoán như thế nào."
grades: [12]
topic: "Mô hình phân loại và khả năng giải thích"
keywords: ["lớp 12", "cây quyết định", "phân loại", "học máy"]
---

## Sau bài này

- Đọc một đường đi từ nút gốc tới lá dự đoán.
- Nhận ra cây sâu có thể học thuộc dữ liệu.
- Đánh giá mô hình trên dữ liệu chưa dùng huấn luyện.

## Dự đoán qua các câu hỏi

Cây quyết định đặt câu hỏi ở mỗi nút, chẳng hạn “nhiệt độ dưới 20°C?”. Câu trả lời dẫn tới nhánh khác cho tới khi tới lá. Một cây nông dễ trình bày hơn; cây quá sâu có thể ghi nhớ chi tiết của tập huấn luyện và dự đoán kém với dữ liệu mới.

```python
from sklearn.tree import DecisionTreeClassifier, export_text

# X_train, y_train chỉ là dữ liệu huấn luyện; giữ dữ liệu kiểm tra riêng.
cay = DecisionTreeClassifier(max_depth=3, random_state=4)
cay.fit(X_train, y_train)
print(export_text(cay, feature_names=["nhiet_do", "do_am"]))
```

Văn bản cây cho thấy điều kiện và lớp ở lá, giúp kiểm tra đường dự đoán. Nó không chứng minh mô hình công bằng hay đúng trong mọi trường hợp. Hãy xem chất lượng dữ liệu, sai số theo nhóm phù hợp và mục đích sử dụng.

## Tự luyện

Một cây có độ chính xác rất cao trên dữ liệu huấn luyện nhưng thấp trên dữ liệu mới. Nêu một nguyên nhân có thể xảy ra.

### Đáp án gợi ý

Cây có thể quá sâu và quá khớp dữ liệu huấn luyện. Thử giới hạn độ sâu hoặc đánh giá bằng kiểm định chéo, rồi kiểm tra lại trên tập chưa dùng.
