---
title: "Tra nhanh: Tìm dãy con đối xứng dài nhất"
summary: "Tra nhanh: Tìm dãy con đối xứng dài nhất bằng trạng thái trên đoạn chuỗi."
grades: [11]
topic: "Quy hoạch động trên chuỗi"
keywords: ['lớp 11', 'HSG', 'quy hoạch động', 'lập trình thi đấu']
lesson: "hsg11-dp-day-con-doi-xung-dai-nhat"
---

## Tra nhanh
- Mô hình: Dãy con được phép bỏ ký tự nhưng phải giữ thứ tự. dp[i][j] là độ dài palindrome dài nhất trong s[i..j], tính cả hai đầu.
- Quy tắc: Nếu s[i]=s[j], ghép chúng quanh nghiệm trong đoạn giữa: 2+dp[i+1][j−1]. Nếu khác, lấy max(dp[i+1][j],dp[i][j−1]). Đoạn rỗng dài 0, ký tự đơn dài 1.
- Trace: Với bbab, kết quả là 3: chọn b ở vị trí 1,2,4 tạo bbb hoặc vị trí 2,3,4 tạo bab. Hai đầu b trùng nên giá trị là 2+dp[2][3]=3.
- Lập luận: Một nghiệm tối ưu hoặc dùng hai đầu giống nhau, hoặc bỏ ít nhất một đầu. Hai trường hợp lần lượt nằm trong đoạn giữa hoặc một đoạn ngắn hơn; lấy max bao phủ đủ.
- Chi phí: O(n²) trạng thái, O(1) mỗi trạng thái: O(n²) thời gian và bộ nhớ. Duyệt đoạn theo độ dài tăng dần.
- Biên cần kiểm: Với i>j coi dp=0; đoạn dài 2 có phần giữa rỗng. Đây là dãy con không liên tiếp, không phải đoạn con liên tiếp.

Ôn [bài học](/bai-hoc/hsg11-dp-day-con-doi-xung-dai-nhat/).
