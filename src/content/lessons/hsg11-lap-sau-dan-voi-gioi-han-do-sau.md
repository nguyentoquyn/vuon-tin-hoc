---
title: "Tìm kiếm theo giới hạn độ sâu tăng dần"
summary: "Dùng lặp DFS với giới hạn độ sâu 0,1,2,... để tìm nghiệm nông nhất trong không gian có hệ số nhánh hữu hạn."
grades: [11]
topic: "Tìm kiếm trạng thái HSG"
keywords: ["lớp 11", "HSG", "tìm kiếm", "DFS"]
---

## Mục tiêu
Mô tả iterative deepening, chứng minh nó tìm được nghiệm có độ sâu nhỏ nhất khi tồn tại, và phân biệt độ sâu với chi phí.

## Thuật toán và giả thiết
Với giới hạn L, DFS chỉ mở rộng đường đi dài tối đa L. Chạy lần lượt L=0,1,2,... và dừng ở lượt đầu có lời giải. Giả sử hệ số nhánh hữu hạn và mỗi phép mở rộng kết thúc. Mọi đường đi độ sâu d sẽ được xét đầy đủ ở lượt L=d; các lượt nhỏ hơn chưa thể tìm đường đó. Do các ngưỡng tăng từ 0, nghiệm tìm đầu tiên có độ sâu nhỏ nhất.
Bộ nhớ DFS tỉ lệ với độ sâu và đường đi hiện tại (cộng các nhánh đang giữ); các nút gần gốc được thăm lại ở nhiều lượt, nên thời gian có chi phí lặp. Nếu cạnh có chi phí khác nhau, nghiệm ít cạnh nhất không chắc rẻ nhất; khi đó cần uniform-cost search hoặc một chiến lược tối ưu chi phí.

## Ví dụ có lời giải
Cây có nhánh trái sâu 4 và nhánh phải sâu 2 chứa đích. Lượt L=0 và L=1 không thể tới đích; lượt L=2 khám phá hết các đường sâu tối đa 2 và tìm thấy nó. DFS không giới hạn duyệt nhánh trái trước có thể đi sâu 4 rồi mới thấy nghiệm nông hơn.

## Bài tập và lời giải
1. Đích nông nhất sâu 3. Các ngưỡng nào thất bại trước lần thành công? Lời giải: 0,1,2; tại ngưỡng 3, DFS xét mọi đường dài tối đa 3.
2. Cạnh A-B có phí 100, còn A-C-D có hai cạnh phí 1. Thuật toán theo độ sâu ưu tiên đường nào? Lời giải: tìm đường A-B ở độ sâu 1 trước, dù phí 100 lớn hơn phí 2 của đường sâu 2; vì vậy iterative deepening theo số cạnh không tối ưu chi phí khi trọng số khác nhau.

Xem [cheatsheet](/cheatsheet/hsg11-lap-sau-dan-voi-gioi-han-do-sau/).
