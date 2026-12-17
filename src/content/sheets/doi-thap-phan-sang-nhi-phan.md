---
title: "Tra nhanh – Đổi số sang nhị phân"
summary: "Chia liên tiếp cho 2, ghi số dư rồi đọc chúng theo chiều ngược lại."
grades: [6]
topic: "Thuật toán và cách biểu diễn"
keywords: ["lớp 6", "nhị phân", "phép chia lấy dư", "bit"]
lesson: "doi-thap-phan-sang-nhi-phan"
---

## Quy trình

1. Nếu số là 0, kết quả là `0`.
2. Chia số cho 2, lưu số dư `0` hoặc `1`.
3. Tiếp tục với thương nguyên cho đến khi thương bằng 0.
4. Đảo thứ tự các số dư để có dạng nhị phân.

Ví dụ `13`: dư tìm được là `1, 0, 1, 1`; đọc ngược thành `1101₂`.

**Giá trị vị trí:** từ phải sang trái là `1, 2, 4, 8, ...`.

Ôn [bài Đổi số sang nhị phân](/bai-hoc/doi-thap-phan-sang-nhi-phan/).
