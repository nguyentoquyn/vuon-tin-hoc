---
title: "Tra nhanh – JSON và Python"
summary: "Chuyển chuỗi JSON sang dict/list để đọc dữ liệu web và mã hóa dữ liệu gửi đi."
grades: [12]
topic: "Tạo trang web và giao tiếp trên mạng"
keywords: ["lớp 12", "JSON", "json.loads", "json.dumps", "API"]
lesson: "json-du-lieu-web-python"
---

## Chuyển đổi

```python
import json

data = json.loads(chuoi_json)                 # JSON text → Python
chuoi_json = json.dumps(data, ensure_ascii=False)  # Python → JSON text
```

| JSON | Python |
| --- | --- |
| object | `dict` |
| array | `list` |
| `true` / `false` | `True` / `False` |
| `null` | `None` |

- Kiểm tra trường và kiểu trước khi dùng dữ liệu nhận từ mạng.
- `json.loads` nhận chuỗi; `json.load` đọc từ tệp.
- JSON là dữ liệu, không phải mã để chạy.

Ôn [bài JSON trong Python](/bai-hoc/json-du-lieu-web-python/).
