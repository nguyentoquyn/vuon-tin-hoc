---
title: "Tra nhanh – Bit đệm trong hàng ảnh"
summary: "Nhớ quy tắc byte và cách khôi phục hàng ảnh của mô hình."
grades: [6]
topic: "Đóng gói hàng trong ảnh nhị phân"
keywords: ["lớp 6","điểm ảnh","bit đệm","hàng ảnh"]
lesson: "doc-bit-dem-o-cuoi-moi-hang-anh"
---

## Tra nhanh

- Mỗi điểm ảnh mẫu chiếm 1 bit.
- Một byte chứa 8 bit.
- Mỗi hàng bắt đầu tại byte mới theo quy ước của bài.
- Lấy số byte nhỏ nhất đủ chứa toàn bộ bit ảnh của hàng.
- Bit đệm mỗi hàng bằng `8 × số byte mỗi hàng − chiều rộng`.
- Khi vẽ, lấy đúng số bit bằng chiều rộng từ đầu mỗi hàng.

Ôn [Đọc bit đệm ở cuối hàng ảnh](/bai-hoc/doc-bit-dem-o-cuoi-moi-hang-anh/).
