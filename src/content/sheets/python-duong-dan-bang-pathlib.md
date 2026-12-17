---
title: "Tra nhanh – Python – Quản lý đường dẫn tệp bằng pathlib"
summary: "Ghép, kiểm tra và đọc đường dẫn tệp mà không tự đoán dấu phân cách hệ điều hành."
grades: [10]
topic: "Đường dẫn tệp di động trong Python"
keywords: ["lớp 10","Python","pathlib","đường dẫn","tệp"]
lesson: "python-duong-dan-bang-pathlib"
---

## Tra nhanh

1. Dùng Path để biểu diễn đường dẫn.
2. Ghép các phần bằng toán tử / của Path.
3. Path(__file__).parent tìm thư mục chứa tệp mã nguồn.
4. Đường dẫn tương đối phụ thuộc thư mục hiện hành của tiến trình.
5. Kiểm tra tệp có tồn tại trước khi đọc nếu đó là tình huống dự kiến.
6. Dùng read_text(encoding="utf-8") cho tệp văn bản UTF-8.

## Ví dụ

Path(__file__).parent / "data" / "scores.txt" ghép đường dẫn dữ liệu bên cạnh chương trình.

Ôn [bài Quản lý đường dẫn tệp bằng pathlib](/bai-hoc/python-duong-dan-bang-pathlib/).

