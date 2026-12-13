---
title: "Tìm tất cả vị trí của một giá trị"
summary: "Duyệt hết dãy để ghi lại mọi vị trí khớp, kể cả khi giá trị xuất hiện nhiều lần."
grades: [7]
topic: "Thuật toán tìm kiếm"
keywords: ["lớp 7", "tìm kiếm", "vị trí", "duyệt dãy", "phần tử lặp"]
---

## Sau bài này

- Phân biệt tìm vị trí đầu tiên với tìm tất cả vị trí.
- Duyệt hết dãy và lưu chỉ số của mọi phần tử phù hợp.
- Nêu kết quả khi giá trị không xuất hiện.

## Không dừng ở lần gặp đầu tiên

Khi đề yêu cầu tìm **tất cả** vị trí, ta không dừng ngay sau lần khớp đầu. Duyệt từng phần tử từ trái sang phải; mỗi khi giá trị bằng mục tiêu, ghi lại chỉ số của nó.

Với dãy `[4, 9, 4, 2, 4]`, nếu chỉ số bắt đầu từ 0 và mục tiêu là `4`, ta ghi lần lượt `0`, `2`, `4`. Kết quả là `[0, 2, 4]`.

```text
vi_tri ← danh sách rỗng
với i từ 0 đến độ_dài(dãy) - 1:
    nếu dãy[i] = mục_tiêu:
        thêm i vào vi_tri
trả về vi_tri
```

## Cài đặt bằng Python

```python
def tim_tat_ca(ds, muc_tieu):
    vi_tri = []
    for i in range(len(ds)):
        if ds[i] == muc_tieu:
            vi_tri.append(i)
    return vi_tri


assert tim_tat_ca([4, 9, 4, 2, 4], 4) == [0, 2, 4]
assert tim_tat_ca([1, 2, 3], 8) == []
assert tim_tat_ca([], 8) == []
```

Nếu không tìm thấy, danh sách kết quả vẫn rỗng. `append(i)` lưu **vị trí**, còn `append(ds[i])` sẽ lưu **giá trị**; hãy đọc đúng yêu cầu đề bài.

## Thực hành và tự kiểm tra

Cho dãy `[7, 3, 7, 7, 1, 3]`. Hãy tìm mọi vị trí của `7`, sau đó tìm mọi vị trí của `5`.

1. Với mục tiêu `7`, ta phải kiểm tra bao nhiêu phần tử?
2. Nếu chỉ cần vị trí đầu tiên, có thể dừng lúc nào?
3. Vì sao kết quả cho mục tiêu `5` là danh sách rỗng chứ không phải `-1`?

### Đáp án gợi ý

1. Sáu phần tử.
2. Ngay khi gặp phần tử đầu tiên bằng mục tiêu.
3. Bài toán này trả về một danh sách các vị trí; không có vị trí nào thì danh sách đó rỗng.
