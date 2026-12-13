---
title: "Lập lịch việc trên hai máy giống nhau"
summary: "List scheduling gán việc cho máy đang rảnh sớm nhất và có cận bảo đảm 3/2 lần tối ưu trên hai máy."
grades: [11]
topic: "Lập lịch tham lam HSG"
keywords: ["lớp 11", "HSG", "lập lịch", "tham lam"]
---

## Mục tiêu
Phân công các việc không ngắt được lên hai máy giống nhau, tính cận dưới makespan và chứng minh bảo đảm của quy tắc gán máy nhẹ tải.

## Mô hình và thuật toán
Mọi việc có thời lượng p_i>0, sẵn sàng từ đầu; hai máy chạy song song. List scheduling xét việc theo một thứ tự cho trước và gán việc tiếp theo vào máy có tổng tải nhỏ hơn (hòa thì chọn máy A). Khi kết thúc, makespan là tải lớn hơn. Cận dưới của mọi lịch là max(P/2,p_max), với P=Σp_i, vì hai máy chỉ xử lý tổng P và việc dài nhất không thể chia.

## Cận xấp xỉ
Gọi j là việc kết thúc cuối cùng, thời lượng p_j; trước khi nó được gán, hai máy đều có tải ít nhất t vì máy được chọn là nhẹ nhất tại thời điểm ấy. Do đó P>=2t+p_j, nên C=t+p_j <= P/2+p_j/2 <= OPT+OPT/2=1.5OPT, vì P/2<=OPT và p_j<=OPT. Đây là bảo đảm, không khẳng định lịch luôn tối ưu. Sắp xếp việc dài trước thường giúp thực tế, nhưng vẫn là heuristic.

## Ví dụ có lời giải
Thời lượng 4,3,2 theo thứ tự: 4 lên A, 3 lên B, rồi 2 lên B, tải 4 và 5. Cận dưới max(9/2,4)=4.5; với thời lượng nguyên makespan ít nhất 5. Lịch đạt 5 nên tối ưu.

## Bài tập và lời giải
1. Máy tải 7 và 3; việc tiếp theo dài 2 đi đâu? Lời giải: máy B đang nhẹ hơn, nên tải mới là 5.
2. Với thời lượng 4,4,3, list scheduling theo thứ tự đó cho makespan bao nhiêu? Lời giải: 4 lên mỗi máy; việc 3 đi một máy đang tải 4, được tải 7 và 4, nên makespan 7.

Xem [cheatsheet](/cheatsheet/hsg11-tham-lam-chia-viec-hai-may/).
