---
title: "Tính tích của các phần tử ngoài một vị trí"
summary: "Kết hợp tích các mục bên trái và bên phải để giữ được kết quả khi dãy có số 0."
grades: [9]
topic: "Tích hai phía quanh một vị trí"
keywords: ["lớp 9","tích bên trái","tích bên phải","dãy","số 0"]
---

## Mục tiêu

- Lập hai dãy tích cho các vị trí trong dãy ban đầu.
- Giải thích cách quy trình xử lý số 0.

## Giải thích

Gọi `trai[i]` là tích các mục đứng trước `i`, và `phai[i]` là tích các mục đứng sau `i`. Đi từ trái sang phải với biến tích ban đầu bằng 1. Tại mỗi mục, ghi tích đang có rồi mới nhân thêm mục hiện tại. Đi từ phải sang trái để ghi tích phía bên kia theo cùng cách. Với mỗi vị trí, kết quả là `trai[i] * phai[i]`.

Tích của phía rỗng lấy bằng 1. Cách tính dùng phép nhân, nên vẫn làm việc với dãy có số 0.

## Ví dụ

Với `[2, 0, 3, 4]`, dãy tích bên trái là `[1, 2, 0, 0]` và dãy tích bên phải là `[0, 12, 4, 1]`. Kết quả là `[0, 24, 0, 0]`. Khi bỏ vị trí chứa số 0, ba mục còn lại có tích 24.

## Luyện tập

1. Tìm kết quả ở từng vị trí của `[2, 3, 5]`.
2. Nếu dãy có hai số 0, kết quả tại vị trí một số 0 sẽ ra sao?

### Đáp án gợi ý

1. `[15, 10, 6]`.
2. Bằng 0 vì bên ngoài vị trí đó còn ít nhất một số 0 khác.

Xem [cheatsheet của bài](/cheatsheet/tich-cac-phan-tu-tru-vi-tri-hien-tai/).
