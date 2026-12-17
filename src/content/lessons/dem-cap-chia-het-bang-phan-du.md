---
title: "Đếm các cặp có tổng chia hết bằng bảng phần dư"
summary: "Gộp các số theo phần dư và đếm một lần cho mỗi cặp vị trí."
grades: [10]
topic: "Đếm cặp bằng số học chia dư"
keywords: ["lớp 10", "modulo", "tần suất", "cặp chỉ số", "Python"]
---

## Mục tiêu

- Tìm phần dư bù của một số theo số chia cho trước.
- Dùng số lượng phần tử đã gặp thay cho việc liệt kê từng cặp.
- Xử lý nhóm dư 0 và các nhóm tự bù.

## Giải thích

Với số chia dương `k`, hai số có tổng chia hết cho `k` khi phần dư của chúng cộng lại cho một bội của `k`. Nếu số mới có phần dư `r`, phần dư cần ghép là `(-r) % k`. Số lần phần dư đó đã xuất hiện chính là số cặp mới được tạo.

Đọc từ trái sang phải, cộng số cặp mới trước khi tăng tần suất của `r`. Vì mỗi cặp được tính lúc đọc vị trí đến sau, không có cặp tự ghép và không đếm hai lần.

## Ví dụ

Cho `[2, 9, 6, 13]` với `k = 5`. Các phần dư lần lượt là `2, 4, 1, 3`. Khi đọc 6, phần dư 1 ghép với 4 của số 9. Khi đọc 13, phần dư 3 ghép với 2 của số 2. Có hai cặp.

```python
def dem_cap(day, k):
    dem_du = {}
    so_cap = 0
    for x in day:
        du = x % k
        so_cap += dem_du.get((-du) % k, 0)
        dem_du[du] = dem_du.get(du, 0) + 1
    return so_cap

assert dem_cap([2, 9, 6, 13], 5) == 2
assert dem_cap([0], 5) == 0
assert dem_cap([-1, 1, 1], 5) == 2
```

## Luyện tập

1. Với `[5, 10, 12, 3]` và `k = 5`, nêu những cặp giá trị được tính.
2. Khi `k = 6`, phần dư nào có thể ghép với chính nó?

## Đáp án gợi ý

1. Có cặp `(5, 10)` thuộc nhóm dư 0 và cặp `(12, 3)` thuộc hai nhóm dư 2 và 3.
2. Dư 0 và dư 3. Tổng của hai phần dư trong từng nhóm là 0 hoặc 6.

Xem [cheatsheet của bài](/cheatsheet/dem-cap-chia-het-bang-phan-du/).
