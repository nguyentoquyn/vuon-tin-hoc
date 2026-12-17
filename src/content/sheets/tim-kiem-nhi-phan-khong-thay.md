---
title: "Tra nhanh – Tìm kiếm nhị phân không thấy"
summary: "Cập nhật hai biên và dừng khi khoảng tìm kiếm rỗng."
grades: [7]
topic: "Thuật toán tìm kiếm"
keywords: ["lớp 7", "tìm kiếm nhị phân", "khoảng tìm kiếm", "biên"]
lesson: "tim-kiem-nhi-phan-khong-thay"
---

## Điều kiện tiên quyết

Dãy phải được sắp xếp tăng dần. Đặt `trai = 0`, `phai = n - 1`.

## Mỗi lượt

1. Còn khoảng khi `trai ≤ phai`.
2. Tính `giua = (trai + phai) // 2`.
3. Nếu phần tử giữa là mục tiêu: tìm thấy.
4. Nếu nhỏ hơn mục tiêu: `trai = giua + 1`.
5. Nếu lớn hơn: `phai = giua - 1`.

Nếu `trai > phai`, khoảng đã rỗng nên mục tiêu không có trong dãy. Đừng dùng điều kiện `trai < phai`, vì nó bỏ sót khi chỉ còn một phần tử.

Xem [bài Tìm kiếm nhị phân khi không có kết quả](/bai-hoc/tim-kiem-nhi-phan-khong-thay/).
