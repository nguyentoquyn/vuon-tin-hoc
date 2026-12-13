---
title: "Bài toán ba lô 0/1 bằng quy hoạch động"
summary: "Chọn tập đồ vật có giá trị lớn nhất mà tổng khối lượng không vượt sức chứa."
grades: [11]
topic: "Chuyên đề lựa chọn Khoa học máy tính: đệ quy và quy hoạch động"
keywords: ["lớp 11", "quy hoạch động", "ba lô 0/1", "tối ưu hóa", "Python"]
---

## Sau bài này

- Xác định trạng thái tốt nhất với một sức chứa cho trước.
- So sánh bỏ qua món đồ với lấy món đồ.
- Cập nhật sức chứa theo thứ tự giảm để mỗi món chỉ được dùng một lần.

## Mỗi món dùng tối đa một lần

Mỗi món có khối lượng và giá trị. Với ba lô sức chứa `W`, ta muốn tổng giá trị lớn nhất mà tổng khối lượng không quá `W`. “0/1” nghĩa là mỗi món được lấy 0 hoặc 1 lần.

Gọi `dp[c]` là giá trị lớn nhất đạt được khi sức chứa tối đa là `c`. Với món có khối lượng `w` và giá trị `v`, ta có thể giữ `dp[c]` (không lấy món) hoặc lấy món để được `dp[c-w] + v`.

```python
def gia_tri_lon_nhat(cac_mon, suc_chua):
    dp = [0] * (suc_chua + 1)
    for khoi_luong, gia_tri in cac_mon:
        for c in range(suc_chua, khoi_luong - 1, -1):
            dp[c] = max(dp[c], dp[c - khoi_luong] + gia_tri)
    return dp[suc_chua]


mon = [(2, 4), (3, 5), (4, 7)]
assert gia_tri_lon_nhat(mon, 5) == 9
```

Với sức chứa 5, chọn hai món đầu có tổng khối lượng 5 và giá trị 9. Duyệt `c` từ lớn xuống nhỏ rất quan trọng: nếu duyệt tăng, kết quả vừa cập nhật có thể bị dùng lại trong cùng lượt, khiến một món được tính nhiều lần.

## Chi phí tính toán

Với `n` món và sức chứa `W`, thuật toán dùng `O(nW)` thời gian và `O(W)` bộ nhớ. Sức chứa lớn làm bài toán tốn nhiều việc hơn; `W` là một con số chứ không phải số bit cần để viết `W`.

## Tự kiểm tra

1. “0/1” có nghĩa là gì?
2. Vì sao cập nhật `c` theo thứ tự giảm dần?
3. Với món `(2, 4)` và sức chứa 1, giá trị tối đa là bao nhiêu?

### Đáp án gợi ý

1. Mỗi món hoặc không lấy, hoặc lấy một lần.
2. Để trạng thái của món hiện tại không bị dùng lại trong cùng lượt.
3. `0`, vì món nặng 2 không vừa.
