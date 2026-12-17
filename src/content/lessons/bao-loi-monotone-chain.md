---
title: "Dựng bao lồi bằng thuật toán Andrew (Monotone Chain)"
summary: "Tìm đường biên nhỏ nhất bao quanh các điểm bằng hai lượt quét đã sắp xếp."
grades: [11]
topic: "Thuật toán hình học tính toán"
keywords: ["lớp 11", "bao lồi", "hình học tính toán", "tích có hướng"]
---

## Sau bài này

- Hiểu bao lồi như dải dây căng quanh tập điểm phẳng.
- Dùng dấu tích có hướng để kiểm tra lần rẽ trái/phải.
- Tìm bao lồi của tập điểm không suy biến bằng hai lượt quét.

## Bỏ các điểm nằm sâu bên trong

Bao lồi là đa giác lồi nhỏ nhất chứa mọi điểm. Sắp xếp điểm theo tọa độ, rồi xây đường biên dưới và trên. Khi ba điểm cuối tạo góc không rẽ trái, bỏ điểm giữa vì nó không nằm trên biên ngoài. Tích có hướng của hai véc-tơ cho biết hướng rẽ.

```python
def tich_co_huong(o, a, b):
    return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])


def convex_hull(points):
    points = sorted(set(points))
    if len(points) <= 1:
        return points
    duoi = []
    for p in points:
        while len(duoi) >= 2 and tich_co_huong(duoi[-2], duoi[-1], p) <= 0:
            duoi.pop()
        duoi.append(p)
    tren = []
    for p in reversed(points):
        while len(tren) >= 2 and tich_co_huong(tren[-2], tren[-1], p) <= 0:
            tren.pop()
        tren.append(p)
    return duoi[:-1] + tren[:-1]


assert set(convex_hull([(0, 0), (2, 0), (2, 2), (0, 2), (1, 1)])) == {
    (0, 0), (2, 0), (2, 2), (0, 2)
}
```

Điều kiện `<= 0` bỏ điểm nằm thẳng hàng giữa hai điểm biên, nên kết quả chỉ giữ các đỉnh cực biên. Với `n` điểm, sắp xếp tốn `O(n log n)`, còn hai lượt quét tốn `O(n)`. Cài đặt trả các điểm đỉnh không lặp điểm đầu ở cuối.

## Tự luyện

Nếu thêm điểm `(1, 1)` vào bên trong hình vuông có đỉnh `(0,0),(2,0),(2,2),(0,2)`, bao lồi đổi thế nào?

### Đáp án gợi ý

Không đổi; điểm nằm bên trong và không làm thay đổi đường biên.
