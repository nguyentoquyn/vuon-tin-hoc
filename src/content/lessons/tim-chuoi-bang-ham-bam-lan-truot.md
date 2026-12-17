---
title: "Rolling Hash – So sánh các chuỗi con"
summary: "Tính mã cho mọi đoạn văn bản để so sánh chuỗi con nhanh."
grades: [11]
topic: "Thuật toán xử lý chuỗi"
keywords: ["lớp 11", "rolling hash", "hàm băm", "chuỗi con", "so khớp"]
---

## Sau bài này

- Dựng mã tiền tố cho văn bản theo phép nhân và cộng ký tự.
- Tính mã của đoạn [l,r) trong O(1).
- Hiểu vì sao hai mã bằng nhau chưa chứng minh hai chuỗi chắc chắn bằng nhau.

## Mã tiền tố và đoạn con

Chọn cơ số B và mô-đun M. Với ký tự đã đổi thành số, tính h[i+1] = (h[i] × B + mã ký tự) mod M. Đồng thời lưu lũy thừa B^k mod M. Mã đoạn [l,r) là h[r] - h[l] × B^(r-l), lấy lại phần dư không âm theo M.

Trong chuỗi banana, đoạn [1,4) và [3,6) đều là ana nên có cùng mã. Sau tiền xử lý, có thể so sánh hai chuỗi con trong O(1) thay vì đọc từng ký tự.

Hàm băm lăn hữu ích khi tìm nhiều cặp đoạn bằng nhau hoặc tìm mẫu trong văn bản. Hai chuỗi khác nhau đôi khi va chạm và cho cùng mã; dùng hai mô-đun lớn làm xác suất va chạm thấp hơn, hoặc kiểm tra lại ký tự khi cần kết luận chắc chắn.

## Tự kiểm tra

1. Trong chuỗi banana, những vị trí nào tạo hai đoạn con ana theo quy ước nửa mở?
2. Nếu hai đoạn có mã khác nhau, chúng có thể bằng nhau không? Nếu mã bằng nhau thì sao?

### Đáp án gợi ý

1. [1,4) và [3,6).
2. Mã khác nhau chứng tỏ hai đoạn khác nhau theo cùng quy ước băm. Mã bằng nhau chỉ gợi ý khả năng bằng nhau vì có thể va chạm.

## Giới hạn

Chọn mã ký tự, cơ số, mô-đun và quy ước chỉ số nhất quán. Hàm băm không thay thế phép so sánh chính xác trong tình huống mà sai một kết quả là không chấp nhận được.

