---
title: "Lập lịch theo hạn chót để giảm độ trễ lớn nhất"
summary: "Quy tắc EDD sắp việc theo hạn chót tăng dần và tối thiểu hóa maximum lateness trên một máy."
grades: [11]
topic: "Lập lịch EDD HSG"
keywords: ["lớp 11", "HSG", "tham lam", "lập lịch"]
---

## Mục tiêu
Áp dụng EDD (Earliest Due Date) và phân biệt lateness có dấu với tardiness không âm.

## Mô hình và thuật toán
Có các việc không ngắt được trên một máy; mọi việc sẵn sàng tại thời điểm 0, thời lượng p_i>0 và hạn d_i. Với một thứ tự, C_i là thời điểm hoàn thành. Lateness L_i=C_i-d_i có thể âm; tardiness T_i=max(0,L_i). EDD sắp d_i tăng dần. Nếu hai việc kề nhau có hạn d_a>d_b nhưng a chạy trước b, đổi chúng không làm tăng lateness lớn nhất: completion của b sớm hơn, còn a hoàn thành không muộn hơn thời điểm hoàn tất cặp cũ. Bỏ dần mọi đảo thứ tự cho lịch EDD tối ưu L_max=max L_i. Vì T_max=max(0,L_max), EDD cũng đạt giá trị tối ưu cho maximum tardiness, nhưng hai đại lượng không giống nhau: lateness có thể âm, tardiness luôn >=0.

## Ví dụ có lời giải
Việc A dài 3, hạn 8; B dài 2, hạn 4. EDD chạy B rồi A: C_B=2,L_B=-2,T_B=0; C_A=5,L_A=-3,T_A=0. Vậy L_max=-2 nhưng T_max=0. Nếu chạy A trước rồi B, L_A=-5, L_B=1 nên L_max=1,T_max=1.

## Bài tập và lời giải
1. Việc A dài 2 hạn 2; B dài 1 hạn 4. Thứ tự EDD và các lateness? Lời giải: A rồi B; completion 2,3 nên lateness 0,-1; maximum lateness 0, maximum tardiness 0.
2. Nếu một việc hoàn thành 3 đơn vị trước hạn, lateness và tardiness là gì? Lời giải: lateness -3; tardiness 0. Tardiness bỏ qua mức hoàn thành sớm.

Xem [cheatsheet](/cheatsheet/hsg11-tham-lam-han-chot-som/).
