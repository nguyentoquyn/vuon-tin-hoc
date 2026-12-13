---
title: "Tra nhanh về cộng nhị phân và tràn số"
summary: "Nhớ quy tắc mỗi cột và cách phát hiện tràn khi cộng hai số không dấu."
grades: [10]
topic: "Biểu diễn thông tin: phép cộng nhị phân"
keywords: ["lớp 10", "cộng nhị phân", "bit", "số nhớ", "tràn số"]
lesson: "cong-nhi-phan-va-tran-so"
---

## Cộng từ phải sang trái

| Tổng hai bit và số nhớ vào | Bit viết | Số nhớ ra |
| ---: | ---: | ---: |
| 0 | 0 | 0 |
| 1 | 1 | 0 |
| 2 | 0 | 1 |
| 3 | 1 | 1 |

- Với `n` bit không dấu, giá trị lớn nhất là `2^n - 1`.
- Khi cộng hai số không dấu, số nhớ ra khỏi cột cao nhất báo tràn với độ rộng đang dùng.
- Ví dụ `1111 + 0001 = 10000`. Nếu bộ đếm chỉ ghi 4 bit bên phải thì giá trị lưu là `0000`.

Ôn [bài Cộng nhị phân và nhận biết tràn số](/bai-hoc/cong-nhi-phan-va-tran-so/).
