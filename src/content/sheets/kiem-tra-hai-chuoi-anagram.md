---
title: "Tra nhanh – So sánh hai chuỗi bằng tần suất"
summary: "Chuẩn hóa theo quy ước rồi so bảng đếm ký tự để nhận biết hai chuỗi cùng chữ."
grades: [9]
topic: "Giải bài toán bằng máy tính"
keywords: ["lớp 9", "anagram", "Counter", "Unicode", "chuỗi"]
lesson: "kiem-tra-hai-chuoi-anagram"
---

## Các bước

1. Quyết định có bỏ dấu cách, dấu câu và chữ hoa không.
2. Chuẩn hóa Unicode nếu cần so các dạng ký tự tương đương.
3. Tạo bảng tần suất cho mỗi chuỗi.
4. Hai chuỗi cùng chữ khi hai bảng bằng nhau.

- `collections.Counter` đếm phần tử.
- `str.casefold()` so chữ không phân biệt hoa/thường.
- Ghi rõ có giữ dấu tiếng Việt hay không.

Ôn [bài Kiểm tra hai chuỗi](/bai-hoc/kiem-tra-hai-chuoi-anagram/).
