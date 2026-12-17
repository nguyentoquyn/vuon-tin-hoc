---
title: "Tra nhanh – Monte Carlo ước lượng pi"
summary: "Dùng tỉ lệ điểm trong một phần tư hình tròn để ước lượng số pi."
grades: [12]
topic: "Chuyên đề lựa chọn Khoa học máy tính: mô phỏng"
keywords: ["lớp 12", "Monte Carlo", "mô phỏng", "pi", "ngẫu nhiên"]
lesson: "mo-phong-monte-carlo"
---

## Quy trình

1. Lấy điểm đều trong hình vuông đơn vị.
2. Đếm điểm thỏa x² + y² <= 1.
3. Tính tỉ lệ trong_quy_tron / tổng_số_điểm.
4. Ước lượng pi bằng 4 × tỉ lệ.

Tỉ lệ diện tích phần tư hình tròn và hình vuông là pi/4. Ước lượng dao động do lấy mẫu hữu hạn; nhiều mẫu thường ổn định hơn nhưng không bảo đảm từng lượt gần hơn.

Ôn [bài Ước lượng pi bằng Monte Carlo](/bai-hoc/mo-phong-monte-carlo/).
