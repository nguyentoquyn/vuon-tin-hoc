---
title: "Tra nhanh – Python – Kiểm tra kiểu tĩnh với mypy"
summary: "Dùng type hint cùng công cụ tĩnh để phát hiện một số lỗi kiểu trước khi chạy."
grades: [10]
topic: "Kiểm tra kiểu và chất lượng Python"
keywords: ["lớp 10", "mypy", "typing"]
lesson: "python-kiem-tra-kieu-mypy"
---

## Phân biệt

- Ghi kiểu cho biến: `diem: int = 10`.
- Mypy có thể báo khi biến đó được gán chuỗi: `diem = "mười"`.
- Chạy kiểm tra tệp: `python -m mypy tep.py`.
- Mypy báo trước khi chạy; chú thích không tự chặn phép gán lúc chạy.
- Bước tiếp theo: dùng type hint để mô tả tham số và kết quả của hàm.

Ôn [bài Kiểm tra kiểu tĩnh với mypy](/bai-hoc/python-kiem-tra-kieu-mypy/).
