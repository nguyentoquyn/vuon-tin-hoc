---
title: "Tìm vị trí có tổng hai phía bằng nhau"
summary: "Giữ tổng toàn dãy và tổng bên trái để tính phía phải ở mỗi vị trí trong một lượt duyệt."
grades: [9]
topic: "Tìm vị trí cân bằng nhờ tổng chạy"
keywords: ["lớp 9","tổng hai phía","chỉ số cân bằng","duyệt dãy","tổng tiền tố"]
---

## Mục tiêu

- Tính tổng bên phải mà bỏ đúng mục đang xét.
- Xác định vị trí cân bằng đầu tiên hoặc kết luận không có.

## Giải thích

Tính `tong = sum(a)` trước rồi đặt `trai = 0`. Khi đang đứng ở `i`, `trai` là tổng các mục trước `i`. Tính `phai = tong - trai - a[i]`. Nếu hai tổng bằng nhau, đã tìm được vị trí cân bằng. Nếu chưa bằng, cộng `a[i]` vào `trai` và qua vị trí kế tiếp.

Tổng của phía không có phần tử là 0. Số âm được xử lý cùng công thức. Nếu cần tất cả vị trí cân bằng, ghi ứng viên và tiếp tục thay vì dừng ở mục đầu tiên.

## Ví dụ

Với `[2, 1, 4, 3]`, tổng bằng 10. Tại chỉ số 2, phía trái có tổng 3, phần tử đang xét là 4, và phía phải có tổng `10 - 3 - 4 = 3`. Chỉ số 2 thỏa điều kiện.

## Luyện tập

1. Dãy `[2, 0, 2]` có vị trí cân bằng nào?
2. Trong dãy `[-2, 2, 9]`, vị trí cuối có thể cân bằng không? Giải thích.

### Đáp án gợi ý

1. Chỉ số 1. Hai phía đều có tổng 2.
2. Có. Bên trái có tổng `-2 + 2 = 0`, bên phải rỗng nên cũng có tổng 0. Giá trị 9 thuộc vị trí đang xét.

Xem [cheatsheet của bài](/cheatsheet/tim-vi-tri-can-bang-tong-hai-phia/).
