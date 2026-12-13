---
title: "Tìm dãy con đối xứng dài nhất"
summary: "Tìm dãy con đối xứng dài nhất bằng trạng thái trên đoạn chuỗi."
grades: [11]
topic: "Quy hoạch động trên chuỗi"
keywords: ['lớp 11', 'HSG', 'quy hoạch động', 'lập trình thi đấu']
---

## Mục tiêu
Tìm dãy con đối xứng dài nhất bằng trạng thái trên đoạn chuỗi.

## Bài toán và giả định
Dãy con được phép bỏ ký tự nhưng phải giữ thứ tự. dp[i][j] là độ dài palindrome dài nhất trong s[i..j], tính cả hai đầu.

## Thiết kế lập luận
Nếu s[i]=s[j], ghép chúng quanh nghiệm trong đoạn giữa: 2+dp[i+1][j−1]. Nếu khác, lấy max(dp[i+1][j],dp[i][j−1]). Đoạn rỗng dài 0, ký tự đơn dài 1.

## Ví dụ từng bước
Với bbab, kết quả là 3: chọn b ở vị trí 1,2,4 tạo bbb hoặc vị trí 2,3,4 tạo bab. Hai đầu b trùng nên giá trị là 2+dp[2][3]=3.

## Vì sao đúng
Một nghiệm tối ưu hoặc dùng hai đầu giống nhau, hoặc bỏ ít nhất một đầu. Hai trường hợp lần lượt nằm trong đoạn giữa hoặc một đoạn ngắn hơn; lấy max bao phủ đủ.

## Độ phức tạp và biên
O(n²) trạng thái, O(1) mỗi trạng thái: O(n²) thời gian và bộ nhớ. Duyệt đoạn theo độ dài tăng dần. Với i>j coi dp=0; đoạn dài 2 có phần giữa rỗng. Đây là dãy con không liên tiếp, không phải đoạn con liên tiếp.

## Bài tập
1. Độ dài palindrome subsequence lớn nhất của cbbd là bao nhiêu?
2. Với abc, độ dài dãy con palindrome dài nhất là bao nhiêu?

## Lời giải có giải thích
1. 2, chọn bb. Không có palindrome độ dài 3 theo đúng thứ tự.
2. 1; không có hai ký tự giống nhau để ghép dài hơn.

Xem [cheatsheet](/cheatsheet/hsg11-dp-day-con-doi-xung-dai-nhat/).
