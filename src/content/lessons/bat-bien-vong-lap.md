---
title: "Dùng bất biến vòng lặp để kiểm tra thuật toán"
summary: "Mô tả điều luôn đúng sau mỗi vòng lặp để lập luận chương trình tính đúng kết quả."
grades: [11]
topic: "Kiểm thử và hiệu quả chương trình"
keywords: ["lớp 11", "bất biến vòng lặp", "tính đúng đắn", "duyệt dãy"]
---

## Sau bài này

- Mô tả một quan hệ đúng trước, trong và sau vòng lặp.
- Kiểm tra bước khởi tạo, duy trì và kết thúc của bất biến.
- Dùng bất biến để giải thích vì sao kết quả của vòng lặp đúng.

## Điều luôn đúng sau mỗi lượt

Một **bất biến vòng lặp** là phát biểu vẫn đúng ở mỗi lượt lặp theo một cách xác định. Khi cộng các số dương trong danh sách, sau khi xử lý `i` phần tử đầu tiên, biến `tong` phải bằng tổng các số dương trong đoạn `ds[0:i]`.

```python
def tong_so_duong(ds):
    tong = 0
    i = 0
    while i < len(ds):
        if ds[i] > 0:
            tong += ds[i]
        i += 1
    return tong


assert tong_so_duong([3, -2, 5]) == 8
assert tong_so_duong([-4, 0]) == 0
```

Ta lập luận qua ba ý:

1. **Khởi tạo:** trước lượt đầu, `i = 0`; đoạn đã xử lý rỗng và `tong = 0`.
2. **Duy trì:** lượt hiện tại chỉ cộng `ds[i]` khi dương, rồi tăng `i`; vậy bất biến vẫn đúng cho `i` phần tử đầu.
3. **Kết thúc:** khi `i == len(ds)`, cả danh sách đã được xét; `tong` là tổng cần tìm.

Chứng minh này giải thích cấu trúc thuật toán. Các ca kiểm thử vẫn hữu ích để phát hiện lỗi cài đặt cụ thể.

## Tự kiểm tra

Với `ds = [4, -1, 2]`, hãy ghi giá trị `(i, tong)` sau mỗi lượt và nêu phát biểu bất biến.

1. Bất biến đúng trước lượt đầu như thế nào?
2. Vì sao phải tăng `i` ở cuối lượt?
3. Khi nào ta biết mọi phần tử đã được xét?

### Đáp án gợi ý

Sau các lượt, các cặp lần lượt là `(1, 4)`, `(2, 4)`, `(3, 6)`. Bất biến: `tong` bằng tổng số dương trong `ds[:i]`. `i` tăng để chuyển sang phần tử kế tiếp; kết thúc khi `i == len(ds)`.
