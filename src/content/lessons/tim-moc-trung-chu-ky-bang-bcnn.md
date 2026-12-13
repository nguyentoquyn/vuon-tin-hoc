---
title: "Tìm lần đầu hai việc định kỳ trùng mốc"
summary: "Mô hình hóa hai lịch cùng mốc bắt đầu và dùng bội chung nhỏ nhất để tính lần lặp chung đầu tiên."
grades: [9]
topic: "Đồng bộ mốc của hai chu kỳ"
keywords: ["lớp 9","bội chung nhỏ nhất","BCNN","chu kỳ","mốc chung"]
---

## Mục tiêu

- Chuyển câu hỏi về lần trùng tiếp theo thành bài toán tìm bội chung dương nhỏ nhất.
- Tính mốc chung từ chu kỳ và đổi từ thời lượng sang giờ đồng hồ.

## Giải thích

Nếu hai bộ đếm chạy cùng từ mốc 0 và có chu kỳ dương lần lượt là `a` và `b`, sau `t` đơn vị thời gian cả hai cùng phát tín hiệu khi `t` chia hết cho `a` và `b`. Lần trùng tiếp theo là bội chung dương nhỏ nhất `BCNN(a,b)`. Có thể liệt kê các bội hoặc dùng `a // UCLN(a,b) * b` với số nguyên dương.

Hai chu kỳ cần dùng cùng đơn vị. Khi thời điểm bắt đầu lệch nhau, hãy viết mốc cụ thể cho từng lịch để kiểm điều kiện đồng thời trước khi chọn cách tính.

## Ví dụ

Hai bộ ghi dự án lấy mẫu sau mỗi 6 phút và 8 phút, bắt đầu cùng lúc 9:00. `UCLN(6,8) = 2` nên `BCNN(6,8) = 24`. Lần kế tiếp hai bộ cùng lấy mẫu là 9:24.

## Luyện tập

1. Hai việc bắt đầu cùng mốc và lặp sau 10, 15 phút. Sau bao lâu chúng trùng lần nữa?
2. Hai tín hiệu bắt đầu cùng lúc 10:05 với chu kỳ 12 và 18 phút. Lần trùng kế tiếp là mấy giờ?

### Đáp án gợi ý

1. Sau 30 phút.
2. `UCLN(12,18) = 6`, nên mốc tiếp theo cách 36 phút, tức 10:41.

Xem [cheatsheet của bài](/cheatsheet/tim-moc-trung-chu-ky-bang-bcnn/).
