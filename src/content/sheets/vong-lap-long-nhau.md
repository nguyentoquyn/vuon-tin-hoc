---
title: "Tra nhanh – Vòng lặp lồng nhau"
summary: "Đọc phạm vi của vòng ngoài, vòng trong và đếm số lần khối lệnh chạy."
grades: [10]
topic: "Lập trình cơ bản bằng ngôn ngữ bậc cao"
keywords: ["lớp 10", "Python", "vòng lặp lồng nhau", "range", "lưới"]
lesson: "vong-lap-long-nhau"
---

## Ghi nhớ

```python
for hang in range(1, 4):       # 1, 2, 3
    for cot in range(1, 5):    # 1, 2, 3, 4
        print(hang, cot)
```

- Vòng trong chạy hết mỗi lần vòng ngoài đổi lượt.
- Số lần chạy khối trong cùng = số lượt ngoài × số lượt trong.
- Ví dụ trên: `3 × 4 = 12` cặp tọa độ.
- Kiểm tra thụt lề để biết lệnh nằm trong vòng nào.

Ôn [bài Vòng lặp lồng nhau trên lưới](/bai-hoc/vong-lap-long-nhau/).
