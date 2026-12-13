---
title: "Tối thiểu chi phí khi chuyển giữa các trạng thái"
summary: "Tối thiểu chi phí lịch lựa chọn khi phải trả phí mỗi lần chuyển trạng thái."
grades: [11]
topic: "Quy hoạch động trạng thái HSG"
keywords: ['lớp 11', 'HSG', 'quy hoạch động', 'lập trình thi đấu']
---

## Mục tiêu
Tối thiểu chi phí lịch lựa chọn khi phải trả phí mỗi lần chuyển trạng thái.

## Bài toán và giả định
Mỗi ngày chọn A hoặc B, có chi phí riêng. Chuyển trạng thái giữa hai ngày mất p; ở lại không mất phí. dp[i][A] là chi phí nhỏ nhất tới ngày i và kết thúc ở A.

## Thiết kế
dp[i][A]=cost[i][A]+min(dp[i−1][A],dp[i−1][B]+p). Tương tự cho B. Ngày đầu khởi tạo trực tiếp bằng chi phí A,B vì chưa có lần chuyển nào.

## Ví dụ từng bước
Chi phí ba ngày (A,B): (3,5),(4,1),(2,6), p=2. Ngày 1 là (3,5); ngày 2 là (7,6); ngày 3 là (9,12). Min cuối 9, từ lịch A-A-A.

## Vì sao đúng
Mọi lịch kết thúc ở trạng thái hiện tại đến từ A hoặc B hôm trước. Phí chuyển chỉ cộng khi đổi; hai trường hợp đầy đủ và min giữ lịch rẻ nhất.

## Độ phức tạp và biên
O(n) thời gian, O(1) bộ nhớ cho hai trạng thái. Lưu lựa chọn nếu cần khôi phục lịch. Không cộng phí ở ngày đầu. Nếu p phụ thuộc hướng A→B hay B→A, cần hai phí riêng trong từng công thức.

## Bài tập
1. Với dữ liệu ví dụ, chi phí tối thiểu là bao nhiêu?
2. Nếu ngày đầu chọn B, chi phí khởi tạo và phí chuyển là bao nhiêu?

## Lời giải có giải thích
1. 9, chọn A cả ba ngày với chi phí 3+4+2.
2. Chi phí là 5; phí chuyển bằng 0 vì chưa có ngày trước.

Xem [cheatsheet](/cheatsheet/hsg11-dp-dong-tien-va-phi-chuyen-trang-thai/).
