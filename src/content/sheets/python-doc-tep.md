---
title: "Tra nhanh – Đọc và ghi tệp Python"
summary: "Chọn chế độ mở, mã hóa UTF-8 và dùng with để đóng tệp đúng lúc."
grades: [10]
topic: "Lập trình cơ bản bằng ngôn ngữ bậc cao"
keywords: ["lớp 10", "Python", "tệp", "open", "UTF-8", "with"]
lesson: "python-doc-va-ghi-tep"
---

## Chế độ mở

- `"r"`: đọc tệp có sẵn.
- `"w"`: ghi mới hoặc ghi đè nội dung cũ.
- `"a"`: ghi nối tiếp vào cuối.

```python
with open("ghi_chu.txt", "r", encoding="utf-8") as tep:
    cac_dong = [dong.strip() for dong in tep]
```

- Dùng `with` để tệp được đóng sau khối lệnh.
- Chọn `encoding="utf-8"` khi đọc/ghi tiếng Việt.
- Đường dẫn tương đối tính từ thư mục làm việc hiện tại.
- Kiểm tra tệp có tồn tại; xử lý lỗi đọc/ghi phù hợp.

Ôn [bài Đọc và ghi tệp văn bản](/bai-hoc/python-doc-va-ghi-tep/).
