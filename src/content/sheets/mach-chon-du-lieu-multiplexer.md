---
title: "Tra nhanh về mạch chọn dữ liệu"
summary: "Chọn đúng đầu vào theo từng bit điều khiển."
grades: [9]
topic: "Logic và mạch số"
keywords: ["lớp 9","multiplexer","mạch chọn","bit điều khiển","cổng logic"]
lesson: "mach-chon-du-lieu-multiplexer"
---

## Theo dõi mạch chọn

- **MUX** chuyển giá trị trên một đầu vào đã chọn tới đầu ra chung.
- **Bit S** chọn `D0` khi bằng 0 và `D1` khi bằng 1.
- **Biểu thức** với hai đầu vào là `(D0 AND NOT S) OR (D1 AND S)`.
- **Bốn đầu vào** có thể được nối qua ba MUX hai đầu vào.
- **S0** chọn đầu vào trong từng cặp ở tầng đầu.
- **S1** chọn cặp ở tầng cuối, nên `S1S0 = 11` đưa `D3` ra ngoài.

Ôn [bài học đầy đủ](/bai-hoc/mach-chon-du-lieu-multiplexer/).
