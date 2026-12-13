---
title: "Kiểm tra dấu ngoặc tròn có cân bằng"
summary: "Theo dõi số ngoặc mở còn chưa được ghép để nhận biết chuỗi hợp lệ."
grades: [8]
topic: "Thuật toán xử lý chuỗi"
keywords: ["lớp 8", "dấu ngoặc", "chuỗi", "đếm", "thuật toán"]
---

## Sau bài này

- Xác định hai điều kiện để chuỗi ngoặc tròn hợp lệ.
- Dùng biến đếm để theo dõi ngoặc mở chưa được đóng.
- Nhận ra giới hạn của cách đếm khi có nhiều loại ngoặc.

## Không được đóng trước khi mở

Chuỗi ngoặc `(()())` hợp lệ vì mỗi dấu `)` có một dấu `(` đứng trước chưa được ghép và cuối chuỗi không còn ngoặc mở. Chuỗi `())(` không hợp lệ ngay khi gặp dấu đóng thứ hai: tại thời điểm đó chưa có đủ dấu mở.

```python
def ngoac_tron_can_bang(s):
    so_mo = 0
    for ky_tu in s:
        if ky_tu == "(":
            so_mo += 1
        elif ky_tu == ")":
            so_mo -= 1
            if so_mo < 0:
                return False
        else:
            raise ValueError("Chuỗi chỉ được có dấu ngoặc tròn")
    return so_mo == 0


assert ngoac_tron_can_bang("(()())") is True
assert ngoac_tron_can_bang("())(") is False
assert ngoac_tron_can_bang("") is True
```

Hai điều kiện là: số ngoặc mở chưa ghép không bao giờ âm khi duyệt từ trái sang phải, và bằng 0 khi duyệt xong. Thuật toán chạy `O(n)` thời gian, dùng `O(1)` bộ nhớ.

## Phạm vi của cách đếm

Biến đếm đủ để xử lý một loại ngoặc `(` và `)`. Nếu có cả `[]` và `{}`, chỉ biết tổng số dấu mở là chưa đủ để biết loại nào cần đóng trước; bài toán đó cần lưu thứ tự dấu mở bằng ngăn xếp.

## Tự kiểm tra

1. `(()` sai vì vi phạm điều kiện nào?
2. `())` bị phát hiện sai ở bước nào?
3. Vì sao cách đếm này chưa kiểm tra được chuỗi `([)]`?

### Đáp án gợi ý

1. Cuối chuỗi còn một dấu mở chưa được đóng.
2. Khi duyệt dấu `)` thứ hai, biến đếm giảm xuống dưới 0.
3. Cách đếm không lưu loại và thứ tự các dấu ngoặc mở.
