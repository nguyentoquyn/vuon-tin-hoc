---
title: "Tra nhanh – Định dạng chuỗi f-string"
summary: "Chèn biến vào câu chữ và chọn cách hiển thị số."
grades: [10]
topic: "Lập trình cơ bản bằng ngôn ngữ bậc cao"
keywords: ["lớp 10", "Python", "f-string", "chuỗi", "định dạng"]
lesson: "dinh-dang-chuoi-fstring"
---

## Mẫu nhanh

```python
f"Xin chào, {ten}"
f"{diem:.2f}"     # 2 chữ số thập phân
f"{ma:04d}"       # số nguyên, rộng tối thiểu 4, đệm 0
f"{ti_le:.0%}"    # 0.6 → 60%
f"Viết {{x}}"     # in nguyên văn {x}
```

- Chữ `f` đứng trước dấu nháy.
- Biểu thức trong `{...}` được tính khi tạo chuỗi.
- Phần sau dấu hai chấm là mã định dạng.
- Phần trăm nhân giá trị với 100; chọn số chữ số theo độ chính xác cần trình bày.

Xem [bài Định dạng chuỗi bằng f-string](/bai-hoc/dinh-dang-chuoi-fstring/).

