---
title: "Dijkstra – Tìm đường đi ngắn nhất khi trọng số không âm"
summary: "Cập nhật các khoảng cách tạm thời và luôn chọn đỉnh chưa xét có khoảng cách nhỏ nhất."
grades: [12]
topic: "Chuyên đề lựa chọn Khoa học máy tính: đồ thị và thuật toán"
keywords: ["lớp 12", "đồ thị có trọng số", "Dijkstra", "đường đi ngắn nhất", "Python"]
---

## Sau bài này

- Phân biệt số cạnh với tổng trọng số trên một đường đi.
- Mô phỏng cách cập nhật khoảng cách trong thuật toán Dijkstra.
- Nêu được điều kiện trọng số cạnh không âm.

## Đường ít cạnh nhất chưa chắc rẻ nhất

Đồ thị có trọng số gắn một chi phí hoặc độ dài cho mỗi cạnh. Đường đi có ít cạnh hơn vẫn có thể có tổng trọng số lớn hơn. Dijkstra tìm khoảng cách nhỏ nhất từ một đỉnh xuất phát khi mọi trọng số đều không âm.

Xét các đường hai chiều:

```text
A—B: 2     A—C: 5     B—C: 1     B—D: 4     C—D: 2
```

Từ A, đường trực tiếp tới C có giá 5. Đi A → B → C có tổng `2 + 1 = 3`, nên tốt hơn. Tới D, đường A → B → D có giá 6; A → B → C → D có giá `2 + 1 + 2 = 5`.

## Cập nhật khoảng cách tạm thời

Ban đầu, khoảng cách của A là 0; các đỉnh khác là vô cùng. Mỗi lượt chọn đỉnh chưa xét có khoảng cách nhỏ nhất. Với từng cạnh đi ra, thử đường mới: `khoảng_cách[đỉnh_đang_xét] + trọng_số`. Nếu nhỏ hơn giá trị đang lưu, cập nhật.

| Lượt chọn | Đỉnh | Cập nhật sau khi xét cạnh |
| ---: | --- | --- |
| 1 | A (0) | B = 2, C = 5 |
| 2 | B (2) | C giảm còn 3, D = 6 |
| 3 | C (3) | D giảm còn 5 |
| 4 | D (5) | Không đổi |

## Cài đặt đơn giản

```python
from math import inf

def dijkstra(do_thi, bat_dau):
    khoang_cach = {dinh: inf for dinh in do_thi}
    khoang_cach[bat_dau] = 0
    da_xet = set()

    while len(da_xet) < len(do_thi):
        con_lai = [d for d in do_thi if d not in da_xet]
        dinh = min(con_lai, key=lambda d: khoang_cach[d])
        if khoang_cach[dinh] == inf:
            break
        da_xet.add(dinh)
        for ke, trong_so in do_thi[dinh]:
            moi = khoang_cach[dinh] + trong_so
            if moi < khoang_cach[ke]:
                khoang_cach[ke] = moi
    return khoang_cach


do_thi = {
    "A": [("B", 2), ("C", 5)],
    "B": [("A", 2), ("C", 1), ("D", 4)],
    "C": [("A", 5), ("B", 1), ("D", 2)],
    "D": [("B", 4), ("C", 2)],
}
assert dijkstra(do_thi, "A")["D"] == 5
```

Đoạn mã trả về khoảng cách ngắn nhất; nó chưa lưu cha của mỗi đỉnh để dựng lại cả đường đi. Cách chọn đỉnh đơn giản này quét các đỉnh còn lại mỗi lượt, phù hợp để học cách cập nhật hơn là xử lý đồ thị lớn.

## Giới hạn cần nhớ

Không dùng Dijkstra nếu có cạnh trọng số âm: một đỉnh đã được chọn có thể nhận đường ngắn hơn về sau, làm giả định của thuật toán sai. Hãy kiểm tra điều kiện của bài toán trước khi chọn thuật toán.

## Tự kiểm tra

1. Khoảng cách ngắn nhất từ A tới C trong ví dụ là bao nhiêu?
2. Dijkstra cần điều kiện gì về trọng số?
3. Vì sao cập nhật D từ 6 xuống 5?

### Đáp án gợi ý

1. `3`, theo đường A → B → C.
2. Các cạnh phải có trọng số không âm.
3. Từ C có cạnh trọng số 2 tới D, tạo đường có tổng `3 + 2 = 5`.
