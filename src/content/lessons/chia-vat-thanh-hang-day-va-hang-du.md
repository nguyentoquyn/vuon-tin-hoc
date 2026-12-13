---
title: "Xếp vật theo hàng đầy và hàng cuối"
summary: "Dùng phép chia nguyên để xác định hàng đầy, số vật ở hàng cuối và tổng số hàng cần dùng."
grades: [6]
topic: "Thương và số dư trong thuật toán bố trí"
keywords: ["lớp 6","phép chia nguyên","số dư","bố trí"]
---

## Sau bài này

- Tính số hàng đầy và số vật còn lẻ với kích thước hàng cho trước.
- Xác định khi nào cần thêm một hàng và xử lý trường hợp không có vật.

## Tách bố trí thành hai phần

Khi đặt `n` vật vào các hàng, mỗi hàng chứa tối đa `k` vật, với `k > 0`, lấy thương nguyên `q` và số dư `r` của `n` chia `k`. Có `q` hàng đầy. `r` là số vật còn lại sau khi lấp đủ các hàng đầy.

Nếu `r > 0`, dành thêm một hàng cho `r` vật. Nếu `r = 0`, dùng đúng `q` hàng. Cách này cũng áp dụng cho `n = 0`, khi cả thương và số dư đều bằng 0.

## Ví dụ

Sân trưng bày có 29 mô hình, mỗi bàn đặt tối đa 6 mô hình. `29 = 4 × 6 + 5`, nên cần 4 bàn đầy và 1 bàn đựng 5 mô hình. Kết quả là 5 bàn.

## Tự luyện

1. Xếp 42 cuốn truyện với tối đa 7 cuốn mỗi hàng. Có bao nhiêu hàng đầy và bao nhiêu hàng được dùng?
2. Nếu có 4 cuốn và giới hạn 7 cuốn mỗi hàng, kết quả thay đổi thế nào?

### Đáp án gợi ý

1. Có 6 hàng đầy, số dư 0, nên dùng 6 hàng.
2. Có 0 hàng đầy, số dư 4, nên dùng 1 hàng chứa 4 cuốn.
