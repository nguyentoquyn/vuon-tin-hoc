---
title: "Phân loại điểm mới bằng K láng giềng gần nhất"
summary: "So khoảng cách tới ví dụ đã gắn nhãn rồi chọn nhãn phổ biến trong K điểm gần nhất."
grades: [12]
topic: "Khoa học dữ liệu và học máy"
keywords: ["lớp 12", "KNN", "láng giềng gần nhất", "phân loại", "khoảng cách"]
---

## Sau bài này

- Giải thích KNN bằng cách so sánh một điểm với ví dụ đã có nhãn.
- Tính khoảng cách giữa hai điểm trên mặt phẳng.
- Dùng đa số nhãn trong `K` điểm gần nhất để phân loại.

## Hỏi những láng giềng gần nhất

K-nearest neighbors (**KNN**) là phương pháp phân loại có giám sát. Ta lưu các ví dụ huấn luyện đã biết nhãn; với điểm mới, tính khoảng cách tới từng ví dụ, chọn `K` ví dụ gần nhất rồi lấy nhãn xuất hiện nhiều nhất.

Ví dụ, hai đặc trưng là độ dài cánh và màu sắc đã mã hóa thành số. Một điểm mới gần ba con bướm hơn là bọ cánh cứng thì có thể được phân vào lớp “bướm”. Khoảng cách Euclid trên hai đặc trưng là:

```text
khoảng cách = căn bậc hai của ((x1 - x2)² + (y1 - y2)²)
```

```python
from collections import Counter

def du_doan_knn(du_lieu, diem_moi, k):
    if not 1 <= k <= len(du_lieu):
        raise ValueError("k phải nằm từ 1 tới số ví dụ")
    gan_nhat = sorted(
        du_lieu,
        key=lambda mau: sum(
            (a - b) ** 2 for a, b in zip(mau[0], diem_moi)
        ),
    )[:k]
    so_nhan = Counter(nhan for _, nhan in gan_nhat)
    return sorted(so_nhan, key=lambda nhan: (-so_nhan[nhan], nhan))[0]


huan_luyen = [
    ((1.0, 1.0), "A"), ((1.5, 1.0), "A"),
    ((4.0, 4.0), "B"), ((4.5, 4.0), "B"),
]
assert du_doan_knn(huan_luyen, (1.2, 1.1), 3) == "A"
```

Code so sánh bình phương khoảng cách; không cần tính căn vì thứ tự gần/xa không đổi. Khi hòa phiếu, ví dụ chọn nhãn theo thứ tự chữ cái để kết quả có quy tắc rõ ràng; một ứng dụng có thể chọn quy tắc khác.

## Chọn K và đặc trưng

- `K = 1` rất nhạy với một ví dụ lạ.
- K lớn hơn thường làm quyết định ổn định hơn, nhưng quá lớn có thể bỏ qua nhóm gần.
- Các đặc trưng có thang đo rất khác nhau có thể làm một đặc trưng lấn át khoảng cách; cần chuẩn hóa dữ liệu.
- Đánh giá bằng dữ liệu chưa dùng để chọn hoặc hiệu chỉnh mô hình.

## Tự kiểm tra

1. KNN cần ví dụ nào để dự đoán?
2. Nếu `K = 1`, nhãn của điểm gần nhất ảnh hưởng ra sao?
3. Vì sao cần chú ý thang đo đặc trưng?

### Đáp án gợi ý

1. Các ví dụ huấn luyện có đặc trưng và nhãn.
2. Điểm đó quyết định nhãn dự đoán.
3. Đặc trưng có số lớn hơn có thể chi phối khoảng cách nếu không chuẩn hóa.
