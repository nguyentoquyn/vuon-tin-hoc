---
title: "Tra nhanh – Python – Tạo hàm giữ trạng thái riêng bằng closure"
summary: "Dùng hàm lồng nhau và nonlocal để mỗi lần tạo có trạng thái riêng."
grades: [10]
topic: "Phạm vi biến và hàm trong Python"
keywords: ["lớp 10", "closure", "nonlocal", "hàm lồng nhau", "trạng thái"]
lesson: "python-ham-giu-trang-thai-bang-closure"
---

## Tra nhanh

- Định nghĩa hàm bên trong tại nơi có biến cần giữ.
- Trả chính đối tượng hàm để có thể gọi về sau.
- Hàm đã trả về vẫn truy cập được biến của lần tạo tương ứng.
- Khai báo `nonlocal` nếu gán lại biến ở hàm bao quanh.
- Mỗi lần gọi hàm tạo có bộ biến cục bộ riêng.
- Thử gọi xen kẽ hai hàm tạo được để kiểm tra chúng giữ trạng thái độc lập.

Ôn [bài học](/bai-hoc/python-ham-giu-trang-thai-bang-closure/).
