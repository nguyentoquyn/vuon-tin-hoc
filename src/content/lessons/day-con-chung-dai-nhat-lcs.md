---
title: "Tìm dãy con chung dài nhất bằng quy hoạch động"
summary: "Tìm chuỗi con giữ thứ tự trong hai dãy, không yêu cầu các phần tử đứng liền nhau."
grades: [11]
topic: "Chuyên đề lựa chọn Khoa học máy tính: đệ quy và quy hoạch động"
keywords: ["lớp 11", "quy hoạch động", "LCS", "dãy con", "chuỗi"]
---

## Sau bài này

- Phân biệt dãy con với đoạn con liên tiếp.
- Diễn giải trạng thái quy hoạch động cho hai tiền tố.
- Tính độ dài dãy con chung dài nhất.

## Giữ thứ tự, có thể bỏ qua phần tử

**Dãy con chung** của hai chuỗi giữ thứ tự tương đối nhưng không cần liền nhau. Với `ANH` và `AON`, `AN` là dãy con chung dài 2: ký tự A rồi N có trong cả hai chuỗi theo cùng thứ tự.

Gọi `dp[i][j]` là độ dài dãy con chung dài nhất của `a[:i]` và `b[:j]`. Nếu ký tự cuối giống nhau, nối ký tự đó vào lời giải nhỏ hơn. Nếu khác nhau, bỏ một trong hai ký tự cuối rồi lấy kết quả tốt hơn.

```python
def do_dai_lcs(a, b):
    dp = [[0] * (len(b) + 1) for _ in range(len(a) + 1)]
    for i in range(1, len(a) + 1):
        for j in range(1, len(b) + 1):
            if a[i - 1] == b[j - 1]:
                dp[i][j] = dp[i - 1][j - 1] + 1
            else:
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
    return dp[len(a)][len(b)]


assert do_dai_lcs("ANH", "AON") == 2
assert do_dai_lcs("ABC", "XYZ") == 0
```

Hàng đầu và cột đầu bằng 0 vì chuỗi rỗng không có ký tự chung. Bảng có `(n+1) × (m+1)` ô, nên thuật toán cần `O(nm)` thời gian và bộ nhớ.

## Độ dài hay chính dãy?

Đoạn mã trả về độ dài. Để dựng chính dãy, có thể lần ngược từ ô cuối: nếu ký tự cuối giống nhau thì ghi ký tự đó và đi chéo lên trái; nếu khác, đi về ô trên hoặc ô trái có giá trị lớn hơn. Đảo các ký tự thu được để khôi phục thứ tự ban đầu.

## Tự kiểm tra

1. Trong “dãy con”, phần tử có cần liền nhau không?
2. Nếu hai ký tự cuối giống nhau, cập nhật ô `dp[i][j]` thế nào?
3. LCS của `ABC` và `XYZ` dài bao nhiêu?

### Đáp án gợi ý

1. Không, nhưng phải giữ thứ tự.
2. `dp[i-1][j-1] + 1`.
3. `0`.
