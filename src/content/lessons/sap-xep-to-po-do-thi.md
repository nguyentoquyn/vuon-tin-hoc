---
title: "Sắp xếp công việc theo thứ tự phụ thuộc"
summary: "Dùng sắp xếp topo để đưa ra thứ tự hợp lệ cho các nhiệm vụ phụ thuộc nhau."
grades: [12]
topic: "Chuyên đề lựa chọn Khoa học máy tính: đồ thị và thuật toán duyệt"
keywords: ["lớp 12", "đồ thị có hướng", "sắp xếp topo", "Kahn", "phụ thuộc"]
---

## Sau bài này

- Biểu diễn quan hệ “phải làm trước” bằng cạnh có hướng.
- Tìm thứ tự hợp lệ bằng thuật toán Kahn.
- Nhận ra chu trình khi không thể lấy đủ mọi đỉnh.

## Công việc và quan hệ trước–sau

Nếu phải cài thư viện trước khi chạy chương trình, ta biểu diễn cạnh `cai_thu_vien → chay_chuong_trinh`. Một **sắp xếp topo** là thứ tự trong đó mỗi đỉnh luôn đứng trước các đỉnh mà nó mở đường tới. Chỉ đồ thị có hướng không chu trình (DAG) mới có sắp xếp topo.

Thuật toán Kahn đếm **bậc vào** của mỗi đỉnh, tức số cạnh đi vào. Ta đưa các đỉnh bậc vào 0 vào hàng đợi; lấy một đỉnh ra, ghi vào kết quả, rồi giảm bậc vào của các đỉnh kề.

```python
from collections import deque

def sap_xep_topo(do_thi):
    bac_vao = {u: 0 for u in do_thi}
    for cac_dinh_ke in do_thi.values():
        for v in cac_dinh_ke:
            bac_vao[v] += 1

    hang_doi = deque(u for u in do_thi if bac_vao[u] == 0)
    thu_tu = []
    while hang_doi:
        u = hang_doi.popleft()
        thu_tu.append(u)
        for v in do_thi[u]:
            bac_vao[v] -= 1
            if bac_vao[v] == 0:
                hang_doi.append(v)

    if len(thu_tu) != len(do_thi):
        return None  # Có chu trình
    return thu_tu


do_thi = {"A": ["C"], "B": ["C"], "C": []}
assert sap_xep_topo(do_thi) in (["A", "B", "C"], ["B", "A", "C"])
assert sap_xep_topo({"A": ["B"], "B": ["A"]}) is None
```

Với danh sách kề, mỗi đỉnh và mỗi cạnh được xử lý số lần hằng định: thời gian `O(V + E)`. Có thể tồn tại nhiều thứ tự hợp lệ.

## Tự kiểm tra

Các việc `đọc → phân tích → viết → kiểm tra` có cạnh lần lượt giữa từng cặp liên tiếp.

1. Việc nào có bậc vào 0 lúc đầu?
2. Nếu thêm cạnh `kiểm tra → đọc`, điều gì xảy ra?
3. Vì sao kết quả có thể thay đổi dù vẫn hợp lệ?

### Đáp án gợi ý

1. `đọc`.
2. Tạo chu trình nên không thể hoàn thành mọi việc theo thứ tự phụ thuộc.
3. Khi có nhiều đỉnh bậc vào 0, ta có thể chọn chúng theo các thứ tự khác nhau.
