---
title: "Tìm các thành phần liên thông của đồ thị"
summary: "Dùng DFS/BFS từ mỗi đỉnh chưa thăm để chia đồ thị thành các nhóm có đường nối với nhau."
grades: [12]
topic: "Chuyên đề lựa chọn Khoa học máy tính: đồ thị và thuật toán duyệt"
keywords: ["lớp 12", "đồ thị", "thành phần liên thông", "DFS", "BFS", "đỉnh đã thăm"]
---

## Sau bài này

- Giải thích thành phần liên thông trong đồ thị vô hướng.
- Tìm được nhiều nhóm đỉnh bằng cách lặp DFS/BFS.
- Nhớ xét cả đỉnh cô lập không có hàng xóm.

## Một lần duyệt chỉ tìm được một nhóm

Trong đồ thị vô hướng, hai đỉnh thuộc cùng một **thành phần liên thông** nếu có một đường đi nối chúng. Bắt đầu DFS hoặc BFS tại một đỉnh sẽ thăm được toàn bộ nhóm liên thông chứa đỉnh đó.

Ví dụ danh sách kề có nhóm `A–B`, nhóm `C–D` và đỉnh cô lập `E`. Nếu chỉ bắt đầu từ A, ta chỉ tìm thấy A và B. Để tìm tất cả nhóm, duyệt qua mọi đỉnh và bắt đầu một lần tìm mới khi gặp đỉnh chưa thăm.

```python
def thanh_phan_lien_thong(do_thi):
    da_tham = set()
    cac_nhom = []

    for bat_dau in do_thi:
        if bat_dau in da_tham:
            continue
        ngan_xep = [bat_dau]
        da_tham.add(bat_dau)
        nhom = []
        while ngan_xep:
            hien_tai = ngan_xep.pop()
            nhom.append(hien_tai)
            for ke in do_thi[hien_tai]:
                if ke not in da_tham:
                    da_tham.add(ke)
                    ngan_xep.append(ke)
        cac_nhom.append(nhom)
    return cac_nhom


do_thi = {"A": ["B"], "B": ["A"], "C": ["D"], "D": ["C"], "E": []}
assert thanh_phan_lien_thong(do_thi) == [["A", "B"], ["C", "D"], ["E"]]
```

Đánh dấu đỉnh ngay khi đưa vào ngăn xếp để không thêm lại qua đường khác. Đỉnh `E` vẫn tạo thành một nhóm riêng dù không có cạnh nào.

## Độ phức tạp

Với danh sách kề, mỗi đỉnh và cạnh được xem một số hằng lần; công việc tăng xấp xỉ theo `V + E`, với `V` là số đỉnh và `E` là số cạnh. Tập `da_tham` giúp mỗi đỉnh chỉ được mở rộng một lần.

## Thực hành và tự kiểm tra

Thêm cạnh `B–C`, nhớ thêm cả `C` vào danh sách của B và B vào danh sách của C. Chạy lại rồi ghi các thành phần liên thông.

1. Có bao nhiêu thành phần trong ví dụ?
2. Vì sao phải chạy qua mọi đỉnh sau DFS đầu tiên?
3. Đỉnh cô lập có tạo thành một thành phần không?

### Đáp án gợi ý

1. Ba.
2. Vì các thành phần khác có thể không nối với điểm xuất phát đầu.
3. Có; nó tạo thành thành phần chỉ gồm chính nó.
