---
title: "Nhận biết thrashing khi hệ thống thiếu khung trang"
summary: "Liên hệ lỗi trang dày đặc với working set lớn hơn bộ nhớ hiện có."
grades: [11]
topic: "Bộ nhớ ảo và hiệu năng hệ điều hành"
keywords: ["lớp 11", "thrashing", "working set", "page fault", "bộ nhớ ảo"]
---

## Mục tiêu

1. Giải thích trang bị đẩy ra rồi nạp lại gây thêm lỗi trang.
2. Nhận ra hệ thống có thể dành phần lớn thời gian truyền trang thay vì chạy lệnh.
3. Nêu biện pháp giảm áp lực bộ nhớ dựa trên nguyên nhân.

## Kiến thức

Mỗi tiến trình thường dùng một tập trang trong khoảng thời gian gần, gọi là working set. Nếu tổng các working set đang hoạt động vượt số khung RAM, hệ điều hành liên tục đẩy trang ra rồi nạp lại khi chúng lại cần. Lỗi trang tăng mạnh và CPU có thể ít làm công việc hữu ích; tình trạng này gọi là thrashing. Giảm số tiến trình đồng thời, thu nhỏ dữ liệu đang mở hoặc tăng bộ nhớ có thể giúp, nhưng cần xác nhận bằng đo đạc vì lỗi trang cũng có thể xuất hiện bình thường.

## Ví dụ

Một ứng dụng lặp lại giữa hai tập trang, mỗi tập 5 trang, nhưng chỉ có 6 khung cho chúng. Nếu một trang của tập trước liên tục bị thay bằng trang của tập sau, vòng lặp tạo nhiều lần đọc đĩa và chậm hơn nhiều so với lúc cả working set ở RAM.

## Luyện tập

1. Nếu hệ thống nạp và đẩy trang liên tục, CPU có thể dành ít thời gian cho việc gì?
2. Nêu một biện pháp có thể giảm thrashing khi nhiều chương trình cùng hoạt động.

### Đáp án gợi ý

1. Chạy lệnh hữu ích của ứng dụng; thời gian bị tiêu tốn cho hoạt động trang.
2. Giảm số tiến trình hoạt động cùng lúc hoặc tăng RAM, tùy nguyên nhân.

Xem [cheatsheet của bài](/cheatsheet/thrashing-khi-bo-nho-ao-qua-tai/).

