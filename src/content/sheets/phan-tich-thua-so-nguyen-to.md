---
title: "Tra nhanh – Phân tích một số ra thừa số nguyên tố"
summary: "Chia lặp lại cho ước nhỏ nhất; phần còn lại lớn hơn 1 ở cuối cũng là thừa số nguyên tố."
grades: [9]
topic: "Giải bài toán bằng máy tính"
keywords: ["lớp 9", "thừa số nguyên tố", "chia thử", "căn bậc hai"]
lesson: "phan-tich-thua-so-nguyen-to"
---

## Quy trình

1. Bắt đầu thử ước từ 2.
2. Khi n chia hết cho ước, ghi ước rồi chia n cho nó; lặp lại.
3. Tăng ước và tiếp tục khi uoc × uoc ≤ n hiện tại.
4. Nếu phần còn lại lớn hơn 1, thêm nó vào kết quả.

~~~python
while uoc * uoc <= n:
    while n % uoc == 0:
        ket_qua.append(uoc)
        n //= uoc
    uoc += 1
if n > 1:
    ket_qua.append(n)
~~~

Quy ước: n ≥ 1; số 1 có danh sách thừa số rỗng. Ôn [bài Phân tích thừa số nguyên tố](/bai-hoc/phan-tich-thua-so-nguyen-to/).
