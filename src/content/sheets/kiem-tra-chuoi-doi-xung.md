---
title: "Tra nhanh – Kiểm tra chuỗi đối xứng bằng hai con trỏ"
summary: "Chuẩn hóa theo quy ước, rồi so ký tự đầu-cuối cho tới khi hai chỉ số gặp nhau."
grades: [9]
topic: "Giải bài toán bằng máy tính"
keywords: ["lớp 9", "chuỗi đối xứng", "casefold", "hai đầu"]
lesson: "kiem-tra-chuoi-doi-xung"
---

## Các bước

1. Chốt quy ước: có bỏ dấu câu, khoảng trắng, khác biệt hoa/thường không?
2. Chuẩn hóa đúng quy ước.
3. So s[l] với s[r]; sai một cặp thì kết luận không đối xứng.
4. Tăng l, giảm r; gặp nhau thì đối xứng.

~~~python
s = "".join(ch.casefold() for ch in cau if ch.isalnum())
~~~

casefold() xử lý chữ hoa/thường Unicode; nó không xóa dấu tiếng Việt. Ôn [bài Kiểm tra chuỗi đối xứng](/bai-hoc/kiem-tra-chuoi-doi-xung/).
