---
title: "Tra nhanh – Trò chơi lấy số ở hai đầu dãy – Chiến thuật tối ưu"
summary: "Tra nhanh: Phân tích trò chơi lấy hai đầu bằng DP chênh lệch điểm."
grades: [11]
topic: "Quy hoạch động HSG"
keywords: ['lớp 11', 'HSG', 'quy hoạch động', 'lập trình thi đấu']
lesson: "hsg11-dp-tro-choi-lay-hai-dau-doan"
---

## Tra nhanh
- Mô hình: Hai người lần lượt lấy số ở đầu trái hoặc phải của dãy; cả hai chơi tối ưu. dp[l][r] là điểm người sắp đi hiện tại trừ điểm đối thủ tối đa có thể đảm bảo trên đoạn l..r.
- Quy tắc: Nếu lấy a[l], chênh lệch là a[l]−dp[l+1][r]. Nếu lấy a[r], chênh lệch là a[r]−dp[l][r−1]. Chọn max; dp[i][i]=a[i].
- Trace: Với [4,7,2], dp[4,7]=max(4−7,7−4)=3; dp[7,2]=5. Toàn dãy dp=max(4−5,2−3)=−1. Tổng 13 nên người đầu được (13−1)/2=6, người sau 7.
- Lập luận: Sau lượt đầu đối thủ tối ưu hóa chênh lệch của họ; nhìn từ người hiện tại, phần đó bị trừ khỏi số vừa lấy. Hai đầu mút bao phủ mọi nước hợp lệ.
- Chi phí: O(n²) trạng thái, O(1) mỗi trạng thái: O(n²) thời gian và bộ nhớ. Duyệt đoạn theo độ dài tăng.
- Biên cần kiểm: Giả sử điểm nguyên để đổi chênh lệch sang điểm. Với n=0 quy ước chênh lệch 0. Chỉ được lấy hai đầu mút.

Ôn [bài học](/bai-hoc/hsg11-dp-tro-choi-lay-hai-dau-doan/).
