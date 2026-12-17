---
title: "Tra nhanh – C++17 – Chuẩn hóa phần dư âm an toàn"
summary: "Đưa phần dư về [0, mod) và không để phép nhân tràn trước modulo."
grades: [10]
topic: "C++17 · số học modulo"
keywords: ["C++17", "STL", "modulo", "remainder", "overflow"]
lesson: "cpp10-stl-modulo-am-va-tich-an-toan"
---

## Ghi nhớ
- Giả sử mod > 0.
- Tính r = a % mod.
- Nếu r < 0 thì r += mod để được [0, mod).
- Tránh cộng mod vào phần dư âm theo biểu thức có thể tràn.
- Modulo sau phép nhân không hoàn tác tràn đã xảy ra.
- Chỉ nhân trực tiếp khi tích đã được chứng minh biểu diễn được.

Ôn [bài chuẩn hóa phần dư âm an toàn](/bai-hoc/cpp10-stl-modulo-am-va-tich-an-toan/).
