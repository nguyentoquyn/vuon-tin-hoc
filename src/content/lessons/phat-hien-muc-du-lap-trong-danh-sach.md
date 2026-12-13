---
title: "Phát hiện mục bị nhập lặp"
summary: "So sánh trường nhận diện để tìm bản ghi trùng mà không xóa nhầm."
grades: [3]
topic: "Chất lượng dữ liệu: bản ghi trùng"
keywords: ["lớp 3","Chất lượng dữ liệu: bản ghi trùng","phat hien muc du lap trong danh sach"]
---

## Mục tiêu
- Chọn trường đủ mạnh để so sánh.
- Phân biệt bản ghi trùng với tên tình cờ giống nhau.
- Kiểm tra trước khi gộp dữ liệu.

## Giải thích
Một dòng lặp có thể làm số đếm sai. Tuy nhiên, hai người trùng tên chưa chắc là một người. Hãy so sánh nhiều chi tiết phù hợp như mã hoặc lớp, không dựa vào một trường yếu. Nếu phát hiện nghi ngờ, đánh dấu để người phụ trách kiểm tra rồi mới sửa dữ liệu.

## Ví dụ cụ thể
Danh sách cây có mã C01—Dừa, C02—Xoài, C01—Dừa. Hai dòng C01 mô tả cùng một chậu nên cần kiểm tra xem có bị nhập hai lần.

## Bài luyện tập
Bảng có An Nguyễn, lớp 3A, mã 31 và An Nguyễn, lớp 3B, mã 42. Có thể kết luận hai dòng trùng chỉ vì tên giống nhau không?

### Đáp án
Không. Mã và lớp khác nhau, nên có thể là hai bạn. Cần dùng mã định danh thay vì chỉ nhìn tên.

