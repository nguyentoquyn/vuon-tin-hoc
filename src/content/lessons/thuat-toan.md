---
title: "Viết thuật toán bằng lời và sơ đồ khối"
summary: "Mô tả một cách giải bằng các bước, điều kiện và vòng lặp trước khi viết chương trình."
grades: [6]
topic: "Thuật toán và biểu diễn thuật toán"
keywords: ["lớp 6", "thuật toán", "sơ đồ khối", "tuần tự", "lặp"]
---

## Sau bài này

- Giải thích được thuật toán là dãy hữu hạn các bước giải một nhiệm vụ.
- Phân loại được dữ liệu vào, xử lí và kết quả ra trong ví dụ.
- Đọc được sơ đồ khối có thao tác và nhánh điều kiện.

## Từ nhiệm vụ đến thuật toán

Một thuật toán cần đủ rõ để người khác thực hiện, giải đúng yêu cầu và kết thúc sau hữu hạn bước. Có thể mô tả bằng lời, liệt kê hoặc sơ đồ khối. Chương trình là cách diễn đạt thuật toán bằng ngôn ngữ mà máy tính thực thi được.

Xét nhiệm vụ tìm số lớn hơn trong hai số `a` và `b`:

```text
Đầu vào: a, b
Nếu a >= b thì
    Đầu ra: a
Ngược lại
    Đầu ra: b
```

Với `a = 6`, `b = 9`, điều kiện sai nên kết quả là `9`. Với `a = 9`, `b = 9`, điều kiện đúng và kết quả là `a`, cũng bằng `9`. Dấu `>=` giúp bao gồm trường hợp hai số bằng nhau.

Ở mức sơ đồ khối, có thể đọc đường đi như sau:

```text
Bắt đầu → Nhập a, b → a >= b?
                         ├─ Đúng → Xuất a ─┐
                         └─ Sai  → Xuất b ─┴→ Kết thúc
```

Trong sơ đồ thường dùng, hình bầu dục biểu thị bắt đầu/kết thúc, hình bình hành biểu thị nhập/xuất, hình chữ nhật biểu thị xử lí, hình thoi biểu thị quyết định. Mũi tên cho biết hướng đi. Hai nhánh của hình thoi cần được ghi rõ đúng/sai.

## Tách dữ liệu vào, xử lí và kết quả

Với bài toán tính tổng ba số:

- **Đầu vào:** ba số `a`, `b`, `c`.
- **Xử lí:** tính `tong = a + b + c`.
- **Đầu ra:** giá trị `tong`.

Vì luôn có đúng ba số, ta có thể viết ba phép cộng trực tiếp; chưa cần vòng lặp. Nếu số lượng số chưa biết trước, một cách lặp qua danh sách có thể phù hợp hơn.

## Thực hành: kiểm tra số chẵn

Viết thuật toán nhận một số nguyên và thông báo số đó chẵn hay lẻ. Ghi rõ đầu vào và kết quả. Quy tắc cần dùng là số chia hết cho 2 có số dư 0.

Thử với `8`, `5` và `0`. Số `0` là ca kiểm tra hữu ích vì nó thường bị bỏ quên nhưng vẫn là số chẵn.

## Tự kiểm tra

1. Vì sao thuật toán cần có điểm kết thúc?
2. Điều kiện trong ví dụ tìm số lớn hơn là gì?
3. Thuật toán cộng đúng ba số có bắt buộc cần vòng lặp không?

### Đáp án gợi ý

1. Để nhiệm vụ không chạy mãi và người dùng biết khi nào có kết quả.
2. `a >= b`.
3. Không. Có thể cộng ba số trực tiếp; vòng lặp hữu ích hơn khi số phần tử có thể thay đổi.
