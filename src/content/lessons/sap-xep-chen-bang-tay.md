---
title: "Mô phỏng sắp xếp chèn bằng tay"
summary: "Giữ đoạn đầu đã xếp và chèn từng số mới vào đúng vị trí trong đoạn đó."
grades: [7]
topic: "Thuật toán sắp xếp"
keywords: ["lớp 7", "sắp xếp chèn", "mô phỏng", "đoạn đã xếp", "thuật toán"]
---

## Sau bài này

- Nhận biết phần đã xếp và phần chưa xếp trong sắp xếp chèn.
- Mô phỏng được việc tìm vị trí và chèn phần tử mới.
- So sánh được ý tưởng chèn với đổi chỗ phần tử kề nhau.

## Mở rộng đoạn đã xếp

Sắp xếp chèn bắt đầu với phần tử đầu tiên, xem nó là đoạn đã xếp. Mỗi lượt lấy số tiếp theo, dịch các số lớn hơn sang phải, rồi đặt số đang chèn vào chỗ trống.

Sắp xếp `[7, 4, 5, 2]` tăng dần:

1. Đoạn đầu `[7]`. Lấy `4`, chèn trước `7` → `[4, 7, 5, 2]`.
2. Đoạn đầu `[4, 7]`. Lấy `5`, chèn giữa `4` và `7` → `[4, 5, 7, 2]`.
3. Đoạn đầu `[4, 5, 7]`. Lấy `2`, chèn vào đầu → `[2, 4, 5, 7]`.

| Lượt | Số đang chèn | Đoạn đã xếp sau lượt |
| ---: | ---: | --- |
| 1 | 4 | `[4, 7]` |
| 2 | 5 | `[4, 5, 7]` |
| 3 | 2 | `[2, 4, 5, 7]` |

## Giữ đúng thứ tự khi có số bằng nhau

Khi tìm chỗ cho số đang chèn, chỉ dịch số **lớn hơn** nó. Nếu hai số bằng nhau, không cần đổi vị trí tương đối của chúng. Điều này giúp giữ thứ tự ban đầu của các mục có cùng khóa sắp xếp.

Sắp xếp chèn dễ mô phỏng với dãy nhỏ hoặc gần có thứ tự. Với dãy dài, cách cơ bản có thể phải dịch nhiều phần tử trong mỗi lượt.

## Thực hành và tự kiểm tra

Mô phỏng `[6, 3, 4, 1]`. Sau mỗi lượt, gạch chân đoạn đã xếp và khoanh số đang chèn.

1. Trước lượt thứ hai của ví dụ, đoạn đã xếp là gì?
2. Số `5` được chèn vào đâu?
3. Vì sao không lấy phần chưa xếp làm đoạn để chèn số?

### Đáp án gợi ý

1. `[4, 7]`.
2. Giữa `4` và `7`.
3. Phần chưa xếp chưa có thứ tự; thuật toán dùng đoạn đầu đã xếp để tìm vị trí.
