---
title: "Mảng hiệu để cộng nhanh nhiều đoạn liên tiếp"
summary: "Biến cập nhật cộng trên đoạn thành hai dấu mốc rồi khôi phục dãy bằng tổng tiền tố."
grades: [11]
topic: "Kỹ thuật xử lý nhiều truy vấn trên dãy"
keywords: ["lớp 11", "mảng hiệu", "difference array", "cập nhật đoạn"]
---

## Sau bài này

- Biểu diễn phép cộng trên một đoạn bằng hai thay đổi ở biên.
- Khôi phục dãy cuối bằng tổng tiền tố.
- Nhận ra mảng hiệu phù hợp khi cập nhật xong mới cần đọc toàn dãy.

## Ghi thay đổi ở hai đầu

Khởi đầu năm phần tử bằng 0. Cộng 3 vào đoạn chỉ số `[1,3]`: thay vì sửa cả ba ô, ghi `hieu[1] += 3` và `hieu[4] -= 3`. Khi lấy tổng tiền tố của mảng hiệu, ta thu được `[0,3,3,3,0]`.

```python
def tao_mang(n, cap_nhat):
    hieu = [0] * (n + 1)
    for trai, phai, delta in cap_nhat:  # hai đầu đều tính
        hieu[trai] += delta
        hieu[phai + 1] -= delta
    ket_qua = []
    dang_co = 0
    for i in range(n):
        dang_co += hieu[i]
        ket_qua.append(dang_co)
    return ket_qua


assert tao_mang(5, [(1, 3, 3)]) == [0, 3, 3, 3, 0]
```

Mỗi cập nhật tốn `O(1)`; khôi phục dãy tốn `O(n)`. Quy ước ở ví dụ là chỉ số từ 0 và đoạn đóng `[trái, phải]`. Mảng hiệu không tiện trả lời ngay nhiều truy vấn tổng giữa các cập nhật; cần cấu trúc phù hợp nếu yêu cầu khác.

## Tự luyện

Với dãy 5 số 0, cộng 2 vào `[0,1]` rồi trừ 1 ở `[3,4]`. Dãy cuối là gì?

### Đáp án gợi ý

`[2, 2, 0, -1, -1]`.
