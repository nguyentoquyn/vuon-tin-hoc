---
title: "Tra nhanh – Đọc dữ liệu CSV"
summary: "Đọc tiêu đề cột bằng DictReader, đổi kiểu giá trị rồi tính thống kê đơn giản."
grades: [12]
topic: "Chuyên đề lựa chọn Khoa học máy tính: khoa học dữ liệu"
keywords: ["lớp 12", "CSV", "Python", "DictReader", "dữ liệu dạng bảng"]
lesson: "phan-tich-du-lieu-csv"
---

## Mẫu đọc

```python
import csv

with open("diem.csv", newline="", encoding="utf-8") as tep:
    cac_hang = list(csv.DictReader(tep))

diem = [int(hang["diem"]) for hang in cac_hang]
trung_binh = sum(diem) / len(diem)
```

- Hàng đầu thường chứa tên cột.
- `DictReader` tra cột bằng tên.
- Giá trị đọc ra là văn bản; đổi kiểu trước khi tính.
- Xử lý hàng thiếu, sai định dạng hoặc tệp rỗng.
- Không đưa dữ liệu cá nhân vào ví dụ nếu không cần.

Ôn [bài Đọc bảng CSV](/bai-hoc/phan-tich-du-lieu-csv/).
