---
title: "Tìm XOR lớn nhất bằng cơ sở tuyến tính"
summary: "Giữ các mẫu bit độc lập để tìm XOR lớn nhất có thể tạo từ một tập con."
grades: [11]
topic: "Số học bit và tổ hợp"
keywords: ["lớp 11", "XOR", "cơ sở tuyến tính", "bit", "tập con"]
---

## Sau bài này

- Rút gọn một số bit bằng các mẫu XOR đã lưu.
- Nhận biết một giá trị có làm tăng hạng của cơ sở hay không.
- Tìm XOR lớn nhất tạo được từ một số phần tử bất kỳ.

## Khử bit từ cao xuống thấp

Với số nguyên không âm có giới hạn số bit đã chọn, lưu tối đa một mẫu cho mỗi bit cao nhất. Khi chèn x, xét từ bit cao xuống: nếu x có bit đó và đã có mẫu, XOR x với mẫu để khử bit; nếu chưa có, lưu x làm mẫu mới và dừng. Nếu x giảm về 0, nó phụ thuộc vào các mẫu cũ.

Để tìm giá trị lớn nhất, bắt đầu ans = 0. Xét các mẫu từ bit cao xuống; nếu ans XOR mẫu lớn hơn ans thì nhận giá trị mới.

Ví dụ các số 6 (0110), 10 (1010), 12 (1100) tạo cơ sở hạng 2 vì 6 XOR 10 = 12. Có 2^2 = 4 giá trị XOR khác nhau từ các tập con; giá trị lớn nhất là 12.

## Tự kiểm tra

1. Với các số 1, 2, 4, XOR lớn nhất từ một tập con là bao nhiêu?
2. Nếu chèn x mà sau khử bit nhận được 0, điều đó cho biết gì?

### Đáp án gợi ý

1. 1 XOR 2 XOR 4 = 7.
2. x được tạo từ các mẫu đã có; nó không làm tăng số chiều hay số XOR khác nhau.

## Giới hạn

Bài này xét số không âm trong một độ rộng bit cố định. Cần chọn đủ số bit để chứa mọi đầu vào và dùng kiểu số nguyên phù hợp với ngôn ngữ.

