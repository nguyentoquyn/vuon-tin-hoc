---
title: "Cách hệ điều hành chia lượt dùng CPU"
summary: "Theo dõi tiến trình đang chạy, sẵn sàng hoặc chờ dữ liệu trong một lịch chạy đơn giản."
grades: [10]
topic: "Hệ điều hành: tiến trình và lập lịch CPU"
keywords: ["lớp 10", "hệ điều hành", "tiến trình", "CPU", "lập lịch", "đa nhiệm"]
---

## Sau bài này

- Nêu được mối liên hệ giữa chương trình và tiến trình đang chạy.
- Phân biệt ba trạng thái đang chạy, sẵn sàng và đang chờ qua một ví dụ.
- Giải thích vì sao một ứng dụng có thể phản hồi trong khi ứng dụng khác chờ dữ liệu.

## Từ chương trình trên đĩa đến tiến trình

Chương trình lưu trên thiết bị gồm mã lệnh và có thể đi kèm các tệp khác. Khi khởi chạy, hệ điều hành tạo một **tiến trình** để quản lí phiên hoạt động, gồm bộ nhớ và trạng thái thực thi. Hai phiên chạy đồng thời của cùng một chương trình có thể có dữ liệu và vị trí thực thi khác nhau.

Bộ lập lịch của hệ điều hành chọn công việc được chạy trên CPU. Trong mô hình đơn giản có một lõi CPU và mỗi tiến trình chỉ có một luồng thực thi, mỗi thời điểm chỉ có một tiến trình thuộc ví dụ chạy lệnh. Tiến trình **sẵn sàng** đã có thể chạy khi đến lượt. Tiến trình **đang chờ** cần một sự kiện như tệp đã đọc xong hoặc dữ liệu từ mạng đã đến.

Khi chuyển lượt, hệ điều hành lưu thông tin cần thiết như vị trí lệnh để tiến trình có thể tiếp tục đúng chỗ. CPU có thể chuyển lượt rất nhanh, và hệ thống nhiều lõi còn có thể chạy nhiều công việc song song.

## Ví dụ xử lí ảnh trong khi mở nhạc

Tiến trình A chỉnh kích thước một ảnh và cần ba lượt tính toán. Tiến trình B mở trình phát nhạc, cần một lượt để yêu cầu đọc dữ liệu rồi phải đợi. Giả sử dữ liệu đọc xong trước lượt 5.

| Lượt | Tiến trình được chạy | Việc xảy ra |
| ---: | --- | --- |
| 1 | A | Tính phần đầu của ảnh |
| 2 | B | Gửi yêu cầu đọc nhạc rồi chuyển sang trạng thái chờ |
| 3 | A | Tiếp tục tính từ chỗ đã dừng |
| 4 | A | Tính phần cuối và hoàn thành |
| 5 | B | Có dữ liệu, chạy tiếp để xử lí âm thanh |

Ở các lượt 3 và 4, A dùng được CPU vì B đang đợi dữ liệu. Khi yêu cầu đọc hoàn tất, B trở về trạng thái sẵn sàng rồi được cấp lượt chạy.

## Luyện tập

1. Ngay sau lượt 2, A và B ở trạng thái nào?
2. Nếu dữ liệu nhạc đến sớm, trước lượt 4, trạng thái của B thay đổi thế nào trước khi được CPU chọn?
3. Nếu A đã hoàn thành mà B vẫn chờ dữ liệu, hệ điều hành có thể làm gì với lượt CPU kế tiếp?

### Đáp án gợi ý

1. A sẵn sàng chạy tiếp. B đang chờ dữ liệu đã yêu cầu.
2. B chuyển từ đang chờ sang sẵn sàng. Bộ lập lịch có thể chọn B ở một lượt sau.
3. Hệ điều hành có thể chạy một công việc sẵn sàng khác. Nếu chưa có công việc như vậy, lõi CPU có thể tạm rảnh cho đến khi có việc.
