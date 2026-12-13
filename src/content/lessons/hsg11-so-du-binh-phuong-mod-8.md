---
title: "Lọc số chính phương bằng số dư modulo 8"
summary: "Một số chính phương chỉ có thể dư 0, 1 hoặc 4 khi chia cho 8; đây là điều kiện loại trừ chứ không là tiêu chuẩn đủ."
grades: [11]
topic: "Số học modulo HSG"
keywords: ["lớp 11", "HSG", "số học", "modulo"]
---

## Mục tiêu
Tìm các phần dư bình phương modulo 8 và sử dụng chúng làm bộ lọc cần, đồng thời tránh kết luận ngược quá mạnh.

## Chứng minh
Nếu x lẻ, viết x=2k+1. Khi bình phương, x²=4k(k+1)+1; một trong k,k+1 chẵn nên 4k(k+1) chia hết cho 8, do đó x²≡1 (mod 8). Nếu x chẵn, x=2k nên x²=4k². Khi k chẵn, bình phương chia hết cho 16 nên dư 0 mod 8; khi k lẻ, k² lẻ nên 4k²≡4 mod 8. Vậy bình phương chỉ có dư 0,1,4.
Ba dư đều xảy ra: 0² dư 0, 1² dư 1, 2² dư 4. Nhưng một số dư nằm trong {0,1,4} chưa đủ để khẳng định số đó là bình phương.

## Ví dụ có lời giải
Số 2027 tận cùng 7 nên là số lẻ; nếu là chính phương, dư modulo 8 phải bằng 1. Thật vậy, 2027≡3 (mod 8), nên loại ngay khả năng là bình phương. Ngược lại, 2025≡1 (mod 8) qua kiểm tra này nhưng 2025=45² mới là bước chứng minh bình phương.

## Bài tập và lời giải
1. Một số dư 6 modulo 8 có thể là chính phương không? Lời giải: không; 6 không thuộc tập dư 0,1,4.
2. Số 17 dư 1 modulo 8. Chỉ từ đó kết luận 17 là bình phương được không? Lời giải: không; 17 nằm trong lớp dư cần nhưng không phải bình phương nguyên vì 4²<17<5².

Xem [cheatsheet](/cheatsheet/hsg11-so-du-binh-phuong-mod-8/).
