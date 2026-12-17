---
title: "Tra nhanh – Bit chẵn lẻ và checksum"
summary: "Tính lại bit hoặc tổng kiểm tra để phát hiện một số lỗi dữ liệu vô tình."
grades: [11]
topic: "Biểu diễn và truyền dữ liệu: phát hiện lỗi"
keywords: ["lớp 11", "parity", "checksum", "bit", "toàn vẹn dữ liệu"]
lesson: "phat-hien-loi-du-lieu-parity"
---

## Bit chẵn lẻ chẵn

1. Đếm số bit 1 trong dữ liệu.
2. Nếu số bit 1 đã chẵn, thêm 0; nếu lẻ, thêm 1.
3. Bên nhận đếm lại; tổng lẻ cho biết có thể đã có lỗi.

Ví dụ: 1011001 có bốn số 1 → thêm 0.

- Một bit lật thường làm sai quy tắc; hai bit lật có thể không bị phát hiện.
- Checksum so sánh giá trị tính trước và sau khi truyền.
- Phát hiện lỗi không tự sửa lỗi và checksum thường không chống sửa giả mạo.

Ôn [bài Phát hiện lỗi dữ liệu bằng bit chẵn lẻ và checksum](/bai-hoc/phat-hien-loi-du-lieu-parity/).
