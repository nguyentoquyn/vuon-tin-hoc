---
title: "Tính tổng hình chữ nhật bằng tổng tích lũy hai chiều"
summary: "Dùng một bảng tổng phụ để trả lời nhanh nhiều truy vấn hình chữ nhật trên lưới."
grades: [11]
topic: "Thuật toán trên lưới hai chiều"
keywords: ["lớp 11", "tổng tiền tố", "prefix sum", "lưới", "truy vấn hình chữ nhật"]
---

## Sau bài này

- Tạo bảng tổng có thêm một hàng và một cột đệm.
- Tính tổng trong hình chữ nhật bằng bốn giá trị của bảng phụ.
- Chọn quy ước nửa mở để tránh lệch chỉ số.

## Bốn góc của bảng tổng

Cho lưới H hàng, W cột. Đặt P[r][c] là tổng các ô trong vùng hàng 0 đến r-1 và cột 0 đến c-1. Hàng 0 và cột 0 của P toàn số 0. Khi đó P[r+1][c+1] = lưới[r][c] + P[r][c+1] + P[r+1][c] - P[r][c].

Với vùng nửa mở hàng [r1, r2), cột [c1, c2), tổng là P[r2][c2] - P[r1][c2] - P[r2][c1] + P[r1][c1]. Hai dải bị trừ chồng nhau ở góc trên trái nên phải cộng lại một lần.

Ví dụ lưới [[2, 1, 4], [3, 0, 5]] có bảng phụ:

    0  0  0  0
    0  2  3  7
    0  5  6 15

Tổng vùng hàng [0,2), cột [1,3) là 15 - 0 - 5 + 0 = 10, gồm các ô 1, 4, 0, 5. Tạo P mất O(HW); mỗi truy vấn sau đó mất O(1).

## Tự kiểm tra

1. Với lưới [[1,2],[3,4]], tính tổng hàng [1,2), cột [0,2).
2. Trong công thức bốn góc, vì sao phải cộng lại P[r1][c1]?

### Đáp án gợi ý

1. Tổng là 3 + 4 = 7.
2. Hai vùng bị trừ đều chứa phần giao ở góc trên trái, nên phần đó bị trừ hai lần; cộng lại một lần để loại đúng.

## Giới hạn

Nếu lưới có thay đổi sau mỗi truy vấn thì bảng tổng tĩnh không còn đúng. Khi đó cần cấu trúc hỗ trợ cập nhật hoặc xây lại bảng.

