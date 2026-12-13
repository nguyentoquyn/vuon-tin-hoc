---
title: "Tìm cây khung nhỏ nhất bằng Kruskal"
summary: "Chọn cạnh theo trọng số tăng dần, bỏ cạnh nào tạo chu trình và giữ liên thông toàn đồ thị."
grades: [12]
topic: "Chuyên đề lựa chọn Khoa học máy tính: đồ thị và thuật toán duyệt"
keywords: ["lớp 12", "Kruskal", "cây khung nhỏ nhất", "đồ thị", "cạnh"]
---

## Sau bài này

- Giải thích cây khung nối mọi đỉnh mà không có chu trình.
- Thực hiện lựa chọn cạnh theo trọng số tăng dần.
- Biết vì sao cần kiểm tra hai đầu cạnh đã cùng nhóm hay chưa.

## Nối các đỉnh với tổng chi phí nhỏ

Với đồ thị vô hướng, một **cây khung** chứa mọi đỉnh và đủ cạnh để nối chúng mà không tạo chu trình. **Cây khung nhỏ nhất** là cây khung có tổng trọng số thấp nhất.

Kruskal sắp xếp cạnh từ nhẹ tới nặng, rồi thử lần lượt. Ta thêm cạnh nếu hai đầu hiện đang ở hai thành phần khác nhau. Nếu chúng đã cùng nhóm, cạnh đó sẽ tạo chu trình nên bỏ qua. Khi đã chọn `V - 1` cạnh, cây được hoàn thành.

Ví dụ có cạnh `(0,1,1)`, `(1,2,2)`, `(0,2,4)`, `(2,3,3)`, `(1,3,5)`. Kruskal chọn ba cạnh đầu theo thứ tự cần thiết: `(0,1,1)`, `(1,2,2)`, `(2,3,3)`. Tổng là `1 + 2 + 3 = 6`.

## Cài đặt với cấu trúc hợp nhất nhóm

Để kiểm tra nhanh hai đỉnh có cùng thành phần hay không, dùng Disjoint Set Union (DSU), còn gọi là Union–Find. Bài riêng về DSU giải thích cách cấu trúc này gộp nhóm.

```python
def kruskal(so_dinh, canh):
    cha = list(range(so_dinh))
    kich_thuoc = [1] * so_dinh

    def tim(x):
        if cha[x] != x:
            cha[x] = tim(cha[x])
        return cha[x]

    def hop(a, b):
        goc_a, goc_b = tim(a), tim(b)
        if goc_a == goc_b:
            return False
        if kich_thuoc[goc_a] < kich_thuoc[goc_b]:
            goc_a, goc_b = goc_b, goc_a
        cha[goc_b] = goc_a
        kich_thuoc[goc_a] += kich_thuoc[goc_b]
        return True

    cay = []
    for u, v, trong_so in sorted(canh, key=lambda e: e[2]):
        if hop(u, v):
            cay.append((u, v, trong_so))
            if len(cay) == so_dinh - 1:
                break
    if len(cay) != so_dinh - 1:
        raise ValueError("Đồ thị không liên thông")
    return cay


canh = [(0, 1, 1), (1, 2, 2), (0, 2, 4), (2, 3, 3), (1, 3, 5)]
assert sum(w for _, _, w in kruskal(4, canh)) == 6
```

Kruskal dùng thời gian chính là sắp xếp cạnh: `O(E log E)`. Đồ thị không liên thông không có một cây khung nối tất cả đỉnh; thuật toán cần báo trường hợp đó.

## Tự kiểm tra

1. Một cây khung của đồ thị có `V` đỉnh gồm bao nhiêu cạnh?
2. Vì sao bỏ cạnh nối hai đỉnh đã cùng thành phần?
3. Nếu kết thúc mà chọn được ít hơn `V - 1` cạnh thì điều gì đúng?

### Đáp án gợi ý

1. `V - 1`.
2. Cạnh đó tạo chu trình.
3. Đồ thị không liên thông nên không có cây khung bao trùm mọi đỉnh.
