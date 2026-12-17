---
title: "Tra nhanh – Miller–Rabin"
summary: "Bác bỏ hợp số lớn bằng các phép lũy thừa modulo."
grades: [10]
topic: "Kiểm tra nguyên tố cho số lớn"
keywords: ["lớp 10","Miller-Rabin","modulo"]
lesson: "miller-rabin-kiem-tra-nguyen-to-lon"
---

## Tra nhanh
- Xử lý riêng n<2, n=2 và số chẵn trước.
- Viết n−1=2^s×d với d lẻ.
- Tính a^d modulo n cho từng cơ sở a.
- Gặp 1 hoặc n−1 theo quy tắc thì vòng đó qua.
- Một witness thất bại chứng minh n là hợp số.
- Bộ 7 cơ sở nêu trong bài bảo đảm dưới 2^64; ngoài miền cần thận trọng.

Ôn [bài học](/bai-hoc/miller-rabin-kiem-tra-nguyen-to-lon/).
