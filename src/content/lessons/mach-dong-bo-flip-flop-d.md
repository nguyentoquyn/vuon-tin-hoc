---
title: "Flip-flop D – Lưu một bit theo xung đồng hồ"
summary: "Đọc bảng thời gian và theo dõi giá trị truyền qua hai phần tử nhớ có chung xung nhịp."
grades: [11]
topic: "Logic và mạch số"
keywords: ["lớp 11","flip-flop D","xung nhịp","cạnh lên","thanh ghi","trạng thái"]
---

## Mục tiêu

- Phân biệt tín hiệu D ở đầu vào với trạng thái Q đang lưu.
- Vẽ giá trị Q theo các cạnh lên của xung.
- Theo dõi dữ liệu qua hai flip-flop dùng chung một xung nhịp.

## Lấy mẫu ở một thời điểm

Trong mô hình flip-flop D kích cạnh lên, Q nhận giá trị của D tại cạnh xung đi từ 0 lên 1. Giữa hai cạnh lên, Q giữ giá trị đã lưu dù D thay đổi. Khi ghi bảng, giả sử giá trị D ổn định quanh cạnh để mô hình lấy mẫu cho kết quả xác định.

Khi hai phần tử dùng chung xung và Q của phần tử đầu nối tới D của phần tử sau, cả hai lấy mẫu cùng lúc. Phần tử thứ hai nhận giá trị cũ của phần tử thứ nhất tại mỗi cạnh.

## Ví dụ dịch bit qua hai phần tử

Giá trị ban đầu là `Q1 = Q2 = 0`. D của phần tử đầu lần lượt bằng 1, 0, 1 tại ba cạnh lên.

| Cạnh lên | D đầu tiên | Q1 sau cạnh | Q2 sau cạnh |
| ---: | ---: | ---: | ---: |
| 1 | 1 | 1 | 0 |
| 2 | 0 | 0 | 1 |
| 3 | 1 | 1 | 0 |

Ở cạnh thứ hai, Q2 nhận giá trị 1 mà Q1 đã giữ từ cạnh thứ nhất.

## Thực hành

1. Một phần tử có Q ban đầu bằng 1. D lần lượt là 0, 1, 1 tại ba cạnh lên. Q sau từng cạnh là gì?
2. Sau cạnh thứ ba ở ví dụ, D đầu tiên bằng 0 tại cạnh thứ tư. Tính Q1, Q2 sau cạnh đó.
3. D đổi từ 0 sang 1 rồi về 0 hoàn toàn giữa hai cạnh lên. Q có đổi trong khoảng đó không?

### Đáp án gợi ý

1. `0, 1, 1`.
2. `Q1 = 0` và `Q2 = 1` vì Q1 cũ bằng 1.
3. Q giữ nguyên trong cả khoảng. Giá trị D sẽ được lấy mẫu tại cạnh lên kế tiếp.

Xem [cheatsheet của bài](/cheatsheet/mach-dong-bo-flip-flop-d/).
