---
title: "Tra nhanh – Mô phỏng sắp xếp chèn"
summary: "Giữ đoạn trái đã có thứ tự rồi chèn từng phần tử tiếp theo."
grades: [7]
topic: "Thuật toán sắp xếp"
keywords: ["lớp 7", "sắp xếp chèn", "mô phỏng", "dịch phần tử"]
lesson: "sap-xep-chen-bang-tay"
---

## Cách làm

- Xem phần tử đầu tiên là đoạn đã xếp.
- Lấy phần tử kế tiếp làm `x`.
- Dịch các số lớn hơn `x` sang phải.
- Đặt `x` vào ô trống; đoạn đã xếp dài thêm một vị trí.
- Lặp đến hết dãy.

Ví dụ: `[5, 2, 4]` → chèn `2`: `[2, 5, 4]` → chèn `4`: `[2, 4, 5]`.

## Khi truy vết

Khoanh phần trái đã xếp sau mỗi lượt. Chỉ dịch số nào lớn hơn giá trị cần chèn; không làm mất giá trị đang được giữ ở `x`.

Ôn [bài Mô phỏng sắp xếp chèn bằng tay](/bai-hoc/sap-xep-chen-bang-tay/).
