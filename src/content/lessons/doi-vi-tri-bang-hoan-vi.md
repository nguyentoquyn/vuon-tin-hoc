---
title: "Đổi vị trí theo hoán vị và khôi phục thứ tự"
summary: "Mô tả cách đặt các thẻ vào vị trí mới, kiểm tra ánh xạ và tạo quy tắc đổi ngược."
grades: [9]
topic: "Giải bài toán bằng máy tính"
keywords: ["lớp 9","hoán vị","ánh xạ","chỉ số","hoán vị nghịch đảo"]
---

## Mục tiêu

- Đọc danh sách vị trí đích theo một quy ước nhất quán.
- Kiểm tra một ánh xạ có dùng đúng một lần mỗi vị trí hay không.
- Lập ánh xạ ngược để khôi phục thứ tự ban đầu.

## Mỗi thẻ có đúng một chỗ

Đánh số vị trí từ 0 đến `n - 1`. Ta quy ước `p[i]` là vị trí mới của thẻ đang ở vị trí `i`. Để `p` là một hoán vị, mỗi số từ 0 đến `n - 1` phải xuất hiện đúng một lần. Nếu hai thẻ cùng đích thì một chỗ bị trùng, và ít nhất một chỗ bị bỏ trống.

Khi biết `p[i] = j`, việc đảo ngược đưa thẻ ở vị trí `j` trở lại vị trí `i`. Ghi `q[j] = i` để tạo quy tắc ngược.

## Ví dụ xếp lại bốn thẻ

Dãy `[A, B, C, D]` dùng `p = [2, 0, 3, 1]`. Thẻ A đưa đến chỗ 2, B đến 0, C đến 3 và D đến 1. Dãy mới là `[B, D, A, C]`. Ánh xạ ngược `q = [1, 3, 0, 2]` đưa B từ chỗ 0 về 1 và làm tương tự với các thẻ còn lại.

## Thực hành

1. Với `[M, N, P]` và `p = [1, 2, 0]`, tìm dãy mới và quy tắc ngược.
2. Vì sao `[2, 2, 0]` không phải hoán vị của ba vị trí?
3. Muốn giữ nguyên thứ tự năm thẻ thì `p` có giá trị nào?

### Đáp án gợi ý

1. Dãy mới `[P, M, N]`. Quy tắc ngược `[2, 0, 1]`.
2. Vị trí 2 nhận hai thẻ, còn vị trí 1 bỏ trống.
3. `[0, 1, 2, 3, 4]` giữ mỗi thẻ ở đúng chỗ gốc.

Xem [cheatsheet của bài](/cheatsheet/doi-vi-tri-bang-hoan-vi/).
