---
title: "Tra nhanh – Tìm phần tử lớn nhất"
summary: "Khởi tạo từ phần tử đầu, giữ kỷ lục qua một lượt duyệt và xử lý dãy rỗng."
grades: [9]
topic: "Giải bài toán bằng máy tính"
keywords: ["lớp 9", "giá trị lớn nhất", "duyệt dãy", "điều kiện biên"]
lesson: "tim-phan-tu-lon-nhat"
---

## Thuật toán

```text
nếu dãy rỗng: báo không có kết quả
ngược lại:
    lớn_nhất ← phần tử đầu
    với mỗi phần tử tiếp theo:
        nếu phần tử > lớn_nhất:
            lớn_nhất ← phần tử
    trả về lớn_nhất
```

- Khởi tạo từ phần tử đầu để xử lý đúng dãy toàn số âm.
- Sau mỗi bước, `lớn_nhất` là số lớn nhất đã xét.
- Một lượt duyệt cần số lần so sánh tỉ lệ với độ dài dãy.
- Quy định riêng kết quả khi dãy rỗng.

Ôn [bài Tìm phần tử lớn nhất](/bai-hoc/tim-phan-tu-lon-nhat/).
