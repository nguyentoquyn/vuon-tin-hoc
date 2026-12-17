---
title: "Tra nhanh – Tìm tất cả vị trí"
summary: "Duyệt hết dãy và lưu chỉ số mỗi khi gặp giá trị cần tìm."
grades: [7]
topic: "Thuật toán tìm kiếm"
keywords: ["lớp 7", "tìm tất cả", "chỉ số", "duyệt dãy"]
lesson: "tim-tat-ca-vi-tri"
---

## Mẫu thuật toán

```text
vi_tri ← danh sách rỗng
duyệt mọi chỉ số i:
    nếu dãy[i] = mục_tiêu:
        thêm i vào vi_tri
```

- Phải duyệt đến cuối dãy; không dừng ở lần khớp đầu.
- Lưu `i` để trả về vị trí; lưu `dãy[i]` sẽ trả về giá trị.
- Không có kết quả → danh sách rỗng `[]`.
- Chỉ số bắt đầu từ `0` trong ví dụ Python.

Ví dụ: `[4, 9, 4, 2, 4]`, tìm `4` → `[0, 2, 4]`.

Xem [bài Tìm tất cả vị trí của một giá trị](/bai-hoc/tim-tat-ca-vi-tri/).
