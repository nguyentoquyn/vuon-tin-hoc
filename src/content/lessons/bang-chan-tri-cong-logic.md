---
title: "Đọc bảng chân trị và cổng logic"
summary: "Dùng AND, OR và NOT để biểu diễn điều kiện bằng các giá trị đúng–sai."
grades: [9]
topic: "Logic và mạch số"
keywords: ["lớp 9", "cổng logic", "bảng chân trị", "AND", "OR", "NOT", "điều kiện"]
---

## Sau bài này

- Đọc bảng chân trị của các phép AND, OR và NOT.
- Viết điều kiện nhiều phần bằng biểu thức logic.
- Kiểm tra một biểu thức với từng tổ hợp đầu vào.

## Giá trị đúng và sai thành tín hiệu

Trong mạch số, mỗi tín hiệu có thể được xem là 0 (sai/tắt) hoặc 1 (đúng/bật). **Cổng logic** nhận một hay nhiều tín hiệu rồi tạo ra tín hiệu mới. Các phép này cũng chính là những phép Boolean dùng trong điều kiện của chương trình.

| A | B | A AND B | A OR B |
| ---: | ---: | ---: | ---: |
| 0 | 0 | 0 | 0 |
| 0 | 1 | 0 | 1 |
| 1 | 0 | 0 | 1 |
| 1 | 1 | 1 | 1 |

AND chỉ cho kết quả 1 khi **cả hai** đầu vào đều là 1. OR cho kết quả 1 khi **ít nhất một** đầu vào là 1; trong tin học, OR thường là “hoặc bao gồm cả hai”. Vì vậy 1 OR 1 vẫn bằng 1.

NOT đảo tín hiệu: NOT 0 = 1, NOT 1 = 0. Có thể ghép cổng, chẳng hạn (A AND B) OR C. Dấu ngoặc cho biết phép nào cần tính trước, giống như trong biểu thức số học.

## Mô hình điều kiện mở cửa

Một cửa tự động mở khi có thẻ hợp lệ **và** không có tín hiệu báo cháy:

~~~text
mo_cua = the_hop_le AND NOT bao_chay
~~~

| Thẻ hợp lệ | Báo cháy | Mở cửa |
| ---: | ---: | ---: |
| 0 | 0 | 0 |
| 0 | 1 | 0 |
| 1 | 0 | 1 |
| 1 | 1 | 0 |

Ta có thể thay 0, 1 bằng `False`, `True` trong Python. Biểu thức tương đương là `the_hop_le and not bao_chay`. Bảng chân trị giúp kiểm tra tất cả trường hợp, kể cả một tổ hợp dễ bị bỏ quên.

## Luyện tập

Một robot phát cảnh báo nếu **nước cao** hoặc **cửa đang mở**. Gọi hai tín hiệu lần lượt là `nuoc_cao` và `cua_mo`.

1. Viết biểu thức logic cho `canh_bao`.
2. Hoàn thành kết quả khi `(nuoc_cao, cua_mo)` lần lượt là `(0,0)`, `(0,1)`, `(1,0)`, `(1,1)`.
3. Nếu đề đổi thành “nước cao và cửa đang mở cùng lúc”, cần thay phép nào?

### Đáp án gợi ý

1. `canh_bao = nuoc_cao OR cua_mo`.
2. Các kết quả lần lượt là 0, 1, 1, 1.
3. Dùng AND; chỉ tổ hợp (1,1) cho kết quả 1.
