---
title: "Tra nhanh về Base64"
summary: "Đếm nhóm byte, chọn ký tự và nhận biết phần đệm."
grades: [11]
topic: "Biểu diễn và trao đổi dữ liệu nhị phân"
keywords: ["lớp 11","Base64","byte","nhóm 6 bit","ký tự đệm","Python"]
lesson: "base64-bieu-dien-day-byte"
---

## Chia và đếm nhóm

- **Ba byte** có đúng bốn nhóm 6 bit.
- **Bảng 64 ký tự** ánh xạ mỗi nhóm sang một ký tự mã.
- **Thiếu bit cuối** thì thêm bit 0 để hoàn tất nhóm 6 bit.
- **Còn một byte** tạo hai ký tự mã và hai dấu `=`.
- **Còn hai byte** tạo ba ký tự mã và một dấu `=`.
- **Python** dùng `base64.b64encode` và `base64.b64decode` để đổi qua lại.
- **Tính bí mật** cần cơ chế bảo vệ riêng vì Base64 có thể giải mã trực tiếp.

Ôn [bài học đầy đủ](/bai-hoc/base64-bieu-dien-day-byte/).
