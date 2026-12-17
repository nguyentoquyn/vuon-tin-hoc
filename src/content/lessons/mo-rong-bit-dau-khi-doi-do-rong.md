---
title: "Mở rộng dấu cho số nguyên biểu diễn bằng mã bù hai"
summary: "Lặp bit dấu ở phía trái để cùng một giá trị có dấu được biểu diễn với nhiều bit hơn."
grades: [10]
topic: "Chuyển độ rộng của số nguyên có dấu"
keywords: ["lớp 10", "bù hai", "mở rộng dấu", "độ rộng từ", "bit dấu"]
---

## Mục tiêu

- Mở rộng một mẫu bù hai bằng cách chép bit dấu sang các vị trí mới.
- Tính cùng một giá trị trước và sau khi mở rộng.
- Nhận biết khi đệm 0 làm đổi giá trị của số âm.

## Giải thích

Khi tăng số bit của một từ bù hai, giữ các bit cũ ở phía phải. Nếu bit dấu là 0, thêm các bit 0 vào trái. Nếu bit dấu là 1, thêm các bit 1. Đây là **mở rộng dấu**.

Với mẫu rộng `n` bit có bit dấu bằng 1, giá trị có dấu là giá trị không dấu trừ `2**n`. Khi thêm các bit 1 để lên `m` bit, giá trị không dấu tăng `2**m - 2**n`, đồng thời phần bị trừ thành `2**m`. Hai thay đổi giữ nguyên giá trị có dấu.

## Ví dụ

Khi đổi `10101` từ 5 bit lên 8 bit, mẫu mới là `11110101`. Mẫu cũ có giá trị `21 − 32 = −11`, mẫu mới có giá trị `245 − 256 = −11`. Nếu thêm ba bit 0, mẫu `00010101` lại biểu diễn `21`.

## Luyện tập

1. Mở rộng `1101` từ 4 bit lên 6 bit và đọc giá trị có dấu.
2. Mở rộng `0011` từ 4 bit lên 7 bit. Hai mẫu có cùng giá trị nào?

## Đáp án gợi ý

1. Mẫu mới là `111101`, biểu diễn `61 − 64 = −3`.
2. Mẫu mới là `0000011`. Cả hai đều biểu diễn `3`.

Xem [cheatsheet của bài](/cheatsheet/mo-rong-bit-dau-khi-doi-do-rong/).
