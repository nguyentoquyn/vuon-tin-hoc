---
title: "Dãy con tăng dài nhất bằng quy hoạch động"
summary: "Tìm độ dài dãy giữ nguyên thứ tự và tăng nghiêm ngặt, không cần liền kề nhau."
grades: [11]
topic: "Chuyên đề lựa chọn Khoa học máy tính: đệ quy và quy hoạch động"
keywords: ["lớp 11", "LIS", "quy hoạch động", "dãy con", "Python"]
---

## Sau bài này

- Phân biệt dãy con tăng với đoạn tăng liên tiếp.
- Định nghĩa trạng thái kết thúc tại mỗi vị trí.
- Dùng các vị trí trước đó để tính độ dài tốt nhất.

## Kết thúc dãy con tại từng vị trí

**Dãy con** giữ thứ tự phần tử nhưng có thể bỏ qua vị trí ở giữa. Với `[3, 1, 2, 5]`, `[1, 2, 5]` là dãy con tăng dài 3 dù các phần tử không đứng cạnh nhau.

Gọi `dp[i]` là độ dài dãy con tăng dài nhất kết thúc đúng tại vị trí `i`. Khởi đầu mỗi phần tử tạo dãy dài 1. Nếu `ds[j] < ds[i]`, ta có thể nối `ds[i]` vào dãy kết thúc ở `j`:

```text
dp[i] = max(1, dp[j] + 1 với mọi j < i và ds[j] < ds[i])
```

```python
def do_dai_lis(ds):
    if not ds:
        return 0
    dp = [1] * len(ds)
    for i in range(len(ds)):
        for j in range(i):
            if ds[j] < ds[i]:
                dp[i] = max(dp[i], dp[j] + 1)
    return max(dp)


assert do_dai_lis([3, 1, 2, 5]) == 3
assert do_dai_lis([4, 3, 2]) == 1
assert do_dai_lis([]) == 0
```

Hai vòng lặp xét các cặp vị trí, vì vậy bản cơ bản dùng `O(n²)` thời gian và `O(n)` bộ nhớ. Với dãy rất dài có thuật toán nhanh hơn, nhưng cách này làm rõ trạng thái và công thức chuyển.

## Độ tăng nghiêm ngặt

Điều kiện dùng `<` nghĩa là các giá trị phải tăng thật sự. Nếu yêu cầu không giảm, đổi thành `<=`. Luôn đọc kỹ quy ước của đề.

## Tự kiểm tra

Với `[2, 2, 4, 3]`, hãy ghi giá trị `dp` cuối cùng cho mỗi vị trí.

1. Vì sao vị trí đầu luôn có `dp = 1`?
2. `[2, 2]` có LIS dài bao nhiêu khi yêu cầu tăng nghiêm ngặt?
3. Độ phức tạp của hai vòng lặp lồng nhau là bao nhiêu?

### Đáp án gợi ý

`dp = [1, 1, 2, 2]`; vị trí đầu chỉ tạo dãy gồm chính nó. `[2,2]` có độ dài 1. Bản này chạy `O(n²)`.
