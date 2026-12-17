---
title: "Bellman–Ford tìm đường đi ngắn nhất"
summary: "Lặp cập nhật khoảng cách trên mọi cạnh để tìm đường ngắn nhất khi có trọng số âm."
grades: [12]
topic: "Chuyên đề lựa chọn Khoa học máy tính: đồ thị và thuật toán duyệt"
keywords: ["lớp 12", "Bellman–Ford", "đồ thị có trọng số", "cạnh âm", "đường đi ngắn nhất"]
---

## Sau bài này

- Phân biệt điều kiện dùng Bellman–Ford với Dijkstra.
- Mô tả thao tác nới lỏng cạnh.
- Nhận biết chu trình âm có thể làm khoảng cách nhỏ mãi.

## Nới lỏng cạnh

Trong đồ thị có hướng, cạnh `(u, v, w)` cho phép đi từ `u` tới `v` với chi phí `w`. Nếu đã biết đường từ nguồn tới `u`, ta thử đường mới tới `v` có chi phí `khoảng_cách[u] + w`. Khi số mới nhỏ hơn số đang lưu, cập nhật khoảng cách. Thao tác này gọi là **nới lỏng cạnh**.

Sau `k` lượt xét mọi cạnh, mọi đường đi có tối đa `k` cạnh đã được tính đến. Nếu từ nguồn không đến được chu trình âm nào, ta luôn có thể bỏ các đoạn đi vòng mà không tăng chi phí. Đường đơn còn lại qua nhiều nhất `V` đỉnh nên chỉ cần `V - 1` lượt. Nếu vẫn có thể giảm khoảng cách ở lượt kiểm tra tiếp theo, chắc chắn có chu trình âm đến được từ nguồn.

## Ví dụ và cài đặt

Các cạnh có hướng `(0, 1, 4)`, `(0, 2, 5)`, `(1, 2, -2)`, `(2, 3, 3)`, `(1, 3, 4)` cho khoảng cách từ đỉnh 0 là `[0, 4, 2, 5]`. Đường qua cạnh `1 → 2` có trọng số âm vẫn cho kết quả hợp lệ vì không có chu trình âm.

```python
from math import inf

def bellman_ford(so_dinh, canh, nguon):
    khoang_cach = [inf] * so_dinh
    khoang_cach[nguon] = 0

    for _ in range(so_dinh - 1):
        co_cap_nhat = False
        for u, v, trong_so in canh:
            if khoang_cach[u] != inf and khoang_cach[u] + trong_so < khoang_cach[v]:
                khoang_cach[v] = khoang_cach[u] + trong_so
                co_cap_nhat = True
        if not co_cap_nhat:
            break

    co_chu_trinh_am = any(
        khoang_cach[u] != inf and khoang_cach[u] + w < khoang_cach[v]
        for u, v, w in canh
    )
    return khoang_cach, co_chu_trinh_am


canh = [(0, 1, 4), (0, 2, 5), (1, 2, -2), (2, 3, 3), (1, 3, 4)]
assert bellman_ford(4, canh, 0) == ([0, 4, 2, 5], False)
assert bellman_ford(4, canh + [(2, 1, 1)], 0)[1]  # 1 → 2 → 1 tốn -1
assert bellman_ford(4, [(1, 2, -2), (2, 1, 1)], 0) == ([0, inf, inf, inf], False)
```

Khi cờ báo chu trình âm là `True`, các đỉnh trên chu trình đó và các đỉnh đến được từ nó không có khoảng cách ngắn nhất hữu hạn. Các số đang lưu cho những đỉnh ấy chỉ là kết quả tạm thời. Nếu nguồn không đến được chu trình, như ở ví dụ cuối, chu trình không ảnh hưởng đến kết quả.

## Khi nào chọn thuật toán?

Dijkstra thường nhanh hơn nhưng yêu cầu mọi cạnh không âm. Bellman–Ford xử lý được cạnh âm và phát hiện chu trình âm, đổi lại thời gian có thể tới `O(VE)` với danh sách cạnh.

## Tự kiểm tra

1. Nới lỏng cạnh `(u, v, w)` nghĩa là so sánh giá trị nào với `khoảng_cách[v]`?
2. Vì sao thuật toán lặp `V - 1` lượt?
3. Có thể dùng Dijkstra trực tiếp cho ví dụ có cạnh `-2` không?

### Đáp án gợi ý

1. `khoảng_cách[u] + w`, nếu `u` đi tới được.
2. Vì một đường đơn giản có nhiều nhất `V - 1` cạnh.
3. Không; Dijkstra yêu cầu trọng số cạnh không âm.
