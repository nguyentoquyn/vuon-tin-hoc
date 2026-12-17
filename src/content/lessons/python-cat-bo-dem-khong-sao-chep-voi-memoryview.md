---
title: "Python – Dùng memoryview để đọc một phần dữ liệu mà không sao chép"
summary: "Dùng lát nhìn trên dữ liệu byte và quản lý thời gian bộ đệm còn được tham chiếu."
grades: [12]
topic: "Xử lý dữ liệu nhị phân trong Python"
keywords: ["lớp 12", "memoryview", "bytearray", "lát cắt", "bộ đệm"]
---

## Mục tiêu

- Phân biệt một lát nhìn với bản sao byte độc lập.
- Dự đoán thay đổi của bộ đệm gốc khi sửa lát nhìn ghi được.
- Giải phóng các lát nhìn trước khi đổi chiều dài bộ đệm.

## Giải thích

`memoryview` cung cấp một cách nhìn vào bộ đệm một đối tượng hỗ trợ giao thức buffer. Với một `bytearray`, lát của `memoryview` vẫn tham chiếu vùng dữ liệu gốc. Sửa một byte qua lát nhìn ghi được sẽ thấy thay đổi trên `bytearray`. Gọi `bytes(lát)` khi cần một bản sao byte độc lập ở thời điểm đó.

Trong khi vẫn còn lát nhìn đang xuất bộ đệm của `bytearray`, thao tác đổi chiều dài như `append` có thể bị chặn. Dùng khối `with` hoặc `release()` để giải phóng lượt giữ. [Tài liệu Python về memoryview](https://docs.python.org/3/library/stdtypes.html#memory-views).

## Ví dụ

Chuỗi byte giả lập có hai byte đầu làm mã và bốn byte còn lại làm tải. Lát từ chỉ số 2 tới trước 4 lấy hai byte đầu của tải.

```python
du_lieu = bytearray(b"K7ABCD")
with memoryview(du_lieu) as view:
    with view[2:4] as phan:
        phan[0] = ord("X")

print(bytes(du_lieu))  # b'K7XBCD'
```

## Luyện tập

1. Nếu tạo `ban_sao = bytes(phan)` trước phép gán, bản sao có nội dung nào sau khi sửa?
2. Vì sao nên thoát cả hai khối `with` trước khi gọi `du_lieu.append(33)`?

## Đáp án gợi ý

1. Bản sao giữ `b'AB'` vì nó đã chép dữ liệu trước khi byte đầu thay đổi.
2. Cả view gốc và lát con có thể đang giữ quyền truy cập bộ đệm. Giải phóng chúng cho phép `bytearray` đổi chiều dài.

Xem [cheatsheet của bài](/cheatsheet/python-cat-bo-dem-khong-sao-chep-voi-memoryview/).
