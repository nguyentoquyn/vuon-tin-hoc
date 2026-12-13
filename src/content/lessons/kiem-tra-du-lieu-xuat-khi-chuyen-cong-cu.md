---
title: "Kiểm tra dữ liệu xuất trước khi chuyển công cụ"
summary: "Đối chiếu trường, số bản ghi và mục đính kèm của bản xuất với nhu cầu chuyển dự án."
grades: [9]
topic: "Khả năng chuyển dữ liệu giữa công cụ"
keywords: ["lớp 9","chuyển dữ liệu","xuất dữ liệu","kiểm kê","định dạng"]
---

## Mục tiêu

- Lập danh sách phần dữ liệu cần giữ khi chuyển công cụ.
- Mở thử một bản ghi từ tệp xuất để xác nhận phần quan trọng đã có.

## Giải thích

Một bản xuất có thể gồm tệp bảng, thư mục tệp đính kèm hoặc gói chứa nhiều phần. Trước khi chuyển công cụ, liệt kê trường và phần cần giữ, chẳng hạn tiêu đề, mã mục, ngày, ảnh và quan hệ từ mã tới ảnh. Cùng tên định dạng vẫn có thể chứa các trường khác nhau. Mở bản xuất bằng một công cụ đọc phù hợp để xem phần dùng được.

Dùng dữ liệu thử trước. Đối chiếu số mục và một vài mẫu đặc biệt như tiêu đề có dấu, mục có đính kèm và mục không có đính kèm. Giữ bản cũ tới khi kiểm xong phần chuyển.

## Ví dụ

Nhật ký nhóm mô phỏng có 4 mục, trong đó 2 mục gắn ảnh. Bản xuất CSV chứa đủ 4 tiêu đề và tên 2 ảnh, nhưng thư mục xuất không có ảnh. Nếu dự án mới cần xem được ảnh, nhóm còn phải lấy tệp ảnh theo danh sách tên.

## Luyện tập

1. Bản xuất có đủ 12 hàng, nhưng cột ngày để trống. Nếu lịch sử theo ngày là yêu cầu, đã có thể chuyển chưa?
2. Vì sao nên mở một bản ghi có ảnh và một bản ghi không có ảnh khi kiểm bản xuất?

### Đáp án gợi ý

1. Chưa đủ. Cần một bản xuất có cột ngày đầy đủ hoặc phương án giữ ngày riêng.
2. Hai mẫu kiểm được cả trường hợp cần liên kết tới ảnh và trường hợp giá trị trống là đúng.

Xem [cheatsheet của bài](/cheatsheet/kiem-tra-du-lieu-xuat-khi-chuyen-cong-cu/).
