---
title: "Viết nội dung hướng dẫn khi danh sách rỗng"
summary: "Phân biệt danh sách chưa có mục với kết quả bị lọc hết và chỉ đúng hành động tiếp theo cho từng trường hợp."
grades: [8]
topic: "Trạng thái rỗng trong giao diện"
keywords: ["lớp 8","trạng thái rỗng","bộ lọc","giao diện"]
---

## Sau bài này

- Nhận ra hai nguyên nhân giao diện có danh sách rỗng.
- Viết lời hướng dẫn ngắn gắn với thao tác phù hợp cho mỗi nguyên nhân.

## Nguyên nhân khác nhau cần hành động khác nhau

Một danh sách rỗng có thể xuất hiện khi hệ thống chưa có mục, hoặc khi đã có mục nhưng bộ lọc hiện tại loại hết. Ở trường hợp đầu, gợi ý tạo hoặc thêm mục nếu người dùng có quyền đó. Ở trường hợp sau, nhắc xem bộ lọc đang áp dụng và đặt một cách dễ để bỏ lọc.

Khi thiết kế, thử với hai bộ dữ liệu mẫu. Trước hết mở danh sách chưa có mục. Sau đó thêm một mục rồi lọc sao cho mục đó vắng. Lời hướng dẫn và điều khiển cần giúp người dùng hiểu đúng mỗi tình huống.

## Ví dụ

Ứng dụng ghi mượn dụng cụ hiển thị “Chưa có lượt mượn” ở buổi đầu. Khi đã có lượt mượn nhưng chọn nhầm loại dụng cụ, màn hình ghi “Không có lượt nào khớp loại đã chọn” và đặt nút `Bỏ lọc`.

## Tự luyện

1. Ứng dụng thư viện có sẵn 12 sách. Người dùng lọc thể loại “Truyện cười”, kết quả rỗng. Viết câu và nút thích hợp.
2. Một danh sách nháp mới chưa có bản ghi. Người dùng được thêm bản ghi. Viết phản hồi phù hợp.

### Đáp án gợi ý

1. Ví dụ “Chưa có sách khớp thể loại Truyện cười” và nút `Bỏ lọc thể loại`.
2. Ví dụ “Danh sách đang trống” và nút `Thêm bản ghi đầu tiên`.
