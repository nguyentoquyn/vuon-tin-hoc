---
title: "Đọc bảng CSV để tóm tắt dữ liệu"
summary: "Dùng csv.DictReader để đọc cột theo tên và tính một thống kê đơn giản từ dữ liệu dạng bảng."
grades: [12]
topic: "Chuyên đề lựa chọn Khoa học máy tính: khoa học dữ liệu"
keywords: ["lớp 12", "Python", "CSV", "dữ liệu dạng bảng", "thống kê", "DictReader"]
---

## Sau bài này

- Mô tả được hàng tiêu đề, bản ghi và cột trong tệp CSV.
- Đọc dữ liệu theo tên cột bằng `csv.DictReader`.
- Tính thống kê cơ bản và nêu giới hạn của dữ liệu mẫu.

## Một dòng là một bản ghi

CSV là dạng văn bản lưu dữ liệu theo hàng và cột. Dòng đầu thường ghi tên cột; mỗi dòng tiếp theo là một bản ghi. Không nên tách dòng chỉ bằng `split(",")`, vì dấu phẩy có thể xuất hiện bên trong trường được đặt trong ngoặc kép. Thư viện chuẩn `csv` xử lý quy tắc này.

Trong ví dụ, dùng dữ liệu giả về số trang đọc ở ba buổi:

```python
import csv
from io import StringIO

noi_dung = """ma_ban,so_trang
NhomA,12
NhomB,8
NhomC,10
"""
cac_hang = list(csv.DictReader(StringIO(noi_dung)))
so_trang = [int(hang["so_trang"]) for hang in cac_hang]
trung_binh = sum(so_trang) / len(so_trang)

assert len(cac_hang) == 3
assert trung_binh == 10
```

`DictReader` tạo mỗi hàng như một từ điển, nên `hang["so_trang"]` dễ đọc hơn truy cập cột bằng số. Giá trị đọc từ CSV ban đầu là văn bản; chuyển sang số trước khi tính.

## Đọc tệp CSV thật

Với tệp trên đĩa, dùng `with open(duong_dan, newline="", encoding="utf-8") as tep:` rồi truyền `tep` vào `csv.DictReader(tep)`. Tên cột và dữ liệu phải thống nhất; một dòng thiếu điểm có thể làm chuyển đổi `int()` thất bại và cần được xử lý riêng.

## Thống kê không thay cho diễn giải

Trung bình của ví dụ là 10 trang, nhưng không cho biết mọi nhóm đọc đúng 10 trang. Cỡ mẫu nhỏ và cách thu thập ảnh hưởng kết luận. Dùng mã giả thay tên thật khi không cần nhận diện người tham gia.

## Thực hành và tự kiểm tra

Thêm một hàng `NhomD,14`; tính lại số bản ghi, tổng trang và trung bình. Sau đó thử một trường `"không rõ"` thay cho số để quyết định cách báo lỗi.

1. `DictReader` dùng gì để tìm giá trị trong hàng?
2. Vì sao phải đổi `so_trang` sang số nguyên?
3. Trung bình 10 có chứng minh mỗi nhóm đọc đúng 10 trang không?

### Đáp án gợi ý

1. Tên cột từ hàng tiêu đề.
2. CSV ban đầu chứa văn bản; phép cộng số cần dữ liệu số.
3. Không; 12, 8 và 10 có trung bình 10 nhưng không bằng nhau.
