---
title: "Lập lịch làm việc với hai ngày nghỉ bắt buộc"
summary: "Tối đa điểm lịch việc khi sau mỗi ngày làm cần hai ngày nghỉ."
grades: [11]
topic: "Quy hoạch động lập lịch HSG"
keywords: ['lớp 11', 'HSG', 'quy hoạch động', 'lập lịch', 'thời gian nghỉ']
---

## Mục tiêu
Tối đa điểm lịch việc khi sau mỗi ngày làm cần hai ngày nghỉ.

## Bài toán và giả định
Có n ngày, reward[i] là điểm nếu làm ngày i. Sau một ngày làm phải nghỉ ít nhất hai ngày liên tiếp trước lần làm tiếp theo. dp[i] là điểm tối đa trong i ngày đầu; có thể nghỉ hết.

## Thiết kế
Nghỉ ngày i được dp[i−1]. Làm ngày i buộc ngày i−1 và i−2 nghỉ, nên cộng reward[i] với dp[max(0,i−3)]. Truy hồi dp[i]=max(dp[i−1],reward[i]+dp[max(0,i−3)]), dp[0]=0.

## Ví dụ từng bước
Điểm [5,1,10,1,7]: dp1=5,dp2=5,dp3=10,dp4=10,dp5=max(10,7+dp2=12)=12. Làm ngày 1 và 5 đạt 12; giữa chúng có ít nhất hai ngày nghỉ.

## Vì sao đúng
Mọi lịch hoặc nghỉ ngày i, hoặc làm ngày i. Nếu làm thì hai ngày trước bắt buộc nghỉ, nên phần lịch còn lại chỉ dùng i−3 ngày đầu; lấy max giữa hai nhóm phủ mọi lịch.

## Độ phức tạp và biên
O(n) thời gian, O(n) bộ nhớ; lưu quyết định để truy vết. Có thể nén trạng thái nếu chỉ cần giá trị. Cho phép nghỉ toàn bộ nên dp[0]=0. Hai ngày nghỉ yêu cầu ngày làm liên tiếp cách nhau ít nhất 3 chỉ số; với một ngày nghỉ cần công thức khác.

## Bài tập
1. Tổng điểm lớn nhất của [5,1,10,1,7] là bao nhiêu?
2. Nếu quy định chỉ cần một ngày nghỉ giữa hai lần làm, dùng cùng công thức không?

## Lời giải có giải thích
1. 12, làm ngày 1 và 5; có ba ngày không làm ở giữa nên thỏa hai ngày nghỉ.
2. Không. Khi đó lựa chọn ngày i phụ thuộc dp[i−2], nên phải đổi chuyển trạng thái.

Xem [cheatsheet](/cheatsheet/hsg11-dp-lich-viec-co-thoi-gian-nghi/).
