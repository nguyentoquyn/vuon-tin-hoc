---
title: "Mô hình dữ liệu: Tổ chức hồ sơ mượn sách"
summary: "Tin học 11 · Dữ liệu phục vụ quản lí: Bài toán quản lí cần nhận diện
  thực thể, thuộc tính và quan hệ trước khi lập bảng. Một dữ liệu lặp ở nhiều
  nơi dễ gây sai lệch khi cập nhật."
grades:
  - 11
topic: Tin học 11 · Dữ liệu phục vụ quản lí
keywords:
  - lớp 11
  - Tin học 11 · Dữ liệu phục vụ quản lí
  - thực hành
  - bài luyện
  - Kết nối tri thức
---

## Nhiệm vụ của bạn

Mô hình hóa đăng ký câu lạc bộ có học sinh, câu lạc bộ và nhiều lượt tham gia.

**Tiêu chí hoàn thành**

Quan hệ nhiều–nhiều có cách biểu diễn rõ.

## Kiến thức trọng tâm

Bài toán quản lí cần nhận diện thực thể, thuộc tính và quan hệ trước khi lập bảng. Một dữ liệu lặp ở nhiều nơi dễ gây sai lệch khi cập nhật.

## Ví dụ có hướng giải

Thay vì ghi tên sách trong từng lần mượn, có thể dùng mã sách liên kết bảng Sách với bảng LượtMượn. Tên sách cập nhật một nơi.

## Gợi ý đáp án

Bảng HọcSinh, CâuLạcBộ và ThamGia; bảng nối có mã học sinh, mã CLB, ngày tham gia/vai trò. Cần xác định một bạn có thể tham gia nhiều CLB.

## Sản phẩm và lưu ý

- Sơ đồ thực thể–quan hệ với khóa dự kiến.
- Dùng dữ liệu hư cấu, không vẽ hồ sơ thật của học sinh.
