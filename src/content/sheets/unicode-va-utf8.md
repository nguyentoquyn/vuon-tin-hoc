---
title: "Tra nhanh – Unicode và UTF-8"
summary: "Nhớ Unicode biểu diễn ký tự, UTF-8 chuyển chúng thành byte để lưu và truyền."
grades: [10]
topic: "Biểu diễn dữ liệu văn bản"
keywords: ["lớp 10", "Unicode", "UTF-8", "byte", "mã hóa văn bản"]
lesson: "unicode-va-utf8"
---

## Tra nhanh

- Unicode gán mã cho ký tự; UTF-8 mã hóa các mã đó thành byte.
- Mỗi ký tự ASCII thông dụng chiếm một byte UTF-8.
- Chữ tiếng Việt có dấu có thể chiếm nhiều byte; “một ký tự” không luôn bằng “một byte”.
- `chu.encode("utf-8")` biến chuỗi thành byte; đọc byte cần giải mã.
- Khi mở tệp văn bản, ghi rõ `encoding="utf-8"` để cách đọc và ghi nhất quán.
- Một biểu tượng nhìn như một ký tự có thể gồm nhiều mã Unicode.

Ôn [bài Unicode và UTF-8 giữ đúng chữ tiếng Việt](/bai-hoc/unicode-va-utf8/).
