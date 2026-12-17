---
title: "Tra nhanh – Biểu thức chính quy Python"
summary: "Ghép nhóm ký tự và lượng lặp để tìm hoặc kiểm tra mẫu văn bản."
grades: [11]
topic: "Xử lý văn bản: biểu thức chính quy"
keywords: ["lớp 11", "Python", "regex", "re.fullmatch", "mẫu văn bản"]
lesson: "bieu-thuc-chinh-quy-python"
---

## Ký hiệu thường gặp

| Ký hiệu | Ý nghĩa |
| --- | --- |
| [A-Z] | Một chữ in hoa ASCII |
| \d | Một chữ số |
| + | Một hoặc nhiều lần |
| {n} | Đúng n lần |

```python
import re
re.fullmatch(r"[A-Z]{2}\d{4}", "AB2048") is not None
re.findall(r"\d+", "Nhóm 12 có 8 điểm")
```

- Dùng fullmatch khi cần toàn bộ chuỗi đúng mẫu.
- Khớp mẫu không chứng minh dữ liệu có thật hay an toàn.

Ôn [bài Tìm mẫu văn bản bằng biểu thức chính quy](/bai-hoc/bieu-thuc-chinh-quy-python/).
