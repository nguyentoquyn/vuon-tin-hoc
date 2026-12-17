---
title: "Python – Đọc và ghi tệp văn bản an toàn"
summary: "Mở tệp bằng with, chọn đúng chế độ và dùng UTF-8 để đọc hoặc ghi văn bản."
grades: [10]
topic: "Lập trình cơ bản bằng ngôn ngữ bậc cao"
keywords: ["lớp 10", "Python", "tệp văn bản", "open", "UTF-8", "with"]
---

## Sau bài này

- Phân biệt chế độ đọc, ghi mới và ghi nối tiếp.
- Dùng `with open(...)` để tệp luôn được đóng sau thao tác.
- Đọc và ghi văn bản bằng mã hóa UTF-8.

## Chọn chế độ mở đúng

- `"r"` — đọc tệp đã có; nếu tệp chưa tồn tại thì phát sinh lỗi.
- `"w"` — tạo tệp hoặc ghi đè nội dung cũ.
- `"a"` — ghi thêm vào cuối tệp, giữ phần đang có.

Khi ghi, hãy hiểu rõ chế độ đang dùng để không vô tình xóa dữ liệu cần giữ. Tham số `encoding="utf-8"` giúp xử lý tiếng Việt nhất quán.

## `with` tự đóng tệp

Đoạn minh họa dưới đây tạo một tệp tạm, ghi hai dòng rồi đọc lại. Thư mục tạm tự được dọn sau khi khối kết thúc:

```python
from pathlib import Path
from tempfile import TemporaryDirectory

with TemporaryDirectory() as thu_muc:
    duong_dan = Path(thu_muc) / "ghi_chu.txt"
    with open(duong_dan, "w", encoding="utf-8") as tep:
        tep.write("Tin học\nPython\n")

    with open(duong_dan, "r", encoding="utf-8") as tep:
        cac_dong = [dong.strip() for dong in tep]

    assert cac_dong == ["Tin học", "Python"]
```

`with` quản lý việc đóng tệp kể cả khi thao tác bên trong gặp lỗi. Khi đọc từng dòng, `strip()` bỏ ký tự xuống dòng ở hai đầu để danh sách chỉ còn nội dung.

## Đường dẫn và lỗi thường gặp

Đường dẫn tương đối được tính từ thư mục làm việc hiện tại, có thể khác thư mục chứa tệp `.py`. Nếu báo không tìm thấy tệp, kiểm tra thư mục đang chạy và tên tệp. Không giả định tệp luôn có mặt; chương trình có thể cần báo lỗi dễ hiểu hoặc hỏi người dùng chọn tệp.

## Thực hành và tự kiểm tra

Mở tệp mẫu bằng chế độ đọc, đếm số dòng không rỗng rồi in kết quả. Thử thêm một dòng bằng chế độ `"a"`, đọc lại để xác nhận dòng cũ vẫn còn.

1. Chế độ nào ghi đè nội dung cũ?
2. Chế độ nào giữ nội dung và ghi thêm cuối tệp?
3. `with` giúp quản lý điều gì?

### Đáp án gợi ý

1. `"w"`.
2. `"a"`.
3. Đóng tệp đúng lúc sau khi khối thao tác kết thúc.
