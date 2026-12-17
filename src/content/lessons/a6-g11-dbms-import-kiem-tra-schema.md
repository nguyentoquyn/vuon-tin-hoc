---
title: "Thực hành DBMS: Nhập CSV vào bảng có kiểm soát"
summary: "Tin học 11 ICT · Quản trị CSDL: Nhập tệp vào hệ quản trị cần đối chiếu
  tiêu đề, kiểu dữ liệu, dấu phân cách và mã hóa. Nhập thử trên bảng tạm giúp
  phát hiện lệch cột trước khi đưa vào bảng chính."
grades:
  - 11
topic: Tin học 11 ICT · Quản trị CSDL
keywords:
  - lớp 11
  - Tin học 11 ICT · Quản trị CSDL
  - thực hành
  - bài luyện
  - Kết nối tri thức
---

## Nhiệm vụ của bạn

Lập checklist nhập 100 dòng giả có cột mã, ngày, số lượng; nêu cách phát hiện cột dịch.

**Tiêu chí hoàn thành**

Số cột và kiểu sau nhập đúng với lược đồ.

## Kiến thức trọng tâm

Nhập tệp vào hệ quản trị cần đối chiếu tiêu đề, kiểu dữ liệu, dấu phân cách và mã hóa. Nhập thử trên bảng tạm giúp phát hiện lệch cột trước khi đưa vào bảng chính.

## Ví dụ có hướng giải

CSV có ngày dạng `03/04/2026` có thể bị hiểu khác ngày/tháng. Nhóm dùng vài dòng thử, đặt định dạng rõ và kiểm tra một bản ghi đã nhập.

## Gợi ý đáp án

Xem delimiter/encoding/header; map từng cột; nhập 5 dòng thử; đối chiếu số trường và kiểu; nhập còn lại; đếm hàng và kiểm tra mẫu đầu/cuối.

## Sản phẩm và lưu ý

- Ảnh mapping và báo cáo số hàng.
- Dùng tệp hư cấu và DBMS được cấp quyền.
