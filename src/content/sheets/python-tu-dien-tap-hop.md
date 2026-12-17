---
title: "Tra nhanh – Từ điển và tập hợp Python"
summary: "Chọn dict để tra theo khóa, set để giữ phần tử duy nhất."
grades: [10]
topic: "Lập trình cơ bản bằng ngôn ngữ bậc cao"
keywords: ["lớp 10", "Python", "dict", "set", "khóa", "phần tử duy nhất"]
lesson: "python-tu-dien-va-tap-hop"
---

## Thao tác nhanh

```python
diem = {"An": 8}
diem["An"] = 10       # sửa
diem["Bình"] = 9      # thêm
diem.get("Chi")       # None nếu chưa có

nhan = {"hình", "văn bản", "hình"}  # chỉ còn 2 giá trị
nhan.add("âm thanh")
```

- `dict`: tra giá trị qua khóa.
- `set`: loại trùng, kiểm tra `x in tap`.
- Không truy cập set bằng chỉ số; dùng list nếu cần thứ tự.

Ôn [bài Từ điển và tập hợp](/bai-hoc/python-tu-dien-va-tap-hop/).
