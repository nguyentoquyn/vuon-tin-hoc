---
title: "Chia dãy thành k đoạn để tối thiểu hóa tổng bình phương"
summary: "Chia dãy thành đúng k đoạn liên tiếp để tối thiểu tổng bình phương tổng đoạn."
grades: [11]
topic: "Quy hoạch động trên dãy"
keywords: ['lớp 11', 'HSG', 'quy hoạch động', 'lập trình thi đấu']
---

## Mục tiêu
Chia dãy thành đúng k đoạn liên tiếp để tối thiểu tổng bình phương tổng đoạn.

## Bài toán và giả định
Dãy có n số; chia thành đúng k đoạn không rỗng liên tiếp. Chi phí đoạn [j,i) là bình phương tổng các phần tử trong đoạn. Dùng prefix sum để lấy tổng đoạn trong O(1).

## Thiết kế
dp[g][i] là chi phí nhỏ nhất chia i phần tử đầu thành đúng g đoạn. Với điểm cắt j<i: dp[g][i]=min(dp[g−1][j]+(prefix[i]−prefix[j])²), j chạy từ g−1 tới i−1. Cơ sở dp[0][0]=0; trạng thái không thể đạt là INF.

## Ví dụ từng bước
Dãy [1,2,3,4], k=2. Các điểm cắt cho chi phí 1²+9²=82, 3²+7²=58, 6²+4²=52. Tốt nhất cắt sau phần tử thứ ba: [1,2,3]|[4], chi phí 52.

## Vì sao đúng
Đoạn cuối của mọi cách chia có một điểm bắt đầu j duy nhất. Phần trước j cần tối ưu với g−1 đoạn; thử mọi j hợp lệ bao phủ mọi cách và lấy min.

## Độ phức tạp và biên
Có O(k n²) thời gian, O(kn) bộ nhớ; có thể giữ hai lớp dp. Tối ưu chia để trị chỉ dùng khi chứng minh tính đơn điệu/điều kiện chi phí phù hợp. Cần 0≤k≤n; nếu k>n hoặc có đoạn rỗng bị cấm thì trạng thái vô nghiệm phải là INF. Nếu giá trị âm, bình phương vẫn xác định nhưng tính chất tối ưu hóa nâng cao có thể đổi.

## Bài tập
1. Chia [1,1,1] thành đúng 2 đoạn với chi phí bình phương tổng tối thiểu là bao nhiêu?
2. Có thể chia 3 phần tử thành đúng 4 đoạn không rỗng không?

## Lời giải có giải thích
1. 5. Hai cách cắt cho [1]|[1,1] hoặc [1,1]|[1], mỗi cách có chi phí 1+4=5.
2. Không, vì mỗi đoạn phải chứa ít nhất một phần tử; dp[4][3] là trạng thái không thể đạt.

Xem [cheatsheet](/cheatsheet/hsg11-dp-phan-doan-day-thanh-k-nhom/).
