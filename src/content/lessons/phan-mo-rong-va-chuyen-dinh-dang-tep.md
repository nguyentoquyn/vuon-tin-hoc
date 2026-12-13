---
title: "Nhận biết và chuyển định dạng tệp"
summary: "Đọc phần mở rộng để chọn ứng dụng phù hợp và dùng lệnh xuất khi cần đổi định dạng tệp."
grades: [7]
topic: "Phần mở rộng và định dạng tệp"
keywords: ["lớp 7", "phần mở rộng", "định dạng tệp", "đuôi tệp", "chuyển đổi", "xuất tệp"]
---

## Sau bài này

- Nhận biết phần mở rộng tên tệp và nêu được loại dữ liệu thường gặp.
- Phân biệt việc đổi tên với việc chuyển định dạng.
- Giải thích được vì sao một chương trình lưu dưới dạng tệp cũng là dữ liệu.

## Tên tệp gợi ý cách đọc nội dung

Trong `vuon-lop.png`, `.png` là **phần mở rộng**, thường là đoạn sau dấu chấm cuối cùng. Phần mở rộng gợi ý loại tệp và giúp hệ điều hành chọn ứng dụng để mở tệp. **Định dạng** là cách dữ liệu được sắp xếp bên trong tệp. Ứng dụng cần hiểu định dạng ấy để đọc đúng nội dung.

| Tệp ví dụ | Nội dung thường gặp | Ứng dụng phù hợp |
| --- | --- | --- |
| `vuon-lop.png` | Ảnh PNG | Trình xem hoặc chỉnh sửa ảnh |
| `tieng-mua.mp3` | Âm thanh MP3 | Trình phát âm thanh |
| `ghi-chu.txt` | Văn bản thuần | Trình soạn văn bản thuần |
| `tro-choi.sb3` | Dự án Scratch | Trình chỉnh sửa Scratch |

Tệp dự án `tro-choi.sb3` lưu các chỉ dẫn và tài nguyên mà Scratch có thể đọc. Khi nằm trên ổ lưu trữ, tệp dự án cũng là một tập hợp dữ liệu được lưu như các tệp khác.

## Ví dụ đổi một ảnh sang JPEG

Giả sử nơi nộp bài yêu cầu ảnh JPEG. Mở `vuon-lop.png` trong ứng dụng chỉnh ảnh, chọn **Xuất** hoặc **Lưu thành**, chọn định dạng JPEG và lưu thành `vuon-lop.jpg`. Mở lại bản JPEG để kiểm tra. Nếu chỉ đổi tên tệp từ `.png` sang `.jpg`, dữ liệu bên trong vẫn theo cấu trúc PNG. Một số ứng dụng có thể đọc được nhờ kiểm tra nội dung, còn hệ thống nộp bài có thể báo sai định dạng.

## Thực hành chọn đúng loại tệp

Lan cần nộp một ảnh JPEG và tệp dự án Scratch có thể chạy thử. Thư mục có `canh-vuon.png`, `canh-vuon.sb3` và `gio-thoi.mp3`.

1. Tệp nào cần mở để tạo bản JPEG? Nêu cách tạo bản đó.
2. Tệp nào cần nộp để giáo viên mở dự án Scratch?
3. Sau khi đổi tên `gio-thoi.mp3` thành `gio-thoi.jpg`, dữ liệu bên trong là gì?

### Đáp án gợi ý

1. Mở `canh-vuon.png` trong ứng dụng chỉnh ảnh, xuất dưới định dạng JPEG rồi kiểm tra `canh-vuon.jpg`.
2. Nộp `canh-vuon.sb3`.
3. Tệp vẫn chứa âm thanh MP3. Thao tác đổi tên chỉ thay phần tên đã ghi.
