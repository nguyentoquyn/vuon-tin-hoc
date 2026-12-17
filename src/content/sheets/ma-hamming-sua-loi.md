---
title: "Tra nhanh – Mã Hamming (7,4)"
summary: "Tính ba phép kiểm tra chẵn lẻ để tìm vị trí một bit bị lật."
grades: [11]
topic: "Phát hiện và sửa lỗi dữ liệu"
keywords: ["lớp 11", "Hamming", "syndrome", "sửa lỗi"]
lesson: "ma-hamming-sua-loi"
---

## Các nhóm vị trí

- `p1`: 1, 3, 5, 7.
- `p2`: 2, 3, 6, 7.
- `p4`: 4, 5, 6, 7.
- Tính XOR của từng nhóm: thu `s1`, `s2`, `s4`.
- Vị trí lỗi: `s1 + 2*s2 + 4*s4` (bit kiểm tra thấp đến cao).
- Syndrome `0`: không phát hiện lỗi; mã (7,4) sửa một lỗi bit theo giả định.

Không dùng mã sửa lỗi như biện pháp mã hóa bí mật. Ôn [bài Mã Hamming phát hiện và sửa một lỗi bit](/bai-hoc/ma-hamming-sua-loi/).
