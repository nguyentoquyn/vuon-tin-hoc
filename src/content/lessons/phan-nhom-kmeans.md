---
title: "Phân nhóm dữ liệu bằng k-means"
summary: "Gom các điểm gần nhau bằng cách lặp bước gán nhóm và cập nhật tâm cụm."
grades: [12]
topic: "Chuyên đề lựa chọn Khoa học máy tính: khoa học dữ liệu và học máy"
keywords: ["lớp 12", "k-means", "phân cụm", "học không giám sát", "dữ liệu"]
---

## Sau bài này

- Phân biệt phân cụm với phân loại có nhãn.
- Mô tả hai bước gán điểm và cập nhật tâm cụm.
- Nêu được ảnh hưởng của số cụm và vị trí khởi tạo.

## Gom điểm gần nhau

K-means là một cách **phân cụm**: dữ liệu chưa có nhãn; ta muốn gom những điểm gần nhau thành `k` nhóm. Với dữ liệu một chiều, khoảng cách giữa `x` và tâm `c` là `abs(x - c)`.

Thuật toán lặp hai bước:

1. Gán mỗi điểm vào tâm gần nhất.
2. Thay mỗi tâm bằng trung bình các điểm đang thuộc cụm đó.

```python
def phan_nhom_1d(cac_diem, cac_tam, so_buoc=20):
    if not cac_diem or not cac_tam or so_buoc < 1:
        raise ValueError("cần điểm, tâm và ít nhất một bước")
    cac_tam = list(cac_tam)

    def gan_nhom():
        nhom = [[] for _ in cac_tam]
        for x in cac_diem:
            i = min(range(len(cac_tam)), key=lambda j: abs(x - cac_tam[j]))
            nhom[i].append(x)
        return nhom

    for _ in range(so_buoc):
        nhom = gan_nhom()
        tam_moi = [
            sum(g) / len(g) if g else cac_tam[i]
            for i, g in enumerate(nhom)
        ]
        da_on_dinh = all(abs(a - b) < 1e-9 for a, b in zip(tam_moi, cac_tam))
        cac_tam = tam_moi
        if da_on_dinh:
            break

    return gan_nhom(), cac_tam


nhom, tam = phan_nhom_1d([1, 2, 8, 9], [0, 10])
assert nhom == [[1, 2], [8, 9]]
assert tam == [1.5, 8.5]
```

Nếu một cụm rỗng, ví dụ trên giữ nguyên tâm cũ. Kết quả có thể phụ thuộc cách chọn tâm ban đầu; k-means không bảo đảm tìm nghiệm tốt nhất toàn cục. Trước khi dùng cho dữ liệu nhiều đặc trưng, thường cần xem xét thang đo vì đặc trưng có giá trị lớn có thể chi phối khoảng cách.

## Tự kiểm tra

1. K-means có cần nhãn đúng cho từng điểm khi bắt đầu không?
2. Sau khi gán điểm, tâm mới được tính thế nào?
3. Vì sao kết quả khác nhau khi đổi tâm khởi tạo?

### Đáp án gợi ý

1. Không; đây là phương pháp học không giám sát.
2. Là trung bình các điểm trong cụm.
3. Các điểm đầu được gán theo tâm gần nhất nên cách chia ban đầu có thể khác.
