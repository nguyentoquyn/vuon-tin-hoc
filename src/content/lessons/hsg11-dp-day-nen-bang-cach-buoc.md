---
title: "Đếm cách leo cầu thang với bước nhảy 1 hoặc 3 bậc"
summary: "Đếm dãy bước có tổng n khi chỉ được bước 1 hoặc 3 bậc."
grades: [11]
topic: "Quy hoạch động HSG"
keywords: ['lớp 11', 'HSG', 'quy hoạch động', 'truy hồi', 'đếm cách']
---

## Mục tiêu
Đếm dãy bước có tổng n khi chỉ được bước 1 hoặc 3 bậc.

## Bài toán và giả định
Một người ở bậc 0, mỗi lần đi lên 1 hoặc 3 bậc; thứ tự bước khác nhau được tính riêng. f[n] là số dãy bước tới đúng bậc n.

## Thiết kế lập luận
Bước cuối là 1 thì phần trước có f[n−1] cách; là 3 thì có f[n−3] cách. f[n]=f[n−1]+f[n−3], f[0]=1 và f[x]=0 khi x<0.

## Ví dụ từng bước
f[0]=1,f[1]=1,f[2]=1,f[3]=2,f[4]=3. Ba cách tới bậc 4: 1+1+1+1, 1+3, 3+1.

## Vì sao đúng
Mỗi dãy có bước cuối duy nhất là 1 hoặc 3; bỏ bước cuối cho hai nhóm rời nhau. Cộng số cách của phần trước nên không đếm trùng.

## Độ phức tạp và biên
O(n) thời gian, O(1) bộ nhớ vì chỉ cần ba trạng thái gần nhất. Dùng modulo nếu đề yêu cầu hoặc số đếm vượt kiểu. Bậc 0 có một dãy rỗng; bậc âm có 0 cách. Nếu thứ tự bước không phân biệt thì cần mô hình khác.

## Bài tập
1. Có bao nhiêu dãy tới bậc 5?
2. Vì sao bậc 2 chỉ có một cách?

## Lời giải có giải thích
1. f[5]=f[4]+f[2]=3+1=4.
2. Chỉ có 1+1; bước 3 vượt đích, tức trạng thái âm đóng góp 0.

Xem [cheatsheet](/cheatsheet/hsg11-dp-day-nen-bang-cach-buoc/).
