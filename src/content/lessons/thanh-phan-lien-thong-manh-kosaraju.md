---
title: "Tìm thành phần liên thông mạnh bằng Kosaraju"
summary: "Dùng hai lượt duyệt DFS, trên đồ thị gốc và đồ thị đảo cạnh, để gom các đỉnh đi tới nhau hai chiều."
grades: [12]
topic: "Đồ thị và thuật toán duyệt"
keywords: ["lớp 12", "đồ thị có hướng", "liên thông mạnh", "Kosaraju", "DFS"]
---

## Sau bài này

- Phân biệt liên thông yếu với liên thông mạnh trong đồ thị có hướng.
- Mô tả hai lượt DFS của thuật toán Kosaraju.
- Gom các đỉnh thành nhóm sao cho mỗi cặp trong nhóm đi tới nhau hai chiều.

## Đi tới được theo cả hai hướng

Trong đồ thị có hướng, hai đỉnh thuộc cùng một **thành phần liên thông mạnh** nếu mỗi đỉnh đều có đường đi tới đỉnh kia. Một chu trình có thể tạo thành nhóm như vậy, nhưng một cạnh đi vào hoặc đi ra không nhất thiết làm hai nhóm nhập thành một.

Kosaraju làm hai lượt:

1. DFS trên đồ thị gốc; ghi mỗi đỉnh khi lời gọi DFS của nó kết thúc.
2. Đảo chiều mọi cạnh.
3. Duyệt đồ thị đảo theo thứ tự ngược với thời điểm kết thúc; mỗi lần DFS gom một thành phần.

```python
def lien_thong_manh(do_thi):
    da_tham = set()
    thu_tu_ket_thuc = []

    def dfs_goc(u):
        da_tham.add(u)
        for v in do_thi[u]:
            if v not in da_tham:
                dfs_goc(v)
        thu_tu_ket_thuc.append(u)

    for u in do_thi:
        if u not in da_tham:
            dfs_goc(u)

    dao = {u: [] for u in do_thi}
    for u, cac_dinh_ke in do_thi.items():
        for v in cac_dinh_ke:
            dao[v].append(u)

    da_tham.clear()
    cac_nhom = []

    def gom(u, nhom):
        da_tham.add(u)
        nhom.append(u)
        for v in dao[u]:
            if v not in da_tham:
                gom(v, nhom)

    for u in reversed(thu_tu_ket_thuc):
        if u not in da_tham:
            nhom = []
            gom(u, nhom)
            cac_nhom.append(nhom)
    return cac_nhom


do_thi = {"A": ["B"], "B": ["A", "C"], "C": ["D"], "D": ["C", "E"], "E": []}
nhom = lien_thong_manh(do_thi)
assert sorted(sorted(n) for n in nhom) == [["A", "B"], ["C", "D"], ["E"]]
```

Mỗi đỉnh và cạnh được duyệt số lần hằng định ở mỗi lượt, nên thời gian là `O(V + E)`; bộ nhớ cũng `O(V + E)` cho đồ thị đảo và trạng thái. Ví dụ dùng đệ quy cho dễ đọc; với đồ thị rất sâu có thể cần DFS lặp để tránh giới hạn ngăn xếp.

## Tự kiểm tra

Đồ thị có cạnh `A → B` và `B → A`, cùng `B → C` nhưng không có đường từ C về nhóm.

1. Những đỉnh nào ở cùng thành phần liên thông mạnh?
2. Vì sao phải đảo chiều cạnh ở lượt thứ hai?
3. Một đỉnh không có cạnh có thể tự tạo thành một thành phần không?

### Đáp án gợi ý

1. A và B.
2. Để lần DFS thứ hai chỉ gom đúng nhóm có khả năng đi tới nhau hai chiều.
3. Có; nó tạo thành nhóm một đỉnh.
