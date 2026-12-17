---
title: "Tra nhanh – Sàng Eratosthenes: bộ nhớ, biên và kết quả"
summary: "Cấp bảng đánh dấu an toàn rồi xuất danh sách số nguyên tố đến N."
grades: [10]
topic: "C++17 · Sàng và giới hạn bộ nhớ"
keywords: ["C++17", "sàng Eratosthenes", "vector", "giới hạn chỉ số", "số nguyên tố"]
lesson: "cp10-cpp17-sieve-primes"
---

## Tra nhanh

- N ≥ 2 mới cần cấp bảng đánh dấu.
- Đoạn 0..N cần N + 1 ô.
- Dùng chỉ số trong [0, N], không đọc ngoài bảng.
- Kiểm tra p ≤ N / p trước khi tạo p².
- Đánh dấu bằng vector<unsigned char>; O(N) byte.
- Hàm sàng cần trả hoặc in các số còn lại.

[Ôn bài sàng eratosthenes: bộ nhớ, biên và kết quả](/bai-hoc/cp10-cpp17-sieve-primes/)
