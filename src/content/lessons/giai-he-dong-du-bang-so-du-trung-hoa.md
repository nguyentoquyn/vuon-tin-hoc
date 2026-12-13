---
title: "Ghép các điều kiện đồng dư bằng định lý số dư Trung Hoa"
summary: "Tìm một số thỏa nhiều số dư khi các mô-đun đôi một nguyên tố cùng nhau."
grades: [11]
topic: "Số học trong thuật toán"
keywords: ["lớp 11", "đồng dư", "CRT", "nghịch đảo modulo", "số học"]
---

## Sau bài này

- Đọc điều kiện x ≡ a (mod m) như một lớp các số cách nhau m.
- Ghép hai điều kiện có mô-đun nguyên tố cùng nhau.
- Kiểm tra kết quả bằng cách lấy số dư lại ở từng mô-đun.

## Tạo một nghiệm chung

Nếu các mô-đun m1, m2, … đôi một nguyên tố cùng nhau, định lý số dư Trung Hoa bảo đảm có đúng một nghiệm theo modulo M = m1 × m2 × …. Với hai điều kiện, có thể liệt kê các giá trị của điều kiện đầu cho tới khi khớp điều kiện thứ hai; cách này giúp hiểu ý tưởng nhưng không hiệu quả với mô-đun lớn.

Ví dụ x ≡ 2 (mod 3), x ≡ 3 (mod 5). Các số 2 modulo 3 là 2, 5, 8, 11, 14, …; số đầu tiên có dư 3 khi chia 5 là 8. Vì hai mô-đun nguyên tố cùng nhau, mọi nghiệm là 8 + 15k.

Kiểm tra: 8 chia 3 dư 2; 8 chia 5 dư 3. Chu kỳ lặp là tích 15. Cách ghép hữu ích khi nhiều bộ đếm tuần hoàn cùng đưa ra một mốc, nhưng phải giữ rõ điều kiện các mô-đun.

## Tự kiểm tra

1. Tìm nghiệm nhỏ nhất không âm của x ≡ 1 (mod 4), x ≡ 3 (mod 5).
2. Vì sao các nghiệm của ví dụ chính lặp lại sau mỗi 15 đơn vị?

### Đáp án gợi ý

1. Các số 1 modulo 4 là 1, 5, 9, 13; 13 chia 5 dư 3. Nghiệm nhỏ nhất là 13, các nghiệm có dạng 13 + 20k.
2. Tăng thêm 15 không đổi số dư modulo 3 hoặc modulo 5 vì 15 chia hết cho cả hai.

## Giới hạn

Nếu hai mô-đun có ước chung, không thể áp dụng kết luận duy nhất theo tích. Hệ có thể vô nghiệm hoặc có nghiệm; cần kiểm tra các điều kiện tương thích trước khi ghép.

