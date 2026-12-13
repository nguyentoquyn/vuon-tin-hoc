---
title: "Ngăn xếp và hàng đợi"
summary: "Biểu diễn hai cách lấy phần tử khác nhau, cài thao tác cơ bản và chọn cấu trúc theo thứ tự xử lý."
grades: [12]
topic: "Chuyên đề lựa chọn Khoa học máy tính: cấu trúc tuyến tính"
keywords: ["lớp 12", "ngăn xếp", "hàng đợi", "LIFO", "FIFO", "Python"]
---

## Sau bài này

- Mô tả được quy tắc vào sau ra trước của ngăn xếp và vào trước ra trước của hàng đợi.
- Cài thao tác thêm và lấy phần tử bằng cấu trúc phù hợp trong Python.
- Chọn cấu trúc cho tình huống cần giữ thứ tự xử lý.

## Ngăn xếp: vào sau, ra trước

**Ngăn xếp** (stack) giống chồng đĩa: chỉ thêm hoặc lấy ở đầu trên cùng. Phần tử thêm sau được lấy ra trước, gọi là LIFO (*Last In, First Out*). Trong Python, `list` có thể làm ngăn xếp bằng `append` và `pop`:

```python
ngan_xep = []
ngan_xep.append("A")
ngan_xep.append("B")
assert ngan_xep.pop() == "B"
assert ngan_xep.pop() == "A"
```

Một ứng dụng quen thuộc là kiểm tra cặp ngoặc. Khi gặp `(`, đưa vào ngăn xếp; khi gặp `)`, lấy một ngoặc mở ra. Nếu không có ngoặc mở tương ứng hoặc cuối cùng còn ngoặc mở, chuỗi chưa cân bằng.

```python
def ngoac_tron_can_bang(chuoi):
    ngan_xep = []
    for ky_tu in chuoi:
        if ky_tu == "(":
            ngan_xep.append(ky_tu)
        elif ky_tu == ")":
            if not ngan_xep:
                return False
            ngan_xep.pop()
    return not ngan_xep


assert ngoac_tron_can_bang("(()())")
assert not ngoac_tron_can_bang("())")
```

## Hàng đợi: vào trước, ra trước

**Hàng đợi** (queue) giống hàng người chờ đến lượt. Phần tử được thêm sau hàng và lấy ở đầu hàng. Quy tắc này gọi là FIFO (*First In, First Out*). Dùng `deque` trong thư viện chuẩn để lấy đầu hàng hiệu quả:

```python
from collections import deque

hang_doi = deque()
hang_doi.append("A")
hang_doi.append("B")
assert hang_doi.popleft() == "A"
assert hang_doi.popleft() == "B"
```

Nếu lấy đầu bằng `list.pop(0)`, Python phải dời các phần tử còn lại; với hàng dài, thao tác đó tốn thêm công. Hãy chọn cấu trúc dựa trên thao tác chương trình cần làm thường xuyên.

## Thực hành và tự kiểm tra

Mô phỏng trình duyệt nhận các tác vụ in `A`, `B`, `C`. Nếu cần xử lý theo thứ tự đến, hãy dùng hàng đợi. Nếu mô phỏng nút “hoàn tác thao tác gần nhất”, hãy dùng ngăn xếp.

1. Thêm `X`, rồi `Y` vào ngăn xếp; lấy ra sẽ nhận giá trị nào trước?
2. Thêm `X`, rồi `Y` vào hàng đợi; lấy ra sẽ nhận giá trị nào trước?
3. Dùng cấu trúc nào để xử lý tác vụ theo thứ tự chúng đến?

### Đáp án gợi ý

1. `Y`.
2. `X`.
3. Hàng đợi, theo nguyên tắc FIFO.
