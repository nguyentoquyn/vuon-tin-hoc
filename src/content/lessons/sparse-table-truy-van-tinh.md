---
title: "Sparse table cho truy vấn cực tiểu trên dãy tĩnh"
summary: "Tiền xử lý các đoạn độ dài lũy thừa hai để trả lời truy vấn min nhanh."
grades: [11]
topic: "Cấu trúc dữ liệu truy vấn đoạn"
keywords: ["lớp 11", "sparse table", "RMQ", "truy vấn đoạn"]
---

## Sau bài này

- Xây bảng cho các đoạn có độ dài `2^k`.
- Trả lời truy vấn cực tiểu bằng hai đoạn chồng nhau.
- Nêu giới hạn: dãy không nên thay đổi sau khi tiền xử lý.

## Ghép hai đoạn lũy thừa hai

Cho dãy cố định `[7, 2, 6, 3, 5, 1]`. Truy vấn min đoạn chỉ số `[1,4]` có độ dài 4. Vì `2^2=4`, dùng một đoạn bắt đầu ở 1; với độ dài 5, ta có thể lấy hai đoạn độ dài 4 phủ hai đầu, chúng chồng lên nhau. Phép `min` có tính lũy đẳng nên phần chồng không làm sai kết quả.

```text
Tầng 0: giá trị từng ô, đoạn dài 1
Tầng 1: min hai ô liền nhau, đoạn dài 2
Tầng 2: min hai đoạn tầng 1, đoạn dài 4
Truy vấn [L, R]: k = floor(log2(R-L+1))
Kết quả = min(st[k][L], st[k][R-2^k+1])
```

Tiền xử lý tốn `O(n log n)` bộ nhớ/thời gian; truy vấn min tốn `O(1)`. Cách phủ chồng chỉ đúng cho phép toán phù hợp như min, max hoặc gcd, không áp dụng thẳng cho tổng. Nếu cần cập nhật dãy thường xuyên, hãy cân nhắc cây Fenwick hoặc cây đoạn.

## Tự luyện

Một truy vấn dài 7 phần tử dùng đoạn tiền xử lý dài bao nhiêu theo công thức trên?

### Đáp án gợi ý

`2^floor(log2 7) = 4`; lấy hai đoạn dài 4 phủ từ hai đầu.
