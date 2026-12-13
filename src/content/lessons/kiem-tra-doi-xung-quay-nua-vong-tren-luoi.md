---
title: "Kiểm tra lưới giữ nguyên sau nửa vòng quay"
summary: "Ghép mỗi tọa độ với ô đối diện qua tâm lưới để kiểm tra đối xứng quay 180 độ."
grades: [9]
topic: "Ánh xạ ô qua phép quay 180 độ"
keywords: ["lớp 9","lưới","đối xứng quay","chỉ số","tọa độ"]
---

## Mục tiêu

- Tìm tọa độ đối ứng của một ô sau khi quay nửa vòng.
- Dùng một cặp ô khác giá trị để bác bỏ đối xứng quay.

## Giải thích

Lưới có `h` hàng và `w` cột, đánh số từ 0. Sau khi quay 180 độ, ô `(i, j)` chuyển tới `(h - 1 - i, w - 1 - j)`. Hàng và cột cùng đảo chiều. Lưới giữ nguyên nếu giá trị của hai ô ghép cặp luôn bằng nhau.

Kiểm mọi ô giúp cách viết dễ hiểu, dù một cặp thường được kiểm hai lần. Với lưới có cả hai chiều lẻ, ô giữa ghép với chính nó.

## Ví dụ

Lưới hai hàng `A B C` và `C B A` giữ nguyên khi quay. Ô `(0, 0)` mang `A` ghép với `(1, 2)` cũng là `A`. Ô `(0, 1)` ghép với `(1, 1)`, cả hai là `B`. Hai chữ `C` ghép với nhau ở cặp còn lại.

## Luyện tập

1. Trong lưới 4 hàng, 5 cột, ô `(1, 0)` đi đến đâu sau khi quay?
2. Lưới hai hàng `A B A` và `C B C` có đối xứng quay nửa vòng không? Nêu một phép so quyết định.

### Đáp án gợi ý

1. Đến `(2, 4)`.
2. Không. Ô `(0, 0)` chứa `A` và ô đối ứng `(1, 2)` chứa `C`.

Xem [cheatsheet của bài](/cheatsheet/kiem-tra-doi-xung-quay-nua-vong-tren-luoi/).
