---
title: "Tra nhanh – Chia nguyên và phần dư trong C++17"
summary: "Dùng / và % an toàn, kể cả trường hợp kết quả chia không biểu diễn được."
grades: [10]
topic: "C++17 · Chia và phần dư"
keywords: ["C++17", "chia nguyên", "phần dư", "undefined behavior", "giới hạn số nguyên"]
lesson: "cp10-cpp17-integer-division-remainder"
---

## Tra nhanh

- Chia số nguyên có dấu làm tròn về 0.
- Khi hợp lệ, a = (a / b) × b + a % b.
- Không chia hoặc lấy dư khi b = 0.
- Chặn INT_MIN / −1 trước cả / và %.
- Phần dư âm có thể xảy ra khi a âm.
- Hai phép toán có thời gian O(1).

[Ôn bài chia nguyên và phần dư trong c++17](/bai-hoc/cp10-cpp17-integer-division-remainder/)
