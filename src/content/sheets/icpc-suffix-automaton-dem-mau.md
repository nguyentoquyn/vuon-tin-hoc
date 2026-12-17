---
title: "Tra nhanh – Đếm số lần xuất hiện mẫu bằng suffix automaton"
summary: "Lan số vị trí kết thúc qua liên kết hậu tố để trả lời nhiều mẫu."
grades: [12]
topic: "Đếm số lần xuất hiện mẫu bằng suffix automaton"
keywords: ["lớp 12","HSG Tin học","ICPC","Chuỗi nâng cao","suffix automaton","endpos"]
lesson: "icpc-suffix-automaton-dem-mau"
---

## Tra nhanh

- Mỗi trạng thái đại diện một lớp endpos.
- Nút mới đóng góp 1.
- Clone đóng góp 0.
- Lan theo len giảm vào suffix link.
- Đi mẫu từ gốc.
- Trả 0 nếu thiếu cạnh.

Ôn [bài học](/bai-hoc/icpc-suffix-automaton-dem-mau/).
