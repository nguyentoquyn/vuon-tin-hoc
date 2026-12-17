---
title: "Tra nhanh – Python – Gọi chương trình ngoài an toàn bằng subprocess"
summary: "Gọi chương trình bằng danh sách đối số, kiểm tra kết quả và tránh shell không cần thiết."
grades: [10]
topic: "Tự động hóa an toàn trong Python"
keywords: ["lớp 10", "subprocess", "shell"]
lesson: "python-subprocess-an-toan"
---

## Lưu ý

- Ưu tiên `subprocess.run([chuong_trinh, arg1, arg2])`.
- Dùng `check=True` nếu mã lỗi cần dừng chương trình.
- Chỉ gọi chương trình/đối số đã biết và cho phép.
- Tránh `shell=True` với dữ liệu không tin cậy.
- Kiểm tra đầu ra trước khi dùng tiếp.

Ôn [bài Gọi chương trình ngoài an toàn bằng subprocess](/bai-hoc/python-subprocess-an-toan/).
