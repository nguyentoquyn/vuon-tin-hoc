---
title: "Tìm hai phần tử có tổng cho trước bằng tập hợp"
summary: "Tra phần bù trong các giá trị đã thấy để chọn đúng hai vị trí khác nhau."
grades: [9]
topic: "Tìm kiếm bằng cấu trúc dữ liệu"
keywords: ["lớp 9", "tập hợp", "phần bù", "tổng đích", "Python"]
---

## Mục tiêu

- Tính giá trị cần tìm từ tổng đích và phần tử hiện tại.
- Dùng tập hợp để tra các giá trị xuất hiện trước.
- Xử lý đúng khi một cặp cần hai lần xuất hiện của cùng giá trị.

## Giải thích

Muốn có hai số có tổng `muc_tieu`, khi đọc `x` ta tìm `muc_tieu - x` trong tập các giá trị đã gặp. Phải tra trước rồi mới thêm `x`. Lúc tra, tập hợp chứa các vị trí trước đó nên mỗi cặp tìm được luôn có hai vị trí khác nhau.

Với phép tra tập hợp có chi phí trung bình hằng số, một lượt duyệt mất trung bình `O(n)` thời gian. Tập hợp có thể dùng tối đa `O(n)` bộ nhớ. Nếu cần vị trí cụ thể, có thể lưu chỉ số theo giá trị trong từ điển.

## Ví dụ

Có các tấm bìa ghi `[7, 3, 4, 9]` và cần hai tấm có tổng 11. Khi đọc 4, tập đã có 7 và 3. Giá trị cần tìm là `11 − 4 = 7`, nên chọn 7 và 4.

```python
def tim_cap(day, muc_tieu):
    da_gap = set()
    for x in day:
        bu = muc_tieu - x
        if bu in da_gap:
            return (bu, x)
        da_gap.add(x)
    return None

print(tim_cap([7, 3, 4, 9], 11))  # → (7, 4)
assert tim_cap([], 0) is None
assert tim_cap([-4, 0, 4], 0) == (-4, 4)
```

## Luyện tập

1. Với các số `[2, 6, 5, 6]` và tổng 12, hàm trả gì?
2. Nếu chèn `x` vào tập trước khi tra, hàm có thể báo sai thế nào với dãy `[6]` và tổng 12?

## Đáp án gợi ý

1. Hàm trả `(6, 6)` khi gặp số 6 thứ hai.
2. Nó có thể thấy chính số 6 vừa chèn và nhầm rằng có hai vị trí khác nhau.

Xem [cheatsheet của bài](/cheatsheet/tim-cap-co-tong-trong-tap-hop/).
