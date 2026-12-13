---
title: "RAID tăng sẵn sàng nhưng không thay thế bản sao lưu"
summary: "Phân biệt nhân bản dữ liệu trên nhiều đĩa với bản sao độc lập để khôi phục."
grades: [11]
topic: "Lưu trữ: RAID và sao lưu"
keywords: ["lớp 11", "RAID", "dự phòng đĩa", "sao lưu", "lưu trữ"]
---

## Mục tiêu

1. Mô tả RAID 1 nhân bản dữ liệu trên hai đĩa.
2. Nhận ra hỏng một đĩa có thể được xử lý khi mảng còn hoạt động.
3. Giải thích vì sao xóa nhầm hoặc mã độc vẫn ảnh hưởng bản sao RAID.

## Kiến thức

RAID tổ chức nhiều đĩa để tăng hiệu năng hoặc khả năng chịu một số hỏng hóc. Với RAID 1 gồm hai đĩa khỏe mạnh, dữ liệu được ghi thành bản sao trên cả hai; nếu một đĩa hỏng, hệ thống có thể tiếp tục đọc từ đĩa kia trong khi thay đĩa. Nếu người dùng xóa tệp, mã độc mã hóa tệp hoặc lỗi phần mềm ghi dữ liệu sai, thay đổi có thể được sao chép sang cả hai đĩa. Bản sao lưu cần có lịch sử hoặc bản nằm tách biệt để phục hồi các lỗi kiểu đó.

## Ví dụ

Máy chủ lưu bài nộp trên hai đĩa RAID 1. Một đĩa hỏng vật lý có thể không làm mất dữ liệu tức thời. Nhưng khi một thư mục bị xóa nhầm, cả hai đĩa đều phản ánh thao tác xóa; bản sao lưu hôm qua mới có thể giữ phiên bản trước.

## Luyện tập

1. RAID 1 có thể giúp tiếp tục hoạt động khi tình huống nào xảy ra?
2. Vì sao RAID 1 không đủ để chống xóa nhầm?

### Đáp án gợi ý

1. Một trong hai đĩa bị hỏng, nếu đĩa còn lại và mảng đang hoạt động bình thường.
2. Lệnh xóa được đồng bộ sang cả hai bản sao.

Xem [cheatsheet của bài](/cheatsheet/raid-du-phong-dia-khac-sao-luu/).

