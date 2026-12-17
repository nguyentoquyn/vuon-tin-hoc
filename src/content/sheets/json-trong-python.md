---
title: "Tra nhanh – Lưu trạng thái bằng JSON"
summary: "Ghi và đọc dữ liệu ứng dụng từ một tệp cục bộ bằng json.dump và json.load."
grades: [10]
topic: "Lập trình cơ bản"
keywords: ["lớp 10", "JSON", "json.dump", "json.load", "lưu trạng thái"]
lesson: "json-trong-python"
---

## Ghi và đọc tệp

~~~python
import json
from pathlib import Path

path = Path("trang_thai.json")
with path.open("w", encoding="utf-8") as f:
    json.dump(state, f, ensure_ascii=False, indent=2)
with path.open("r", encoding="utf-8") as f:
    restored = json.load(f)
~~~

- dump/load làm việc với tệp đang mở.
- dumps/loads làm việc với chuỗi trong bộ nhớ.
- Dùng UTF-8 cho tiếng Việt.
- Lần chạy đầu có thể chưa có tệp; chuẩn bị trạng thái mặc định.
- JSON là văn bản thường: không lưu mật khẩu hay bí mật.

Ôn [bài Lưu trạng thái ứng dụng vào tệp JSON](/bai-hoc/json-trong-python/).
