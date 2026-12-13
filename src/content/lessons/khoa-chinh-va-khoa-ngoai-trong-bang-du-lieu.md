---
title: "Khóa chính và khóa liên kết có vai trò khác nhau"
summary: "Dùng mã duy nhất để nhận diện một hàng và mã tham chiếu để nối bảng."
grades: [5]
topic: "Quan hệ giữa các bảng dữ liệu"
keywords: ["lớp 5","Quan hệ giữa các bảng dữ liệu","khoa chinh va khoa ngoai trong bang du lieu"]
---

## Mục tiêu
- Nhận ra khóa chính phân biệt từng hàng.
- Nhận ra khóa ngoại tham chiếu hàng ở bảng khác.
- Giải thích vì sao hai mã có thể cùng xuất hiện.

## Giải thích
Bảng dữ liệu thường có một trường làm khóa chính, chứa mã duy nhất cho mỗi bản ghi. Bảng khác có thể lưu mã ấy như khóa ngoại để chỉ tới bản ghi liên quan. Khóa chính trả lời “đây là hàng nào”; khóa ngoại trả lời “hàng này liên hệ với hàng nào ở nơi khác”. Một khóa ngoại có thể lặp lại khi nhiều hàng cùng nối đến một mục.

## Ví dụ cụ thể
Bảng bạn có mã B12 cho An. Bảng mượn sách có B12 ở nhiều lượt mượn; mỗi lượt vẫn có mã lượt riêng.

## Bài luyện tập
Bảng sách có trường “Mã sách” với giá trị S07. Bảng mượn có trường “Mã sách” cũng ghi S07 cùng ngày mượn. Ở bảng nào trường này đóng vai trò khóa chính, ở bảng nào là khóa ngoại?

### Đáp án
Trường “Mã sách” là khóa chính trong bảng sách, còn trường cùng tên trong bảng mượn là khóa ngoại. S07 là giá trị của trường, không phải tên trường.

