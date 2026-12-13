---
title: "Tra nhanh · Thu gom bộ nhớ khi các đối tượng tham chiếu lẫn nhau"
summary: "Ôn các bước và điểm cần kiểm tra về quản lý bộ nhớ tự động."
grades: [11]
topic: "Quản lý bộ nhớ tự động"
keywords: ["lớp 11", "garbage collection", "đếm tham chiếu", "truy vết", "bộ nhớ"]
lesson: "thu-gom-rac-va-chu-trinh-tham-chieu"
---

## Tra nhanh

- Đếm tham chiếu thu hồi khi số tham chiếu về 0.
- Chu trình tham chiếu có thể giữ số đếm khác 0.
- Truy vết đánh dấu từ các gốc đang hoạt động.
- Đối tượng không reachable có thể được thu hồi.
- Chiến lược khác nhau theo ngôn ngữ và runtime.
- Tệp, socket và khóa vẫn cần quản lý vòng đời riêng.

Ôn [bài học](/bai-hoc/thu-gom-rac-va-chu-trinh-tham-chieu/).

