---
title: "Tìm lúc có nhiều việc đang chạy nhất"
summary: "Gom thay đổi ở các mốc đầu và cuối khoảng để tìm đỉnh số việc diễn ra đồng thời."
grades: [10]
topic: "Quét mốc để đếm số khoảng đang hoạt động"
keywords: ["lớp 10","thuật toán","quét mốc","đồng thời","khoảng nửa mở"]
---

## Mục tiêu

- Đổi khoảng hoạt động thành thay đổi tại hai đầu.
- Tính mức đồng thời sau khi gộp các thay đổi ở cùng thời điểm.

## Giải thích

Với mỗi việc hoạt động trong `[a, b)`, ghi `+1` ở mốc `a` và `-1` ở mốc `b`. Gộp mọi thay đổi tại cùng mốc rồi duyệt mốc tăng dần. Sau khi cộng tổng thay đổi của một mốc, bộ đếm mô tả số việc đang chạy từ mốc đó đến mốc tiếp theo. Lưu bộ đếm lớn nhất và mốc đầu tiên đạt được mức ấy.

Việc kết thúc ở mốc `t` đã rời hệ thống tại `t`. Gộp theo mốc giúp kết quả nhất quán khi nhiều việc bắt đầu và kết thúc cùng lúc.

## Ví dụ

Ba việc hoạt động ở `[0,4)`, `[2,5)` và `[4,7)`. Số việc sau các mốc 0, 2, 4, 5, 7 là 1, 2, 2, 1, 0. Mức lớn nhất là 2 và xuất hiện lần đầu ở mốc 2.

## Luyện tập

1. Hai việc ở `[1,3)` và `[3,6)` cho mức đồng thời lớn nhất bao nhiêu?
2. Ba việc ở `[0,5)`, `[1,4)`, `[3,6)` đạt mức lớn nhất ở mốc nào?

### Đáp án gợi ý

1. 1. Mốc 3 có một việc kết thúc và một việc bắt đầu.
2. Ở mốc 3, cả ba việc đang chạy.

Xem [cheatsheet của bài](/cheatsheet/tim-moc-co-nhieu-viec-dang-chay-nhat/).
