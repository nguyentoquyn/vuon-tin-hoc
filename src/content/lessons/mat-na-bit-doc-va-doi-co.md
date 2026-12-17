---
title: "Dùng bitmask để đọc và thay đổi các bit trạng thái"
summary: "Kiểm tra, bật, tắt và đảo một cờ mà giữ được các cờ khác trong cùng giá trị."
grades: [10]
topic: "Biểu diễn cờ trạng thái bằng bit"
keywords: ["lớp 10", "bitmask", "AND", "OR", "XOR", "Python"]
---

## Mục tiêu

- Tạo mặt nạ một bit từ vị trí cờ.
- Chọn phép toán bit phù hợp để đọc, bật, tắt hoặc đảo một cờ.
- Theo dõi các cờ chưa được chọn sau mỗi thao tác.

## Giải thích

Mỗi bit trong một số nguyên có thể đại diện cho một trạng thái bật hoặc tắt. Đánh số bit từ phải sang trái, bắt đầu 0. Mặt nạ `1 << k` có duy nhất bit `k` bằng 1. Dùng AND `&` với mặt nạ để đọc cờ. Dùng OR `|` để bật, AND với mặt nạ đảo `& ~` để tắt và XOR `^` để đảo.

Một cờ đang bật vẫn bật sau phép OR với mặt nạ của nó. Tương tự, tắt cờ đã tắt giữ nguyên trạng thái. XOR đổi trạng thái mỗi lần áp dụng.

## Ví dụ

Bảng điều khiển đèn có ba cờ. Bit 0 là đèn đọc, bit 1 là đèn lối đi, bit 2 là đèn quầy. Trạng thái `101` ghi đèn đọc và đèn quầy đang bật.

```python
trang_thai = 0b101
loi_di = 1 << 1
trang_thai = trang_thai | loi_di  # 111
trang_thai = trang_thai & ~(1 << 2)  # 011
print(bool(trang_thai & loi_di))  # → True
```

## Luyện tập

1. Bắt đầu ở `011`. Đảo cờ bit 0 cho mẫu nào?
2. Tại sao `trang_thai = 1 << 1` không phù hợp khi chỉ muốn bật thêm cờ bit 1?

## Đáp án gợi ý

1. XOR với `001` cho `010`.
2. Phép gán thay cả giá trị bằng `010`, làm mất các cờ khác. Dùng `trang_thai | (1 << 1)` để giữ chúng.

Xem [cheatsheet của bài](/cheatsheet/mat-na-bit-doc-va-doi-co/).
