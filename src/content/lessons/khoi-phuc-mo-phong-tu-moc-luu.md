---
title: "Dùng mốc lưu để tiếp tục một bài mô phỏng"
summary: "Lưu đủ trạng thái của lượt đang chơi và khôi phục từ đúng nội dung."
grades: [8]
topic: "Khôi phục mô phỏng từ mốc lưu"
keywords: ["lớp 8","mốc lưu","trạng thái","trò chơi"]
---

## Sau bài này

- Liệt kê các giá trị phải lưu để tiếp tục thao tác kế tiếp chính xác.
- Thử lưu, thay trạng thái, rồi khôi phục để đối chiếu.

## Kiến thức

Mốc lưu giữ trạng thái cần cho bước sau, ví dụ màn hiện tại, số chìa khóa và vị trí người chơi. Khôi phục nghĩa là đặt toàn bộ các giá trị này về bản lưu. Nếu chỉ lưu màn mà để số chìa khóa của lượt đang chạy, màn đúng nhưng hành động sau có thể lệch.

## Ví dụ

Lưu ở Phòng 2, vị trí (4, 1), có 1 chìa. Sau đó người chơi đi tới Phòng 3 và dùng hết chìa. Nạp mốc lưu phải trở về Phòng 2, (4, 1), có 1 chìa.

## Tự luyện

1. Nếu cửa ở Phòng 2 đã mở trước lúc lưu và có thể ảnh hưởng đường đi, cần lưu thêm gì?
2. Thử nào phát hiện lỗi quên lưu chìa khóa?

### Đáp án gợi ý

1. Lưu trạng thái của cửa hoặc đủ dữ kiện để dựng lại trạng thái cửa.
2. Lưu lúc có một chìa, dùng chìa ở bước sau, nạp lại và xem còn đúng một chìa hay không.
