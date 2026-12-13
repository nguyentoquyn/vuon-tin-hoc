---
title: "Đếm ô âm trong lưới đã xếp giảm theo hai chiều"
summary: "Duyệt từ góc trên phải và bỏ qua nguyên phần hàng hoặc cột đã xác định được dấu."
grades: [10]
topic: "Duyệt bậc thang trong lưới đơn điệu"
keywords: ["lớp 10","thuật toán","ma trận đã xếp","số âm","duyệt bậc thang"]
---

## Mục tiêu

- Dùng tính không tăng theo hàng và cột để đếm nhiều ô một lượt.
- Xác định đúng thao tác tại ô có giá trị 0.

## Giải thích

Giả sử mỗi hàng không tăng từ trái sang phải và mỗi cột không tăng từ trên xuống. Bắt đầu ở hàng 0 và cột cuối. Nếu ô hiện tại âm, tất cả ô từ đó trở xuống trong cùng cột cũng âm. Cộng số hàng còn lại và chuyển sang trái. Nếu ô hiện tại không âm, mọi ô bên trái trên cùng hàng cũng không âm. Chuyển xuống hàng tiếp theo.

Mỗi bước thu một hàng hoặc cột của vùng chưa xét. Dừng khi đi ra ngoài vùng ấy.

## Ví dụ

Xét lưới `5 3 -1 / 3 0 -2 / 1 -1 -3`. Ô trên phải âm nên đếm 3 ô ở cột cuối. Sang cột giữa, bỏ qua hai hàng đầu có 3 và 0. Ô cuối cột giữa âm, thêm 1. Tổng là 4.

## Luyện tập

1. Lưới `3 1 / 0 -2` có bao nhiêu ô âm?
2. Nếu ô hiện tại bằng 0, nên đi theo hướng nào?

### Đáp án gợi ý

1. Một ô, là `-2`.
2. Đi xuống. Ô hiện tại và các ô bên trái trên cùng hàng đều không âm.

Xem [cheatsheet của bài](/cheatsheet/dem-o-am-trong-luoi-giam-theo-hai-chieu/).
