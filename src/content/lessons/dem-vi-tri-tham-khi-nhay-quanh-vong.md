---
title: "Đếm vị trí đi qua khi nhảy đều quanh một vòng"
summary: "Tìm các vị trí thực sự xuất hiện từ chỉ số ban đầu và giải thích vai trò của ước chung."
grades: [9]
topic: "Quỹ đạo bước đều trên vòng chỉ số"
keywords: ["lớp 9","thuật toán","chỉ số vòng","phép chia dư","ước chung lớn nhất"]
---

## Mục tiêu

- Mô phỏng phép nhảy vòng với cập nhật chỉ số bằng chia dư.
- Tính số vị trí khác nhau được thăm trước khi quay về đầu.

## Giải thích

Đánh số `n` vị trí từ 0 đến `n - 1`. Mỗi bước cập nhật `i = (i + buoc) % n`. Từ vị trí đầu, ghi một vị trí ở mỗi lượt cho đến ngay trước lúc gặp lại vị trí đầu. Sau `k` bước, độ dời bằng `k * buoc` theo vòng. Quay về đầu khi độ dời chia hết cho `n`. Số bước dương nhỏ nhất thỏa là `n // UCLN(n, buoc)`.

Công thức cũng cho số vị trí khác nhau, vì lặp một vị trí nào sớm hơn sẽ tạo chênh lệch bước nhỏ hơn đã đủ quay trọn vòng. Với `buoc = 0`, chỉ vị trí gốc được thăm.

## Ví dụ

Có tám ô và bước là 6. Bắt đầu ở 1, đường đi là `1 → 7 → 5 → 3 → 1`. Ta giữ bốn mục đầu trước lần quay lại. Công thức cho `8 // UCLN(8, 6) = 4`.

## Luyện tập

1. Trên vòng 6 ô, đi bước 2 từ ô 0. Liệt kê các ô được thăm trước khi lặp lại.
2. Vòng 7 ô và bước 3 đi qua bao nhiêu ô trước khi trở về đầu?

### Đáp án gợi ý

1. Các ô là `0, 2, 4`. Bước kế tiếp trở về 0.
2. Cả 7 ô, vì 7 và 3 có ước chung lớn nhất là 1.

Xem [cheatsheet của bài](/cheatsheet/dem-vi-tri-tham-khi-nhay-quanh-vong/).
