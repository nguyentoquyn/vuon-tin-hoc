---
title: "Tra nhanh – Khai báo kiểu dữ liệu với Protocol và Generic trong Python"
summary: "Mô tả hành vi bằng Protocol và giữ kiểu cụ thể bằng TypeVar."
grades: [11]
topic: "Thiết kế hợp đồng kiểu trong Python"
keywords: ["lớp 11", "Protocol", "Generic", "TypeVar"]
lesson: "python-static-type-checker"
---

## Nhớ nhanh

- `Protocol`: mô tả thuộc tính/phương thức mà đối tượng cần có.
- Kiểu cấu trúc: không cần kế thừa lớp cha cụ thể nếu hành vi phù hợp.
- `TypeVar`: giữ mối liên hệ giữa kiểu đầu vào và kiểu trả về.
- Dùng mypy/pyright để kiểm tra tĩnh; vẫn cần kiểm tra dữ liệu và logic.

Ôn [bài Mô tả hợp đồng kiểu với Protocol và Generic](/bai-hoc/python-static-type-checker/).
