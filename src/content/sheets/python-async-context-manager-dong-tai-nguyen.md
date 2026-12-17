---
title: "Tra nhanh – Python – Async context manager: đóng tài nguyên bất đồng bộ"
summary: "Mở và đóng tài nguyên có thao tác bất đồng bộ."
grades: [10]
topic: "Vòng đời tài nguyên bất đồng bộ"
keywords: ["lớp 10","Python","async with"]
lesson: "python-async-context-manager-dong-tai-nguyen"
---

## Tra nhanh
- Dùng async with cho resource cần chờ khi mở hoặc đóng.
- __aenter__ là thao tác vào và trả giá trị cho biến sau as.
- __aexit__ là thao tác dọn khi rời khối.
- Python chờ cả hai phương thức hoàn tất.
- Trả False để lỗi trong thân khối tiếp tục được báo.
- Khi hủy, dọn dẹp được gọi nhưng vẫn phải xử lý cancellation.

Ôn [bài học](/bai-hoc/python-async-context-manager-dong-tai-nguyen/).
