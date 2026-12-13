---
title: "Tra nhanh về mã Gray phản xạ"
summary: "Dùng XOR với số dịch phải để mã hóa và XOR tích lũy để giải mã."
grades: [12]
topic: "Biểu diễn và tính toán với dữ liệu nhị phân"
keywords: ["lớp 12","mã Gray","XOR","dịch bit","cảm biến vị trí","khoảng cách Hamming"]
lesson: "ma-gray-khi-doi-trang-thai"
---

## Đổi mã và đọc ngược

- **Mã Gray phản xạ** cho các giá trị liên tiếp khác nhau đúng một bit.
- **XOR** trả 1 khi hai bit khác nhau.
- **Mã hóa** bằng `b ^ (b >> 1)` với số không âm.
- **Bit cao nhất** giữ nguyên khi giải mã.
- **Các bit sau** lần lượt XOR bit Gray hiện tại với bit nhị phân liền trước.
- **Ứng dụng cảm biến** giảm số đường tín hiệu cùng đổi tại ranh giới hai vị trí.

Ôn [bài học đầy đủ](/bai-hoc/ma-gray-khi-doi-trang-thai/).
