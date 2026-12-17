---
title: "Tra nhanh – Tìm cách chuyển trạng thái với chi phí thấp nhất"
summary: "Tra nhanh: Tối thiểu chi phí lịch lựa chọn khi phải trả phí mỗi lần chuyển trạng thái."
grades: [11]
topic: "Quy hoạch động trạng thái HSG"
keywords: ['lớp 11', 'HSG', 'quy hoạch động', 'lập trình thi đấu']
lesson: "hsg11-dp-dong-tien-va-phi-chuyen-trang-thai"
---

## Tra nhanh
- Mô hình: Mỗi ngày chọn A hoặc B, có chi phí riêng. Chuyển trạng thái giữa hai ngày mất p; ở lại không mất phí. dp[i][A] là chi phí nhỏ nhất tới ngày i và kết thúc ở A.
- Quy tắc: dp[i][A]=cost[i][A]+min(dp[i−1][A],dp[i−1][B]+p). Tương tự cho B. Ngày đầu khởi tạo trực tiếp bằng chi phí A,B vì chưa có lần chuyển nào.
- Trace: Chi phí ba ngày (A,B): (3,5),(4,1),(2,6), p=2. Ngày 1 là (3,5); ngày 2 là (7,6); ngày 3 là (9,12). Min cuối 9, từ lịch A-A-A.
- Lập luận: Mọi lịch kết thúc ở trạng thái hiện tại đến từ A hoặc B hôm trước. Phí chuyển chỉ cộng khi đổi; hai trường hợp đầy đủ và min giữ lịch rẻ nhất.
- Chi phí: O(n) thời gian, O(1) bộ nhớ cho hai trạng thái. Lưu lựa chọn nếu cần khôi phục lịch.
- Biên cần kiểm: Không cộng phí ở ngày đầu. Nếu p phụ thuộc hướng A→B hay B→A, cần hai phí riêng trong từng công thức.

Ôn [bài học](/bai-hoc/hsg11-dp-dong-tien-va-phi-chuyen-trang-thai/).
