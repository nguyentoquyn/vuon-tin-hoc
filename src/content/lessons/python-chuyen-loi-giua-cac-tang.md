---
title: "Chuyển đổi ngoại lệ để giải thích nguyên nhân lỗi trong Python"
summary: "Đặt tên lỗi theo nghiệp vụ và giữ ngoại lệ gốc bằng raise from để truy nguyên."
grades: [11]
topic: "Xử lý lỗi phần mềm"
keywords: ["lớp 11","Python","ngoại lệ tùy chỉnh","raise from","chuỗi nguyên nhân"]
---

## Mục tiêu

- Chọn ngoại lệ phù hợp với trách nhiệm của tầng gọi.
- Chuyển lỗi bằng `raise LoiMoi(...) from loi`.
- Phân biệt thông báo nghiệp vụ với nguyên nhân dùng khi gỡ lỗi.

## Lỗi ở hai mức

Một hàm chuyển kiểu có thể báo `ValueError`. Hàm đọc cấu hình cần cho bên gọi biết mục nào không hợp lệ. Ta có thể bắt lỗi cụ thể rồi tạo ngoại lệ như `LoiCauHinh`. Cú pháp `from loi` ghi lại nguyên nhân gốc ở `__cause__`, để lúc gỡ lỗi vẫn thấy lỗi chuyển kiểu ban đầu.

Giữ phần `try` nhỏ để phạm vi bắt lỗi rõ. Những trường hợp do quy tắc nghiệp vụ trực tiếp phát hiện có thể ném ngoại lệ phù hợp ngay tại chỗ.

## Ví dụ đọc số lượt chạy

```python
class LoiCauHinh(Exception):
    pass


def doc_so_luot(chuoi):
    try:
        so_luot = int(chuoi)
    except ValueError as loi:
        raise LoiCauHinh("Số lượt phải là số nguyên") from loi
    if so_luot < 1:
        raise LoiCauHinh("Số lượt phải ít nhất là 1")
    return so_luot


try:
    doc_so_luot("ba")
except LoiCauHinh as loi:
    print(loi)
    print(type(loi.__cause__).__name__)
```

Bên gọi nhận thông báo “Số lượt phải là số nguyên”. Dòng gỡ lỗi thứ hai cho biết nguyên nhân gốc là `ValueError`.

## Thực hành

1. Gọi `doc_so_luot("0")`. Kiểu lỗi và nguyên nhân trực tiếp là gì?
2. Với `doc_so_luot("6")`, hàm trả gì?
3. Nếu một biểu mẫu báo lỗi cho người dùng, nên hiện thông tin nào từ ví dụ `"ba"`?

### Đáp án gợi ý

1. Hàm ném `LoiCauHinh` vì vi phạm giới hạn dưới. Nó được ném trực tiếp và `__cause__` là `None`.
2. Trả số nguyên 6.
3. Hiện “Số lượt phải là số nguyên” để người dùng biết cách sửa. Chuỗi nguyên nhân kỹ thuật phục vụ việc gỡ lỗi.

Xem [cheatsheet của bài](/cheatsheet/python-chuyen-loi-giua-cac-tang/).
