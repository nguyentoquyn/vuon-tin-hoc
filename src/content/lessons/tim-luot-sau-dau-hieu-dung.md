---
title: "Dừng đọc sau khi gặp dấu kết thúc"
summary: "Dùng một kí hiệu dành riêng để kết thúc chuỗi lệnh hoặc số liệu có độ dài thay đổi."
grades: [6]
topic: "Dấu kết thúc trong thuật toán đọc dãy"
keywords: ["lớp 6","dấu dừng","vòng lặp","chuỗi lệnh"]
---

## Sau bài này

- Chọn được kí hiệu dừng nằm ngoài tập giá trị hợp lệ của một bài toán.
- Đọc dãy đến dấu dừng và xử lý khi phiếu kết thúc mà thiếu dấu.

## Tín hiệu kết thúc nằm trong dãy

Một số phiếu có chỗ trống đủ nhiều để dùng cho các dãy dài ngắn khác nhau. Người ghi có thể đặt một **dấu kết thúc** ngay sau mục cuối cần xử lí. Người đọc lấy từng mục theo thứ tự. Nếu mục là dấu kết thúc, dừng trước khi đưa mục đó vào phép tính.

Dấu kết thúc cần khác mọi giá trị bình thường. Khi đầu vào là số điểm từ 0 đến 10, có thể dùng chữ `HẾT`. Nếu phiếu bắt buộc có dấu kết thúc mà đã đọc đến cuối phiếu, ghi báo cáo thiếu dấu. Cách làm đó giúp người nhận phát hiện phiếu có thể đã bị cắt ngắn.

## Ví dụ

Phiếu đếm nhịp vỗ ghi `3, 0, 4, HẾT, 2, 6`. Chỉ cộng ba mục đầu. Tổng là 7, số lượt là 3. Số `0` biểu thị một lượt nghỉ và vẫn thuộc dãy.

## Tự luyện

1. Tính số mục và tổng của `0, 5, 2, HẾT, 1` trước dấu dừng.
2. Một trò có thể nhận mọi số nguyên. Chọn `-1` làm dấu dừng có ổn không? Đề xuất một dấu khác.

### Đáp án gợi ý

1. Có 3 mục, tổng 7. Số 1 nằm sau dấu dừng.
2. `-1` là một số nguyên hợp lệ, nên dành riêng một kí hiệu chữ như `HẾT` làm dấu dừng.
