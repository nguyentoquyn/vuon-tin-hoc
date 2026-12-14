---
title: Từ bài toán quản lí đến mô hình dữ liệu
summary: Một bài toán quản lí thường lặp lại nhiều lần thêm, sửa, tra cứu và thống kê.
grades:
  - 11
topic: Tin học 11 · Cơ sở dữ liệu
keywords:
  - lớp 11
  - cơ sở dữ liệu
  - bài toán quản lí
  - thực thể
  - thuộc tính
  - truy vấn
---

## Sau bài này

- Nhận biết được nhu cầu lưu và khai thác dữ liệu trong bài toán quản lí.
- Tách được đối tượng, thuộc tính và câu hỏi cần trả lời.
- Dùng dữ liệu giả tối thiểu, không thu thập thông tin cá nhân không cần thiết.

## Ý tưởng chính

Một bài toán quản lí thường lặp lại nhiều lần thêm, sửa, tra cứu và thống kê. Trước khi tạo bảng, hãy hỏi cần theo dõi những đối tượng nào và người dùng cần trả lời câu hỏi gì. Mỗi thuộc tính nên phục vụ ít nhất một thao tác; dữ liệu nhạy cảm cần có mục đích và quyền truy cập rõ.

## Ví dụ

Quản lí mượn sách cần biết sách, người mượn và lượt mượn. Câu hỏi “cuốn nào đang quá hạn?” cần ngày mượn, hạn trả và ngày trả; không cần lưu địa chỉ nhà nếu không phục vụ nhiệm vụ.

## Thực hành

Đề xuất các bảng dữ liệu giả cho quản lí thiết bị phòng máy. Ghi một câu hỏi mà mỗi bảng hỗ trợ trả lời.

## Gợi ý kiểm tra

Có thể có bảng ThietBi, PhongMay và PhanCong/TrangThai. Mã thiết bị nhận diện thiết bị; mã phòng gắn nơi sử dụng. Dữ liệu người dùng cá nhân chỉ thêm nếu bài toán và quyền cho phép.
