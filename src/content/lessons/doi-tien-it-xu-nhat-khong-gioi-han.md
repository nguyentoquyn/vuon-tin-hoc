---
title: "Đổi tiền ít xu nhất khi mỗi mệnh giá dùng được nhiều lần"
summary: "Thử mệnh giá của đồng cuối cùng để tìm số xu nhỏ nhất, hoặc kết luận không đổi được."
grades: [11, 12]
topic: "Quy hoạch động HSG"
keywords: ["HSG", "đổi tiền", "quy hoạch động", "xu không giới hạn"]
---

## Trạng thái và bước chuyển

Cho các mệnh giá nguyên dương và tổng cần đổi (T). Mỗi mệnh giá có thể dùng nhiều lần. Gọi `dp[s]` là số xu ít nhất tạo được tổng `s`. Đặt `dp[0] = 0` và các ô còn lại bằng vô cực.

Với mỗi `s` từ 1 đến `T`, thử từng đồng `c ≤ s` làm đồng cuối. Nếu đã đổi được `s − c`, ứng viên cho `dp[s]` là `dp[s − c] + 1`. Lấy giá trị nhỏ nhất trong các ứng viên. Mọi lời giải cho `s > 0` đều có một đồng cuối, và mọi ứng viên tạo ra một cách đổi hợp lệ vì có thể dùng lại mệnh giá.

## Theo dõi ví dụ

Với các mệnh giá 1, 3, 4 và mục tiêu 6, dùng hai đồng 3 là tối ưu. Nếu thử đồng 4 cuối, ứng viên là `dp[2] + 1 = 3`. Với đồng 3 cuối, ứng viên là `dp[3] + 1 = 2`. Hãy chạy từng bước và đối chiếu hai giá trị trong bảng.

Nếu chỉ có đồng 2 và 4, ô `dp[3]` vẫn vô cực. Với `m` mệnh giá, thuật toán dùng `O(mT)` thời gian và `O(T)` bộ nhớ. Khi mỗi mệnh giá có số lượng hữu hạn, hãy chuyển sang [bài đổi tiền có kho](/bai-hoc/hsg11-dp-doi-tien-so-dong-xu-it-nhat/).

## Tự kiểm tra

1. Với các đồng 1, 3, 4, vì sao chọn đồng 4 trước khi đổi 6 lại không tối ưu?
2. Chỉ có đồng 2 và 4, vì sao không đổi được 3?

### Đáp án gợi ý

1. Chọn 4 phải thêm hai đồng 1, tổng cộng ba đồng. Hai đồng 3 là đủ.
2. Tổng các mệnh giá chẵn luôn chẵn, nên ô ứng với 3 vẫn là vô cực.
