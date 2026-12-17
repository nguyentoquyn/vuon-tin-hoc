---
title: "Tra nhanh – Đếm cách leo cầu thang với bước nhảy 1 hoặc 3 bậc"
summary: "Tra nhanh: Đếm dãy bước có tổng n khi chỉ được bước 1 hoặc 3 bậc."
grades: [11]
topic: "Quy hoạch động HSG"
keywords: ['lớp 11', 'HSG', 'quy hoạch động', 'truy hồi', 'đếm cách']
lesson: "hsg11-dp-day-nen-bang-cach-buoc"
---

## Tra nhanh
- Mô hình: Một người ở bậc 0, mỗi lần đi lên 1 hoặc 3 bậc; thứ tự bước khác nhau được tính riêng. f[n] là số dãy bước tới đúng bậc n.
- Quy tắc: Bước cuối là 1 thì phần trước có f[n−1] cách; là 3 thì có f[n−3] cách. f[n]=f[n−1]+f[n−3], f[0]=1 và f[x]=0 khi x<0.
- Trace: f[0]=1,f[1]=1,f[2]=1,f[3]=2,f[4]=3. Ba cách tới bậc 4: 1+1+1+1, 1+3, 3+1.
- Lập luận: Mỗi dãy có bước cuối duy nhất là 1 hoặc 3; bỏ bước cuối cho hai nhóm rời nhau. Cộng số cách của phần trước nên không đếm trùng.
- Chi phí: O(n) thời gian, O(1) bộ nhớ vì chỉ cần ba trạng thái gần nhất. Dùng modulo nếu đề yêu cầu hoặc số đếm vượt kiểu.
- Biên cần kiểm: Bậc 0 có một dãy rỗng; bậc âm có 0 cách. Nếu thứ tự bước không phân biệt thì cần mô hình khác.

Ôn [bài học](/bai-hoc/hsg11-dp-day-nen-bang-cach-buoc/).
