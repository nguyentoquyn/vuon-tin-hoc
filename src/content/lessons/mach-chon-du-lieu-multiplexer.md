---
title: "Mạch chọn dữ liệu dùng bit điều khiển"
summary: "Dùng bit chọn để theo dõi dữ liệu qua mạch chọn hai hoặc bốn đầu vào."
grades: [9]
topic: "Logic và mạch số"
keywords: ["lớp 9","multiplexer","mạch chọn","bit điều khiển","cổng logic"]
---

## Mục tiêu

- Phân biệt đường dữ liệu với đường chọn.
- Tính đầu ra mạch chọn hai đầu vào.
- Ghép các mạch hai đầu vào để chọn một trong bốn đường.

## Một bit chọn một đường

Mạch chọn dữ liệu, hay MUX, có nhiều đầu vào và một đầu ra. Với hai đầu vào `D0`, `D1`, bit chọn `S = 0` đưa `D0` ra ngoài, còn `S = 1` đưa `D1` ra ngoài.

Biểu thức mạch là `Y = (D0 AND NOT S) OR (D1 AND S)`. Khi `S = 0`, nhánh `D1 AND S` bằng 0. Nhánh còn lại giữ giá trị của `D0`, nên đầu ra OR bằng `D0`.

## Ví dụ chọn một trong bốn cờ báo

Hai MUX đầu dùng chung `S0`. Mạch thứ nhất chọn giữa `D0` và `D1` cho ra `A`. Mạch thứ hai chọn giữa `D2` và `D3` cho ra `B`. MUX cuối dùng `S1` để chọn `A` khi bằng 0 hoặc `B` khi bằng 1.

Với `S1S0 = 10`, `S0` bằng 0 nên hai mạch đầu lấy `D0` và `D2`. `S1` bằng 1 nên mạch cuối chọn nhánh `B`, đưa `D2` ra ngoài.

## Thực hành

1. Với `D0 = 1`, `D1 = 0`, đầu ra lần lượt là gì khi `S` bằng 0 và 1?
2. Cho `(D0, D1, D2, D3) = (0, 1, 0, 1)`. Tính `Y` khi `S1S0 = 01` và khi `S1S0 = 10`.
3. Cần ít nhất bao nhiêu bit chọn để mã hóa tám lựa chọn?

### Đáp án gợi ý

1. `Y = D0 = 1` khi `S = 0` và `Y = D1 = 0` khi `S = 1`.
2. `01` chọn `D1` nên `Y = 1`. `10` chọn `D2` nên `Y = 0`.
3. Ba bit vì `2³ = 8`. Hai bit chỉ có bốn mã.

Xem [cheatsheet của bài](/cheatsheet/mach-chon-du-lieu-multiplexer/).
