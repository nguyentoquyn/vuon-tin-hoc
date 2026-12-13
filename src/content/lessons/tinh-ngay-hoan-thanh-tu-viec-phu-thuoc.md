---
title: "Tìm thời điểm hoàn thành sớm nhất của một nhóm việc"
summary: "Tính mốc bắt đầu và kết thúc khi một việc cần chờ nhiều việc khác."
grades: [8]
topic: "Lịch công việc có phụ thuộc"
keywords: ["lớp 8","phụ thuộc","mốc hoàn thành","sơ đồ công việc"]
---

## Sau bài này

- Vẽ mũi tên từ việc phải xong trước đến việc phụ thuộc.
- Tính được lúc một việc có thể bắt đầu khi hai nhánh chạy song song.

## Chờ việc xong muộn nhất trong các việc cần trước

Mỗi nút là một việc có thời lượng. Mũi tên A → C nghĩa là C phải chờ A hoàn tất. Trong mô hình đủ người để làm song song, việc không có điều kiện trước có thể bắt đầu ở mốc 0. Với việc có nhiều điều kiện, lấy mốc kết thúc lớn nhất của các việc cần trước làm mốc bắt đầu. Cộng thời lượng để tính mốc kết thúc.

Nếu A phụ thuộc B và B cũng phụ thuộc A, cần sửa kế hoạch vì chưa thể chọn việc nào làm trước.

## Ví dụ

Vẽ ảnh cần 2 giờ và soạn nội dung cần 3 giờ, có thể làm cùng lúc. Việc ráp trang cần cả hai và mất 1 giờ. Nó bắt đầu ở mốc 3 và xong ở mốc 4.

## Luyện tập

1. A mất 4 giờ, B mất 2 giờ và cùng bắt đầu ở mốc 0. C mất 2 giờ và cần cả A lẫn B. C xong lúc nào?
2. Nếu B được làm xong ở mốc 1, C có thể bắt đầu sớm hơn trong ví dụ đó không?

### Đáp án gợi ý

1. C bắt đầu ở mốc 4 và xong ở mốc 6.
2. C vẫn phải chờ A xong ở mốc 4.

Xem [cheatsheet Lịch công việc có phụ thuộc](/cheatsheet/tinh-ngay-hoan-thanh-tu-viec-phu-thuoc/).
