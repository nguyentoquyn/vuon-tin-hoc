---
title: "Tra nhanh – Python – Tổ chức siêu dữ liệu dự án bằng pyproject.toml"
summary: "Ghi tên dự án, phiên bản và yêu cầu Python trong cấu hình chuẩn."
grades: [10]
topic: "Cấu trúc và cấu hình dự án Python"
keywords: ["lớp 10", "pyproject", "TOML"]
lesson: "python-pyproject-toml"
---

## Khối project

```toml
[project]
name = "thong-ke-lop"
version = "0.1.0"
requires-python = ">=3.10"
dependencies = []
```

- `name`: tên dự án/gói.
- `version`: phiên bản dự án.
- `requires-python`: phiên bản Python tối thiểu.
- `dependencies`: thư viện ngoài dự án cần khai báo.

Ôn [bài Tổ chức siêu dữ liệu dự án bằng pyproject.toml](/bai-hoc/python-pyproject-toml/).
