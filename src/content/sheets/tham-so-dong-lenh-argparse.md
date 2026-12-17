---
title: "Tra nhanh – Tham số dòng lệnh với argparse"
summary: "Định nghĩa tham số bắt buộc, tùy chọn, kiểu và trợ giúp cho script Python."
grades: [10]
topic: "Lập trình cơ bản"
keywords: ["lớp 10", "argparse", "CLI", "tham số", "Python"]
lesson: "tham-so-dong-lenh-argparse"
---

## Mẫu dùng nhanh

```python
import argparse

parser = argparse.ArgumentParser(description="Mô tả chương trình")
parser.add_argument("ten", help="tham số bắt buộc")
parser.add_argument("--so-lan", type=int, default=1)
args = parser.parse_args()
```

- Tham số không có tiền tố thường là bắt buộc.
- `--tuy-chon` thường là tùy chọn.
- `type=int` chuyển đổi kiểu; `default` đặt giá trị mặc định.
- `--help` tự sinh hướng dẫn sử dụng.
- Kiểm tra riêng các quy tắc như số lần phải lớn hơn 0.

Ôn [bài argparse](/bai-hoc/tham-so-dong-lenh-argparse/).
