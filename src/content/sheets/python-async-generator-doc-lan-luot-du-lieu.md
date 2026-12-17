---
title: "Tra nhanh – Python – Async generator: đọc luồng dữ liệu từng phần"
summary: "Trả từng mục khi nguồn bất đồng bộ sẵn sàng."
grades: [10]
topic: "Luồng dữ liệu bất đồng bộ trong Python"
keywords: ["lớp 10","Python","async generator"]
lesson: "python-async-generator-doc-lan-luot-du-lieu"
---

## Tra nhanh
- Hàm async def có yield tạo async generator.
- Bên trong có thể await nguồn rồi yield mục.
- Dùng async for để lấy từng mục bất đồng bộ.
- Xử lý dần thay vì gom cả luồng vào danh sách.
- Cách này giảm bộ nhớ trung gian, không tăng tốc CPU tự động.
- Nếu dừng sớm, đóng generator khi nó sở hữu tài nguyên.

Ôn [bài học](/bai-hoc/python-async-generator-doc-lan-luot-du-lieu/).
