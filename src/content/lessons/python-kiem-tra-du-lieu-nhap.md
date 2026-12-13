---
title: "Kiểm tra dữ liệu nhập trong Python"
summary: "Chuyển dữ liệu người dùng nhập một cách an toàn và phân biệt giá trị hợp lệ với lỗi nhập liệu."
grades: [10]
topic: "Lập trình cơ bản bằng ngôn ngữ bậc cao"
keywords: ["lớp 10", "Python", "input", "ValueError", "kiểm tra dữ liệu", "đầu vào"]
---

## Sau bài này

- Nhớ rằng `input()` luôn trả về chuỗi.
- Bắt lỗi chuyển chuỗi không hợp lệ sang số nguyên.
- Kiểm tra miền giá trị trước khi dùng dữ liệu trong phép tính.

## Dữ liệu nhập chưa chắc đã dùng được

Người dùng có thể gõ `3`, `-2`, `3.5` hoặc `ba`. `input()` nhận tất cả dưới dạng văn bản; `int()` chỉ chuyển được chuỗi biểu diễn số nguyên. Nếu gọi `int("ba")`, Python phát sinh `ValueError` và chương trình dừng nếu ta chưa xử lý lỗi.

Ta có thể tách bước chuyển đổi và kiểm tra thành một hàm:

```python
def doc_so_nguyen_khong_am(chuoi):
    try:
        so = int(chuoi)
    except ValueError:
        return None

    if so < 0:
        return None
    return so


assert doc_so_nguyen_khong_am("0") == 0
assert doc_so_nguyen_khong_am("12") == 12
assert doc_so_nguyen_khong_am("-1") is None
assert doc_so_nguyen_khong_am("3.5") is None
assert doc_so_nguyen_khong_am("ba") is None
```

`None` là quy ước của hàm để báo dữ liệu không hợp lệ. Hãy dùng `ket_qua is None` để kiểm tra; không dùng `if not ket_qua`, vì số `0` hợp lệ nhưng được Python xem là giá trị sai trong điều kiện.

## Hỏi lại khi cần

Ở chương trình tương tác, có thể lặp việc hỏi cho tới khi nhận dữ liệu hợp lệ:

```text
lặp:
    đọc văn bản người dùng nhập
    chuyển và kiểm tra
    nếu không hợp lệ thì báo cách nhập và hỏi lại
    nếu hợp lệ thì tiếp tục
```

Hàm kiểm tra không tự biết yêu cầu của bài toán. Nếu cần số nguyên từ 1 đến 20, phải bổ sung cả hai cận; nếu cho phép số thập phân thì cần kiểu chuyển đổi và quy tắc khác.

## Thực hành và tự kiểm tra

Sửa hàm để chỉ chấp nhận số vé từ 1 đến 8. Thử `"1"`, `"8"`, `"0"`, `"9"`, `"2.5"` và chữ bất kỳ; ghi rõ giá trị trả về.

1. `input()` trả về kiểu dữ liệu gì?
2. Vì sao `0` cần được phân biệt với `None`?
3. Chương trình xử lý thế nào khi `int()` không chuyển đổi được chuỗi?

### Đáp án gợi ý

1. `str`.
2. `0` có thể là dữ liệu hợp lệ; `None` là dấu hiệu hàm từ chối đầu vào.
3. Bắt `ValueError`, rồi báo không hợp lệ hoặc yêu cầu nhập lại.
