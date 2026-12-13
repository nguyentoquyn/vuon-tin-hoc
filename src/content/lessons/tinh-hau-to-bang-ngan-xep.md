---
title: "Tính biểu thức hậu tố bằng ngăn xếp"
summary: "Đọc phép toán sau các số và dùng ngăn xếp để giữ các kết quả trung gian."
grades: [8]
topic: "Thuật toán với ngăn xếp"
keywords: ["lớp 8", "hậu tố", "ngăn xếp", "biểu thức", "thuật toán"]
---

## Sau bài này

- Nhận biết cách viết phép toán đứng sau các toán hạng.
- Tính biểu thức hậu tố bằng thao tác đưa vào/lấy ra khỏi ngăn xếp.
- Giải thích vì sao phép toán cần lấy đúng hai giá trị gần nhất.

## Phép toán đứng sau số

Trong biểu thức hậu tố, phép toán được viết sau các giá trị cần tính. Ví dụ `3 4 +` có nghĩa là `3 + 4`. Ta đọc từ trái sang phải:

1. Gặp số thì đẩy vào ngăn xếp.
2. Gặp phép toán thì lấy toán hạng phải ra trước, rồi lấy toán hạng trái.
3. Tính kết quả và đẩy lại vào ngăn xếp.

Với `3 4 + 2 *`, ta tính `3 + 4 = 7`, rồi `7 * 2 = 14`.

```python
def tinh_hau_to(bieu_thuc):
    ngan_xep = []
    for token in bieu_thuc.split():
        if token in {"+", "-", "*"}:
            if len(ngan_xep) < 2:
                raise ValueError("thiếu toán hạng")
            phai = ngan_xep.pop()
            trai = ngan_xep.pop()
            if token == "+":
                ket_qua = trai + phai
            elif token == "-":
                ket_qua = trai - phai
            else:
                ket_qua = trai * phai
            ngan_xep.append(ket_qua)
        else:
            ngan_xep.append(int(token))

    if len(ngan_xep) != 1:
        raise ValueError("biểu thức không tạo ra một kết quả")
    return ngan_xep.pop()


assert tinh_hau_to("3 4 + 2 *") == 14
assert tinh_hau_to("8 3 -") == 5
```

Phép trừ không giao hoán: thứ tự hai lần `pop` rất quan trọng. Ta chỉ hỗ trợ số nguyên và ba phép `+`, `-`, `*`; biểu thức đầu vào cần viết mỗi token cách nhau bằng khoảng trắng.

## Tự kiểm tra

Tính `5 2 * 6 +`.

1. Hai giá trị nào được lấy ra khi gặp `*`?
2. Ngăn xếp còn bao nhiêu phần tử sau khi đọc hết một biểu thức hợp lệ?
3. Vì sao `8 3 -` không được tính thành `3 - 8`?

### Đáp án gợi ý

1. Lấy `2` làm toán hạng phải, `5` làm toán hạng trái; kết quả `10`.
2. Một phần tử là kết quả cuối.
3. Vì giá trị đưa vào sau cùng là toán hạng phải.
