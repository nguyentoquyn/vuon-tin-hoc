---
title: "Khoảng cách chỉnh sửa chuỗi (Edit Distance)"
summary: "Dùng quy hoạch động để tìm số lần chèn, xóa hoặc thay ký tự ít nhất để đổi chuỗi này thành chuỗi kia."
grades: [11]
topic: "Chuyên đề lựa chọn Khoa học máy tính: đệ quy và quy hoạch động"
keywords: ["lớp 11", "khoảng cách chỉnh sửa", "Levenshtein", "quy hoạch động", "chuỗi"]
---

## Sau bài này

- Phân biệt khoảng cách chỉnh sửa với dãy con chung dài nhất.
- Định nghĩa trạng thái cho hai tiền tố chuỗi.
- Tính số phép chèn, xóa hoặc thay thế tối thiểu.

## Đếm những thay đổi cần thiết

Khoảng cách chỉnh sửa Levenshtein là số thao tác tối thiểu để đổi một chuỗi thành chuỗi kia. Ta cho phép **chèn**, **xóa** hoặc **thay** một ký tự, mỗi thao tác có giá 1. Ví dụ `cat` → `cut` chỉ cần thay `a` thành `u`.

Gọi `dp[i][j]` là số thao tác ít nhất để đổi `a[:i]` thành `b[:j]`:

- Đổi chuỗi rỗng thành `b[:j]` cần `j` lần chèn.
- Đổi `a[:i]` thành chuỗi rỗng cần `i` lần xóa.
- Nếu ký tự cuối giống nhau, lấy `dp[i-1][j-1]`.
- Nếu khác, chọn tốt nhất giữa xóa, chèn hoặc thay, rồi cộng 1.

```python
def khoang_cach(a, b):
    dp = [[0] * (len(b) + 1) for _ in range(len(a) + 1)]
    for i in range(len(a) + 1):
        dp[i][0] = i
    for j in range(len(b) + 1):
        dp[0][j] = j

    for i in range(1, len(a) + 1):
        for j in range(1, len(b) + 1):
            chi_phi = 0 if a[i - 1] == b[j - 1] else 1
            dp[i][j] = min(
                dp[i - 1][j] + 1,       # xóa
                dp[i][j - 1] + 1,       # chèn
                dp[i - 1][j - 1] + chi_phi,  # giữ hoặc thay
            )
    return dp[len(a)][len(b)]


assert khoang_cach("cat", "cut") == 1
assert khoang_cach("kitten", "sitting") == 3
assert khoang_cach("", "abc") == 3
```

Với độ dài chuỗi `n` và `m`, bảng có `(n+1)(m+1)` ô nên thời gian và bộ nhớ đều là `O(nm)`. Đoạn mã trả khoảng cách; muốn liệt kê thao tác cụ thể cần lần ngược trong bảng.

## Khác với LCS

LCS tìm dãy ký tự chung giữ thứ tự, có thể bỏ qua ký tự. Khoảng cách chỉnh sửa tính chi phí biến đổi bằng chèn, xóa và thay. Hai bài dùng bảng trên các tiền tố nhưng trả lời câu hỏi khác nhau.

## Tự kiểm tra

1. Đổi chuỗi rỗng thành `"hi"` cần ít nhất bao nhiêu thao tác?
2. Nếu hai ký tự cuối giống nhau, có cần thay chúng không?
3. Tại sao phải có hàng và cột ứng với chuỗi rỗng?

### Đáp án gợi ý

1. Hai lần chèn.
2. Không; có thể giữ ký tự và dùng `dp[i-1][j-1]`.
3. Để mô tả các trường hợp chỉ chèn hoặc chỉ xóa.
