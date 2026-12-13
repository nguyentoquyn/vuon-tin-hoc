---
title: "Khóa thao tác trong lúc chuyển cảnh"
summary: "Dùng trạng thái đang chuyển để bỏ các lệnh bấm có thể kích hoạt cùng một lượt hai lần."
grades: [8]
topic: "Cổng điều kiện khi chuyển cảnh"
keywords: ["lớp 8","trò chơi","trạng thái bận","nút bấm"]
---

## Sau bài này

- Đặt trạng thái bận trước khi bắt đầu hiệu ứng chuyển.
- Chỉ nhận lệnh tiếp theo khi màn đích đã sẵn sàng.

## Kiến thức

Trong lúc đổi cảnh, người chơi có thể bấm nút nhiều lần. Khi bắt đầu một lần chuyển, đặt trạng thái Đang chuyển trước khi hiệu ứng chạy. Nếu có lệnh chuyển nữa lúc trạng thái này còn bật, bỏ qua theo quy tắc của bài. Khi màn đích hoàn tất, đưa trạng thái về Sẵn sàng.

## Ví dụ

Một nút Tiếp nhận ba lần bấm ở các mốc 0, 1 và 4 giây. Chuyển cảnh kéo dài 2 giây. Lệnh ở 0 giây chạy, lệnh ở 1 giây bị bỏ, lệnh ở 4 giây được nhận.

## Tự luyện

1. Nếu trạng thái bận chỉ bật sau khi hiệu ứng gần xong, lỗi nào có thể xảy ra?
2. Hiệu ứng báo lỗi trước khi màn mới mở. Để người dùng thử lại, quy tắc cần làm gì?

### Đáp án gợi ý

1. Lệnh thứ hai tới sớm có thể được nhận và gây một lượt chuyển nữa.
2. Kết thúc lượt chuyển lỗi, báo trạng thái và đưa nút về Sẵn sàng theo cách phù hợp.
