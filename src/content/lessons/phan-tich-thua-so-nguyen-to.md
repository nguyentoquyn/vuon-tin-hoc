---
title: "Phân tích một số ra thừa số nguyên tố"
summary: "Chia thử các ước tăng dần để viết số nguyên dương thành tích các số nguyên tố."
grades: [9]
topic: "Giải bài toán bằng máy tính"
keywords: ["lớp 9", "thừa số nguyên tố", "chia hết", "thuật toán", "Python"]
---

## Sau bài này

- Phân biệt ước với thừa số nguyên tố.
- Tìm các thừa số bằng phép chia lặp lại cùng một ước.
- Giải thích vì sao chỉ cần thử ước tới căn bậc hai của phần còn lại.

## Chia lặp lại một ước

Ta tìm ước nhỏ nhất từ 2 trở lên. Nếu chia hết, ghi ước đó và tiếp tục chia phần còn lại cho nó; nếu không chia hết, thử số kế tiếp. Ví dụ:

~~~text
84 chia 2 được 42, ghi 2
42 chia 2 được 21, ghi 2
21 không chia hết cho 2; chia 3 được 7, ghi 3
7 là số nguyên tố, ghi 7
84 = 2 × 2 × 3 × 7
~~~

Khi ước thử lớn hơn căn bậc hai của phần còn lại, nếu phần còn lại vẫn lớn hơn 1 thì chính nó là số nguyên tố. Nếu phần đó còn hợp số, nó phải có một ước nhỏ hơn hoặc bằng căn bậc hai.

## Cài đặt

~~~python
def phan_tich_thua_so(n):
    if n < 1:
        raise ValueError("n phải là số nguyên dương")

    ket_qua = []
    uoc = 2
    while uoc * uoc <= n:
        while n % uoc == 0:
            ket_qua.append(uoc)
            n //= uoc
        uoc += 1

    if n > 1:
        ket_qua.append(n)
    return ket_qua


assert phan_tich_thua_so(84) == [2, 2, 3, 7]
assert phan_tich_thua_so(13) == [13]
assert phan_tich_thua_so(1) == []
~~~

Theo quy ước, 1 không có thừa số nguyên tố nên hàm trả danh sách rỗng. 0 và số âm không thuộc miền bài toán. Thuật toán này phù hợp với số vừa phải; không phải cách tối ưu để phân tích số cực lớn.

## Thực hành và tự kiểm tra

Phân tích 90 thành tích các số nguyên tố và viết kết quả theo thứ tự tăng dần.

1. Vì sao có thể lặp lại thừa số 2 hoặc 3?
2. Hàm trả gì với n = 1?
3. Nếu phần còn lại là 17 khi vòng lặp dừng, vì sao có thể ghi 17?

### Đáp án gợi ý

1. Một số có thể chia hết nhiều lần cho cùng một số nguyên tố.
2. Danh sách rỗng.
3. Nếu còn hợp số thì có ước không lớn hơn căn bậc hai; vòng lặp đã thử tới ngưỡng đó mà không tìm thấy.

Với 90, kết quả là 2 × 3 × 3 × 5.
