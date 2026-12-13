---
title: "Mã Gray giúp hai trạng thái kế tiếp chỉ khác một bit"
summary: "Tạo và đọc mã Gray phản xạ để phân tích cách biểu diễn vị trí kề nhau."
grades: [12]
topic: "Biểu diễn và tính toán với dữ liệu nhị phân"
keywords: ["lớp 12","mã Gray","XOR","dịch bit","cảm biến vị trí","khoảng cách Hamming"]
---

## Mục tiêu

- So sánh số bit đổi giữa các vị trí kề nhau.
- Đổi từ số nhị phân sang mã Gray phản xạ.
- Khôi phục bit nhị phân từ mã Gray bằng XOR từ trái sang phải.

## Giữ một bit đổi mỗi bước

Trong nhị phân thường, tăng từ 3 đến 4 biến `011` thành `100` nên đổi cả ba bit. Mã Gray phản xạ sắp mã để hai vị trí liên tiếp khác nhau đúng một bit. Điều này hữu ích khi cảm biến đọc qua ranh giới giữa hai vị trí và các đường tín hiệu chuyển ở những thời điểm hơi lệch nhau.

Với số không âm `b`, mã Gray là `g = b ^ (b >> 1)`, với `^` là XOR. Để giải mã, sao chép bit Gray cao nhất thành bit nhị phân cao nhất. Mỗi bit nhị phân tiếp theo bằng XOR của bit nhị phân ngay trước và bit Gray tại vị trí đang đọc.

## Ví dụ mã hóa và giải mã vị trí 6

Vị trí 6 là `110`. Sau khi dịch phải một vị trí có `011`. XOR hai dãy cho `101`. Đọc ngược mã `101` từ trái sang phải, giữ 1 đầu tiên, rồi `1 XOR 0 = 1` và `1 XOR 1 = 0`. Kết quả trở lại `110`.

## Thực hành

1. Tính mã Gray của 4 và 5 theo độ rộng 3 bit. Khoanh bit khác nhau.
2. Giải mã Gray `1011` thành nhị phân và đọc số thập phân.
3. Một cảm biến dùng mã Gray nhưng tín hiệu bị nhiễu hoàn toàn ở một vị trí. Tính chất đổi một bit có giúp kết luận chắc chắn vị trí thật không?

### Đáp án gợi ý

1. `100 XOR 010 = 110` cho 4. `101 XOR 010 = 111` cho 5. Bit thấp nhất khác nhau.
2. Các bit lần lượt là 1, 1, 0, 1. `1101` bằng 13.
3. Tính chất này áp dụng cho việc đi giữa hai vị trí kề nhau. Để kiểm soát nhiễu tín hiệu nói chung cần cơ chế kiểm tra hoặc đo bổ sung.

Xem [cheatsheet của bài](/cheatsheet/ma-gray-khi-doi-trang-thai/).
