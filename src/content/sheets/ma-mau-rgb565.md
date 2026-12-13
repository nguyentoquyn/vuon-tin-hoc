---
title: "Tra nhanh về RGB565"
summary: "Đọc vị trí và phạm vi của từng kênh trong từ 16 bit."
grades: [9]
topic: "Biểu diễn dữ liệu ảnh số"
keywords: ["lớp 9","RGB565","16 bit","ghép bit","kênh màu"]
lesson: "ma-mau-rgb565"
---

## Vị trí và giới hạn

- **Đỏ** nằm ở bit 15–11, nhận mức từ 0 đến 31.
- **Lục** nằm ở bit 10–5, nhận mức từ 0 đến 63.
- **Lam** nằm ở bit 4–0, nhận mức từ 0 đến 31.
- **Ghép** bằng `đỏ × 2048 + lục × 32 + lam`.
- **Tách** chuỗi đủ 16 bit thành ba nhóm 5–6–5.
- **Đổi thang** bằng cách nhân giá trị gốc với mức tối đa mới, chia 255 rồi làm tròn.
- **Giảm mức** có thể đưa các giá trị gốc khác nhau về cùng một giá trị mới.

Ôn [bài học đầy đủ](/bai-hoc/ma-mau-rgb565/).
