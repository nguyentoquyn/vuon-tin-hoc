---
title: "Tra nhanh – Ma trận kề"
summary: "Đọc cạnh từ ô hàng-cột và nhớ tính đối xứng của đồ thị vô hướng."
grades: [12]
topic: "Chuyên đề lựa chọn Khoa học máy tính: đồ thị và cấu trúc dữ liệu"
keywords: ["lớp 12", "đồ thị", "ma trận kề", "danh sách kề", "cạnh"]
lesson: "ma-tran-ke-do-thi"
---

## Ghi nhớ

- Mỗi hàng và cột ứng với một đỉnh theo cùng thứ tự.
- Ô `M[i][j] = 1` nếu có cạnh, `0` nếu không có.
- Đồ thị vô hướng: `M[i][j] = M[j][i]`.
- Kiểm tra cạnh trực tiếp trong ma trận nhanh; ma trận luôn cần `n × n` ô.
- Đồ thị thưa thường tiết kiệm hơn với danh sách kề.
- Đồ thị trọng số cần quy ước rõ giá trị “không có cạnh”.

Ôn [bài Biểu diễn đồ thị bằng ma trận kề](/bai-hoc/ma-tran-ke-do-thi/).
