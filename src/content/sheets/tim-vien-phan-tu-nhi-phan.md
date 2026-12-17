---
title: "Tra nhanh – Tìm biên trong dãy đã sắp xếp"
summary: "Dùng tìm kiếm nhị phân để tìm đầu/cuối một đoạn phần tử có giá trị trùng."
grades: [11]
topic: "Cài đặt thuật toán sắp xếp và tìm kiếm"
keywords: ["lớp 11", "binary search", "lower bound", "upper bound"]
lesson: "tim-vien-phan-tu-nhi-phan"
---

## Hai ranh giới

- **Cận dưới:** vị trí đầu tiên có `ds[i] >= x`.
- **Cận trên:** vị trí đầu tiên có `ds[i] > x`.
- Các lần xuất hiện của `x` nằm trong lát cắt `ds[can_duoi:can_tren]`.
- Nếu hai cận bằng nhau, `x` không có trong dãy.

```text
trai = 0, phai = len(ds)   # đoạn [trai, phai)
trong khi trai < phai:
    giua = (trai + phai) // 2
    cập nhật một biên theo phép so sánh
trả về trai
```

**Điều kiện:** dãy phải được sắp xếp theo cùng thứ tự so sánh. Thời gian `O(log n)`.

Ôn [bài Tìm vị trí đầu và cuối](/bai-hoc/tim-vien-phan-tu-nhi-phan/).
