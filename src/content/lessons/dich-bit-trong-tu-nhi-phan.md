---
title: "Dịch bit trong một từ có độ rộng cố định"
summary: "Theo dõi bit bị loại và bit được điền khi dịch trái hoặc dịch phải logic."
grades: [10]
topic: "Biểu diễn và tính toán với dữ liệu số"
keywords: ["lớp 10","dịch bit","độ rộng từ","dịch logic","mặt nạ bit","Python"]
---

## Mục tiêu

- Tính kết quả dịch trái và dịch phải logic trong từ 8 bit.
- Dự đoán khi nào dịch trái làm mất bit cao.
- Mô phỏng độ rộng 8 bit trong Python bằng mặt nạ.

## Vị trí và cạnh bị tràn

Dịch trái `k` vị trí đưa bit tới vị trí cao hơn, điền 0 vào các vị trí thấp và bỏ bit vượt mép cao. Dịch phải logic đưa bit về vị trí thấp hơn, điền 0 ở phía cao và bỏ bit vượt mép thấp. Với từ được đọc như số không dấu, dịch phải `k` tương đương chia lấy phần nguyên cho `2**k`. Dịch trái tương đương nhân với `2**k` rồi giữ số bit đã quy định.

## Ví dụ dịch dữ liệu 8 bit

`10110110` dịch trái 2 trước hết cho `1011011000`. Giữ 8 bit thấp thu được `11011000`. Dịch phải logic 3 trên từ ban đầu cho `00010110`. Python giữ thêm bit khi dịch trái số nguyên dương, nên cần mặt nạ `0xFF` để mô phỏng từ 8 bit.

```python
x = 0b10110110
print(f"{(x << 2) & 0xFF:08b}")  # → 11011000
print(f"{x >> 3:08b}")  # → 00010110
```

## Thực hành

1. Dịch trái 1 và dịch phải logic 2 trên `01010110`. Ghi đủ 8 bit.
2. Vì sao `10000001` dịch trái 1 thành `00000010` trong từ 8 bit?
3. Viết biểu thức giữ 8 bit thấp sau khi dịch trái `x` đi 3 vị trí.

### Đáp án gợi ý

1. Dịch trái được `10101100`. Dịch phải được `00010101`.
2. Bit cao nhất vượt vị trí 7 và bị loại. Bit ở vị trí 0 chuyển lên vị trí 1.
3. `(x << 3) & 0xFF`.

Xem [cheatsheet của bài](/cheatsheet/dich-bit-trong-tu-nhi-phan/).
