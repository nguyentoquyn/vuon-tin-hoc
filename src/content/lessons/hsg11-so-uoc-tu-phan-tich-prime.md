---
title: "Đếm ước dương từ số mũ nguyên tố"
summary: "Phân tích n thành các lũy thừa nguyên tố rồi nhân (e_i+1) để đếm mọi ước dương."
grades: [11]
topic: "Số học và phân tích nguyên tố HSG"
keywords: ["lớp 11", "HSG", "số học", "ước số"]
---

## Mục tiêu
Tính số lượng ước dương từ phân tích nguyên tố và giải thích vì sao mỗi số mũ tạo ra một số lựa chọn độc lập.

## Công thức và chứng minh
Viết n=∏p_i^e_i với các p_i nguyên tố đôi một khác nhau. Một ước dương d của n có dạng d=∏p_i^f_i, trong đó mỗi f_i chọn tùy ý từ 0 đến e_i. Ngược lại, mọi lựa chọn như vậy tạo đúng một ước dương. Có e_i+1 lựa chọn cho số mũ của p_i; theo quy tắc nhân, τ(n)=∏(e_i+1). Nếu n=1, tích rỗng bằng 1, đúng với ước duy nhất của 1.
Khi phân tích nguyên tố đã có, thời gian tính công thức tỉ lệ với số thừa số nguyên tố phân biệt. Tìm chính phân tích có thể tốn thêm công sức; không gộp bước phân tích với bước đếm.

## Ví dụ có lời giải
360=2^3*3^2*5^1. Số ước dương là (3+1)(2+1)(1+1)=4*3*2=24. Chẳng hạn 2^0*3^1*5^1=15 là một lựa chọn; đổi bất kỳ một số mũ trong các miền đã nêu vẫn cho một ước.

## Bài tập và lời giải
1. Đếm ước dương của 72=2^3*3^2. Lời giải: có 4 lựa chọn số mũ của 2 và 3 lựa chọn số mũ của 3, tổng cộng 4*3=12.
2. Một số có dạng p^6 với p nguyên tố có bao nhiêu ước dương? Lời giải: số mũ của p có thể là 0,1,...,6, nên có 7 ước.

Xem [cheatsheet](/cheatsheet/hsg11-so-uoc-tu-phan-tich-prime/).
