---
title: "Tra nhanh – Xác định ranh giới thông điệp trong luồng byte"
summary: "Chọn dấu phân cách hay trường độ dài để tách thông điệp trên luồng byte."
grades: [9]
topic: "Đóng khung dữ liệu trong giao thức ứng dụng"
keywords: ["lớp 9","giao thức","luồng byte","message framing","độ dài thông điệp"]
lesson: "dong-bo-thong-diep-tren-luong-byte"
---

## Tra nhanh

1. Một lần đọc dữ liệu không nhất thiết bằng một thông điệp.
2. Giao thức ứng dụng cần quy tắc xác định điểm kết thúc thông điệp.
3. Dấu phân cách đơn giản nhưng phải xử lý khi nội dung có chính dấu đó.
4. Tiền tố độ dài cho biết cần đọc bao nhiêu byte tiếp theo.
5. Quy định rõ độ dài tính theo byte hay ký tự.
6. Đặt giới hạn kích thước và chờ đủ dữ liệu trước khi xử lý.

## Ví dụ

4:MEOW nghĩa là đọc độ dài 4 rồi lấy 4 byte nội dung.

Ôn [bài Đóng khung thông điệp trên luồng byte](/bai-hoc/dong-bo-thong-diep-tren-luong-byte/).

