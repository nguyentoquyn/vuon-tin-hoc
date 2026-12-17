---
title: "Tra nhanh – Đếm cách đổi tiền không phân biệt thứ tự các đồng xu"
summary: "Tra nhanh: Đếm cách tạo tổng bằng mệnh giá xu mà không tính thứ tự sử dụng."
grades: [11]
topic: "Quy hoạch động HSG"
keywords: ['lớp 11', 'HSG', 'quy hoạch động', 'lập trình thi đấu']
lesson: "hsg11-dp-dem-cach-doi-tien-khong-xet-thu-tu"
---

## Tra nhanh
- Mô hình: Mỗi mệnh giá được dùng không giới hạn; hai cách chỉ khác thứ tự xu được xem là một cách. dp[s] là số tổ hợp tạo tổng s từ các mệnh giá đã xét.
- Quy tắc: Khởi tạo dp[0]=1. Duyệt mệnh giá v bên ngoài; với mỗi v, duyệt s tăng từ v tới T và cộng dp[s−v] vào dp[s]. Vòng xu ngoài cùng cố định thứ tự mệnh giá nên không đếm hoán vị là cách khác.
- Trace: Với T=4 và xu 1,2: sau xu 1, mọi tổng có một cách. Khi xét xu 2 tăng dần, dp[2]=2, dp[3]=2, dp[4]=3. Ba tổ hợp là 1+1+1+1, 1+1+2, 2+2.
- Lập luận: Mọi tổ hợp có xu mệnh giá v hoặc không có. Khi có ít nhất một v, bỏ một xu v tạo duy nhất cách cho tổng s−v đã xét; cập nhật tăng cho phép dùng nhiều xu cùng loại nhưng vòng ngoài tránh đếm thứ tự loại xu.
- Chi phí: O(mT) thời gian với m mệnh giá, O(T) bộ nhớ. Số cách có thể lớn nên dùng modulo hoặc số nguyên đủ rộng.
- Biên: dp[0]=1 là cách rỗng tạo tổng 0. Nếu duyệt tổng giảm dần thì mỗi mệnh giá chỉ được dùng một lần; đó là bài toán khác. Loại xu trùng cần gộp hoặc xử lý để tránh đếm lặp.

Ôn [bài học](/bai-hoc/hsg11-dp-dem-cach-doi-tien-khong-xet-thu-tu/).
