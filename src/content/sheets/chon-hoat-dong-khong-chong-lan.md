---
title: "Tra nhanh – Chọn hoạt động tham lam"
summary: "Sắp theo giờ kết thúc và lần lượt chọn hoạt động đầu tiên không chồng lịch."
grades: [11]
topic: "Chuyên đề lựa chọn Khoa học máy tính: thuật toán tham lam"
keywords: ["lớp 11", "tham lam", "lập lịch", "sắp xếp"]
lesson: "chon-hoat-dong-khong-chong-lan"
---

## Quy tắc chọn

1. Sắp các khoảng `[bắt_đầu, kết_thúc)` theo kết thúc tăng dần.
2. Chọn hoạt động đầu tiên.
3. Chọn hoạt động tiếp theo nếu `bắt_đầu >= kết_thúc_cuối`.
4. Cập nhật thời điểm kết thúc và tiếp tục.

- Cho phép hoạt động mới bắt đầu đúng khi hoạt động trước kết thúc.
- Bước sắp xếp tốn `O(n log n)`.
- Quy tắc này tối đa **số hoạt động**, không phải tổng thưởng tùy ý.

Ôn [bài Chọn nhiều hoạt động không bị trùng thời gian](/bai-hoc/chon-hoat-dong-khong-chong-lan/).
