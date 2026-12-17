---
title: "Tra nhanh – Chia dãy thành k đoạn để tối thiểu hóa tổng bình phương"
summary: "Tra nhanh: Chia dãy thành đúng k đoạn liên tiếp để tối thiểu tổng bình phương tổng đoạn."
grades: [11]
topic: "Quy hoạch động trên dãy"
keywords: ['lớp 11', 'HSG', 'quy hoạch động', 'lập trình thi đấu']
lesson: "hsg11-dp-phan-doan-day-thanh-k-nhom"
---

## Tra nhanh
- Mô hình: Dãy có n số; chia thành đúng k đoạn không rỗng liên tiếp. Chi phí đoạn [j,i) là bình phương tổng các phần tử trong đoạn. Dùng prefix sum để lấy tổng đoạn trong O(1).
- Quy tắc: dp[g][i] là chi phí nhỏ nhất chia i phần tử đầu thành đúng g đoạn. Với điểm cắt j<i: dp[g][i]=min(dp[g−1][j]+(prefix[i]−prefix[j])²), j chạy từ g−1 tới i−1. Cơ sở dp[0][0]=0; trạng thái không thể đạt là INF.
- Trace: Dãy [1,2,3,4], k=2. Các điểm cắt cho chi phí 1²+9²=82, 3²+7²=58, 6²+4²=52. Tốt nhất cắt sau phần tử thứ ba: [1,2,3]|[4], chi phí 52.
- Lập luận: Đoạn cuối của mọi cách chia có một điểm bắt đầu j duy nhất. Phần trước j cần tối ưu với g−1 đoạn; thử mọi j hợp lệ bao phủ mọi cách và lấy min.
- Chi phí: Có O(k n²) thời gian, O(kn) bộ nhớ; có thể giữ hai lớp dp. Tối ưu chia để trị chỉ dùng khi chứng minh tính đơn điệu/điều kiện chi phí phù hợp.
- Biên cần kiểm: Cần 0≤k≤n; nếu k>n hoặc có đoạn rỗng bị cấm thì trạng thái vô nghiệm phải là INF. Nếu giá trị âm, bình phương vẫn xác định nhưng tính chất tối ưu hóa nâng cao có thể đổi.

Ôn [bài học](/bai-hoc/hsg11-dp-phan-doan-day-thanh-k-nhom/).
