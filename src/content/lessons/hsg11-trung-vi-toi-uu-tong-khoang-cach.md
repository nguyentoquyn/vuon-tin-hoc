---
title: "Vì sao trung vị làm tổng khoảng cách nhỏ nhất?"
summary: "Với các điểm trên trục, mọi trung vị tối thiểu hóa tổng khoảng cách tuyệt đối đến các điểm."
grades: [11]
topic: "Tối ưu một chiều HSG"
keywords: ["lớp 11", "HSG", "tối ưu", "trung vị"]
---

## Mục tiêu
Chứng minh và áp dụng quy tắc trung vị cho mục tiêu min_t Σ|x_i-t|, kể cả khi n chẵn và có một đoạn nghiệm tối ưu.

## Chứng minh theo đạo hàm từng đoạn
Sắp xếp x1<=...<=xn. Khi t di chuyển sang phải qua một điểm, khoảng cách tới điểm nằm bên trái tăng tốc độ 1, còn khoảng cách tới điểm bên phải giảm tốc độ 1. Nếu có ít hơn n/2 điểm bên trái, tổng còn giảm khi tăng t; nếu có hơn n/2, tổng tăng. Vì vậy mọi t nằm giữa hai phần tử giữa khi n chẵn, hoặc phần tử giữa khi n lẻ, là trung vị và tối ưu.
Một chứng minh đổi chỗ cặp cũng được: với a<=b, |a-t|+|b-t|>=b-a; khi t nằm giữa chúng, tổng đạt đúng b-a. Ghép đầu với cuối cho thấy không thể hạ cận cho mọi cặp.

## Ví dụ có lời giải
Dữ liệu 1,2,10 có trung vị 2; tổng là 1+0+8=9. Với bốn điểm 0,4,8,12, mọi t trong [4,8] tối ưu; chọn t=4 được tổng 4+0+4+8=16.

## Bài tập và lời giải
1. Tìm mọi vị trí tối ưu cho 2,5,9. Lời giải: n lẻ nên trung vị 5 là điểm tối ưu; tổng bằng 3+0+4=7.
2. Với 0,4,8,12, t=9 có tốt hơn t=4 không? Lời giải: không; tổng tại 9 là 9+5+1+3=18, lớn hơn 16 tại t=4.

Xem [cheatsheet](/cheatsheet/hsg11-trung-vi-toi-uu-tong-khoang-cach/).
