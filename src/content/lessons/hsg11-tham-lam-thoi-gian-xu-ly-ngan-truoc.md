---
title: "Ưu tiên việc ngắn để giảm tổng thời gian hoàn thành"
summary: "Trên một máy và khi mọi việc sẵn sàng cùng lúc, SPT tối thiểu tổng thời điểm hoàn thành không trọng số."
grades: [11]
topic: "Lập lịch SPT HSG"
keywords: ["lớp 11", "HSG", "tham lam", "lập lịch"]
---

## Mục tiêu
Sắp việc theo thời lượng tăng dần để tối thiểu ΣC_i, đồng thời phân biệt tổng thời điểm hoàn thành với thời điểm hoàn thành cuối cùng.

## Giả thiết và chứng minh
Mọi việc không ngắt được, sẵn sàng tại thời điểm 0, một máy, mỗi việc có thời lượng p_i và trọng số bằng nhau trong mục tiêu ΣC_i. Xét hai việc kề nhau a,b với p_a>p_b. Nếu chạy a rồi b, phần đóng góp của chúng là (t+p_a)+(t+p_a+p_b); đổi thành b rồi a cho (t+p_b)+(t+p_b+p_a). Lịch mới giảm p_a-p_b. Việc trước cặp không đổi, việc sau cặp vẫn kết thúc cùng thời điểm, nên SPT sắp tăng tối ưu toàn lịch.

## Ví dụ có lời giải
Thời lượng 5 và 2. Thứ tự 2,5 cho C lần lượt 2,7, tổng 9. Thứ tự 5,2 cho C=5,7, tổng 12. Makespan cả hai đều là 7; mục tiêu cải thiện là tổng chờ/hoàn thành, không phải thời điểm kết thúc cuối.

## Bài tập và lời giải
1. Sắp thời lượng 4,1,3 và tính tổng C. Lời giải: thứ tự 1,3,4; C=1,4,8 nên tổng 13.
2. Thời lượng ngắn trước có giảm makespan không? Lời giải: không nhất thiết; nếu không có thời gian rảnh, makespan luôn bằng tổng thời lượng. Quy tắc tối ưu tổng C_i.

Xem [cheatsheet](/cheatsheet/hsg11-tham-lam-thoi-gian-xu-ly-ngan-truoc/).
