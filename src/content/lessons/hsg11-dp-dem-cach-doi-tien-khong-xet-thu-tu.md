---
title: "Đếm cách đổi tiền không phân biệt thứ tự các đồng xu"
summary: "Đếm cách tạo tổng bằng mệnh giá xu mà không tính thứ tự sử dụng."
grades: [11]
topic: "Quy hoạch động HSG"
keywords: ['lớp 11', 'HSG', 'quy hoạch động', 'lập trình thi đấu']
---

## Mục tiêu
Đếm cách tạo tổng bằng mệnh giá xu mà không tính thứ tự sử dụng.

## Bài toán và giả định
Mỗi mệnh giá được dùng không giới hạn; hai cách chỉ khác thứ tự xu được xem là một cách. dp[s] là số tổ hợp tạo tổng s từ các mệnh giá đã xét.

## Thiết kế
Khởi tạo dp[0]=1. Duyệt mệnh giá v bên ngoài; với mỗi v, duyệt s tăng từ v tới T và cộng dp[s−v] vào dp[s]. Vòng xu ngoài cùng cố định thứ tự mệnh giá nên không đếm hoán vị là cách khác.

## Ví dụ từng bước
Với T=4 và xu 1,2: sau xu 1, mọi tổng có một cách. Khi xét xu 2 tăng dần, dp[2]=2, dp[3]=2, dp[4]=3. Ba tổ hợp là 1+1+1+1, 1+1+2, 2+2.

## Chứng minh
Mọi tổ hợp có xu mệnh giá v hoặc không có. Khi có ít nhất một v, bỏ một xu v tạo duy nhất cách cho tổng s−v đã xét; cập nhật tăng cho phép dùng nhiều xu cùng loại nhưng vòng ngoài tránh đếm thứ tự loại xu.

## Chi phí và biên
O(mT) thời gian với m mệnh giá, O(T) bộ nhớ. Số cách có thể lớn nên dùng modulo hoặc số nguyên đủ rộng. dp[0]=1 là cách rỗng tạo tổng 0. Nếu duyệt tổng giảm dần thì mỗi mệnh giá chỉ được dùng một lần; đó là bài toán khác. Loại xu trùng cần gộp hoặc xử lý để tránh đếm lặp.

## Bài tập
1. Có bao nhiêu cách tạo tổng 5 với xu 1 và 3, không xét thứ tự?
2. Vì sao đổi vòng lặp xu sang vòng lặp tổng có thể đếm thứ tự khác nhau?

## Lời giải
1. Có 2: năm đồng 1, hoặc hai đồng 1 cùng một đồng 3.
2. Khi tổng là vòng ngoài, dãy 1 rồi 2 và 2 rồi 1 có thể được tạo ở hai thứ tự cập nhật. Duyệt từng mệnh giá ngoài cùng chỉ thêm các cách theo một thứ tự chuẩn.

Xem [cheatsheet](/cheatsheet/hsg11-dp-dem-cach-doi-tien-khong-xet-thu-tu/).
