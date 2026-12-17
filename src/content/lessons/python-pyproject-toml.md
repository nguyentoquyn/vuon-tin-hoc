---
title: "Python – Tổ chức siêu dữ liệu dự án bằng pyproject.toml"
summary: "Gom tên dự án, phiên bản Python và cấu hình công cụ vào một tệp chuẩn."
grades: [10]
topic: "Cấu trúc và cấu hình dự án Python"
keywords: ["lớp 10", "Python", "pyproject.toml", "dự án"]
---

## Sau bài này

- Nhận biết `pyproject.toml` lưu cấu hình dự án và công cụ Python.
- Đọc tên, phiên bản và phiên bản Python cần thiết của dự án.
- Hiểu tệp cấu hình không thay thế việc ghi rõ cách cài và chạy.

## Một tệp cấu hình dễ chia sẻ

Khi dự án lớn hơn một tệp, nhóm cần biết tên, phiên bản và điều kiện chạy. `pyproject.toml` là nơi chuẩn để lưu siêu dữ liệu và cấu hình của một số công cụ. Ví dụ tối thiểu:

```toml
[project]
name = "thong-ke-lop"
version = "0.1.0"
description = "Tóm tắt dữ liệu học tập giả lập"
requires-python = ">=3.10"
dependencies = []
```

Tên gói dùng dạng chữ thường và dấu gạch nối. `requires-python` giúp người cài biết phiên bản cần có. Nếu dự án dùng thư viện ngoài, hãy ghi phụ thuộc theo quy trình nhóm; không chép mã bí mật vào tệp cấu hình.

## Tự luyện

Trong ví dụ, dự án yêu cầu Python phiên bản nào trở lên?

### Đáp án gợi ý

Python 3.10 trở lên, theo `requires-python = ">=3.10"`.
