---
title: "Python – Kiểm tra kiểu tĩnh với mypy"
summary: "Phát hiện một số sai lệch kiểu trước khi chạy chương trình Python."
grades: [10]
topic: "Kiểm tra kiểu và chất lượng Python"
keywords: ["lớp 10", "Python", "mypy", "type hint"]
---

## Sau bài này

- Nhận ra mypy kiểm tra một số khai báo và phép gán kiểu trước khi chạy.
- Chạy mypy với một tệp Python có chú thích kiểu đơn giản.
- Hiểu kiểm tra kiểu không thay thế kiểm tra dữ liệu đầu vào khi chạy.

## Kiểm tra một biến trước khi chạy

Chú thích kiểu cho biết giá trị dự kiến của biến. Mypy đọc chú thích đó và có thể phát hiện phép gán không khớp trước khi chạy chương trình:

```python
diem: int = 10
diem = "mười"

print(diem)
```

Nếu lưu mã trong `tep.py`, chạy `python -m mypy tep.py` để nhờ công cụ kiểm tra. Mypy có thể báo biến `diem` được khai báo là `int` nhưng sau đó nhận một chuỗi. Python vẫn có thể chạy đoạn mã và in `mười`: chú thích kiểu không tự chặn phép gán lúc chạy.

Bài này chỉ dùng một biến và một phép gán. Ở bài nâng cao hơn, có thể dùng công cụ để kiểm tra hợp đồng kiểu của tham số và kết quả hàm.

## Tự luyện

Đoạn mã có `so_luot: int = "ba"`. Mypy có thể phát hiện điều gì? Nếu vẫn chạy Python, chú thích có tự ngăn phép gán không?

### Đáp án gợi ý

Mypy có thể báo biến khai báo kiểu `int` nhưng được gán giá trị `str`. Chú thích không tự ngăn phép gán khi chạy Python.
