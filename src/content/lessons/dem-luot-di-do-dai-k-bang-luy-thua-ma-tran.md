---
title: "Đếm cách đi qua đúng k cạnh bằng lũy thừa ma trận kề"
summary: "Diễn giải phần tử của A mũ k là số lượt đi có thể lặp đỉnh giữa hai đỉnh."
grades: [12]
topic: "Đếm trên đồ thị bằng đại số ma trận"
keywords: ["lớp 12", "ma trận kề", "lũy thừa ma trận", "lượt đi", "đồ thị có hướng"]
---

## Mục tiêu

- Lập ma trận kề theo hướng từ đỉnh hàng đến đỉnh cột.
- Giải thích vì sao nhân ma trận cộng số cách qua các đỉnh trung gian.
- Đọc số lượt đi đúng k cạnh và phân biệt với bài đếm đường đơn.

## Giải thích

Đặt `A[u,v]` là số cạnh có hướng đi từ `u` tới `v`. Khi tính `A²[u,v]`, mỗi số hạng `A[u,w] × A[w,v]` đếm cách đi qua đỉnh giữa `w`. Cộng qua mọi `w` cho số lượt đi đúng hai cạnh. Nhân thêm với `A` nối một cạnh cuối, nên `A**k[u,v]` đếm lượt đi đúng `k` cạnh, cho phép lặp đỉnh và cạnh.

Ở `k = 0`, dùng ma trận đơn vị. Có một lượt đi dài 0 từ một đỉnh tới chính nó. Khi `k` lớn, lũy thừa nhị phân giảm số lần nhân ma trận xuống `O(log k)`.

## Ví dụ

Sơ đồ có các cạnh `A→B`, `A→C`, `B→D`, `C→D`, `D→A`. Với thứ tự đỉnh A, B, C, D, ma trận kề có các hàng sau.

```text
0 1 1 0
0 0 0 1
0 0 0 1
1 0 0 0
```

Phần tử hàng A cột D trong bình phương ma trận bằng `2`, từ hai lượt `A→B→D` và `A→C→D`.

## Luyện tập

1. Có bao nhiêu lượt đi đúng ba cạnh từ A về A?
2. Có bao nhiêu lượt đi đúng hai cạnh từ D tới B? Đọc đỉnh trung gian.

## Đáp án gợi ý

1. Có 2 lượt. Cả hai lượt A tới D dài hai cạnh nối được với cạnh `D→A`.
2. Có 1 lượt, `D→A→B`, với A là đỉnh trung gian.

Xem [cheatsheet của bài](/cheatsheet/dem-luot-di-do-dai-k-bang-luy-thua-ma-tran/).
