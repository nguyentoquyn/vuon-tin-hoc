---
title: "Đổi tiền không giới hạn với số xu ít nhất"
summary: "Công thức đồng cuối, thứ tự cập nhật và cách nhận biết tổng không đạt được."
grades: [11, 12]
topic: "Quy hoạch động HSG"
keywords: ["đổi tiền", "quy hoạch động", "số xu ít nhất"]
lesson: doi-tien-it-xu-nhat-khong-gioi-han
---

| Thành phần | Quy tắc |
|---|---|
| Điều kiện | Mệnh giá nguyên dương, mỗi loại dùng được nhiều lần |
| Trạng thái | `dp[s]` là số xu ít nhất để tạo tổng `s` |
| Khởi tạo | `dp[0] = 0`, các ô khác bằng vô cực |
| Cập nhật | Duyệt `s` tăng dần. Với `c ≤ s` và `dp[s − c]` hữu hạn, thử `dp[s − c] + 1` |
| Kết quả | `dp[T]`, vô cực nghĩa là không đổi được |
| Chi phí | `O(mT)` thời gian và `O(T)` bộ nhớ |

Thử mệnh giá `1, 3, 4` với mục tiêu 6. Hai đồng 3 tốt hơn cách lấy đồng 4 rồi lấy hai đồng 1.
