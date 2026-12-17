---
title: "Python – Chia danh sách thành lô nhỏ theo số mục"
summary: "Dùng mốc đầu cách nhau một kích thước lô và giữ phần lẻ cuối danh sách."
grades: [10]
topic: "Xử lý danh sách theo các lô có sức chứa cố định"
keywords: ["lớp 10","Python","chia lô","range","lát cắt"]
---

## Mục tiêu

- Tạo các mốc đầu của lô bằng `range` bước dương.
- Xử lý lô cuối khi số phần tử không chia hết cho kích thước lô.

## Giải thích

Khi thiết bị xử lý tối đa `co_lo` mục mỗi lượt, dùng các điểm đầu `0, co_lo, 2 * co_lo, ...` nhỏ hơn độ dài dãy. Mỗi lô lấy `ds[dau:dau + co_lo]`. Lát cắt cuối tự dừng ở hết danh sách. `co_lo` cần lớn hơn 0 để mỗi bước tiến được một đoạn.

Nếu bước sau đòi đủ số mục ở mỗi lô, xác định rõ cách giữ hoặc hoãn lô cuối.

## Ví dụ

~~~python
def chia_lo(ds, co_lo):
    if co_lo <= 0:
        raise ValueError('Cỡ lô phải dương')
    return [ds[dau:dau + co_lo] for dau in range(0, len(ds), co_lo)]

print(chia_lo(['A', 'B', 'C', 'D', 'E'], 2))
# [['A', 'B'], ['C', 'D'], ['E']]
~~~

## Luyện tập

1. Chia `[8, 9, 10, 11, 12, 13, 14]` thành lô tối đa 3 mục.
2. Gọi hàm với danh sách rỗng và kích thước 4 cho bao nhiêu lô?

### Đáp án gợi ý

1. `[[8, 9, 10], [11, 12, 13], [14]]`.
2. Không có lô nào vì `range(0, 0, 4)` rỗng.

Xem [cheatsheet của bài](/cheatsheet/python-chia-danh-sach-thanh-cac-lo-cung-co/).
