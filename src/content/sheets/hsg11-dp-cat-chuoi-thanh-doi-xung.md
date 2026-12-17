---
title: "Tra nhanh – Chia chuỗi thành ít đoạn đối xứng nhất"
summary: "Tra nhanh: Chia chuỗi thành ít đoạn palindrome nhất bằng DP trên tiền tố."
grades: [11]
topic: "Quy hoạch động trên chuỗi"
keywords: ['lớp 11', 'HSG', 'quy hoạch động', 'lập trình thi đấu']
lesson: "hsg11-dp-cat-chuoi-thanh-doi-xung"
---

## Tra nhanh
- Mô hình: Cho chuỗi s độ dài n. Đoạn palindrome đọc xuôi và ngược như nhau. dp[i] là số đoạn ít nhất để chia tiền tố s[0..i−1]; dp[0]=0.
- Quy tắc: Với mỗi điểm cuối i, thử j<i. Nếu s[j..i−1] palindrome thì dp[i]=min(dp[i],dp[j]+1). Có thể tiền xử lý pal[j][i] từ pal[j+1][i−1] và hai đầu.
- Trace: Với s=aab: dp[0]=0; dp[1]=1; dp[2]=1 nhờ aa; dp[3]=2 nhờ aa|b. Các đoạn ab và aab không palindrome.
- Lập luận: Mọi cách chia tiền tố i kết thúc bằng một đoạn s[j..i−1]. Phần trước j cần ít nhất dp[j] đoạn; thử mọi j nên bao phủ đủ cách và lấy min cho nghiệm tối ưu.
- Chi phí: Tiền xử lý palindrome O(n²), DP thử mọi cặp O(n²), bộ nhớ O(n²).
- Biên cần kiểm: Chuỗi rỗng có dp[0]=0. Số lần cắt bằng số đoạn−1 khi chuỗi không rỗng. Khoảng s[j..i−1] dùng chỉ số nửa kín.

Ôn [bài học](/bai-hoc/hsg11-dp-cat-chuoi-thanh-doi-xung/).
