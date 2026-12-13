---
title: "Quy hoạch động bitmask cho bài toán phân công"
summary: "Mã hóa tập công việc đã giao bằng bit để tìm tổng chi phí nhỏ nhất."
grades: [11]
topic: "Quy hoạch động nâng cao"
keywords: ["lớp 11", "bitmask", "quy hoạch động", "phân công"]
---

## Sau bài này

- Biểu diễn một tập con bằng các bit của số nguyên.
- Xác định người tiếp theo từ số bit 1 đã có.
- Tìm phương án chi phí nhỏ nhất cho bài toán phân công nhỏ.

## Trạng thái là tập việc đã giao

Cho `n` người và `n` việc, `chi_phi[i][j]` là chi phí giao việc `j` cho người `i`. Mặt nạ `mask` cho biết các việc đã dùng. Số bit 1 trong mặt nạ cho biết đang giao việc cho người thứ mấy. Ta thử mọi việc chưa dùng và giữ chi phí nhỏ nhất tới mỗi trạng thái.

```python
def chi_phi_nho_nhat(chi_phi):
    n = len(chi_phi)
    dp = [float("inf")] * (1 << n)
    dp[0] = 0
    for mask in range(1 << n):
        nguoi = mask.bit_count()
        if nguoi == n:
            continue
        for viec in range(n):
            bit = 1 << viec
            if not mask & bit:
                moi = mask | bit
                dp[moi] = min(dp[moi], dp[mask] + chi_phi[nguoi][viec])
    return dp[-1]


chi_phi = [[4, 1, 3], [2, 0, 5], [3, 2, 2]]
assert chi_phi_nho_nhat(chi_phi) == 5
```

Phương án rẻ nhất là giao việc 1 cho người 0, việc 0 cho người 1, việc 2 cho người 2; tổng là `1 + 2 + 2 = 5`. Có `2ⁿ` trạng thái, mỗi trạng thái thử `n` lựa chọn: `O(n·2ⁿ)` thời gian và `O(2ⁿ)` bộ nhớ. Phù hợp `n` nhỏ, không thay thế thuật toán cho quy mô lớn.

## Tự luyện

Mặt nạ nhị phân `1010₂` có bao nhiêu việc đã được giao?

### Đáp án gợi ý

Hai việc: mặt nạ có hai bit bằng 1.
