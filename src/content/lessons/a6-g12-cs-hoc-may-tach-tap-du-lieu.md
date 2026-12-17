---
title: "Chia dữ liệu huấn luyện và kiểm tra để tránh rò rỉ dữ liệu"
summary: "Tin học 12 CS · Học máy: Mô hình học máy cần dữ liệu huấn luyện để học
  và dữ liệu kiểm tra để ước lượng khả năng áp dụng. Nếu thông tin của tập kiểm
  tra lọt vào bước huấn luyện, đánh giá có thể quá lạc quan."
grades:
  - 12
topic: Tin học 12 CS · Học máy
keywords:
  - lớp 12
  - Tin học 12 CS · Học máy
  - thực hành
  - bài luyện
  - Kết nối tri thức
---

## Nhiệm vụ của bạn

Với dữ liệu hư cấu về số lượt thư viện theo ngày, nêu cách tách train/test theo thời gian và hai phép đo lỗi có thể báo.

**Tiêu chí hoàn thành**

Không có biến tương lai lẫn vào đầu vào ở thời điểm dự đoán.

## Kiến thức trọng tâm

Mô hình học máy cần dữ liệu huấn luyện để học và dữ liệu kiểm tra để ước lượng khả năng áp dụng. Nếu thông tin của tập kiểm tra lọt vào bước huấn luyện, đánh giá có thể quá lạc quan.

## Ví dụ có hướng giải

Dự đoán nhiệt độ ngày mai không nên dùng cột nhiệt độ ngày mai để tạo đặc trưng. Chia dữ liệu theo thời gian giúp tránh dùng ngày tương lai để đoán quá khứ.

## Gợi ý đáp án

Huấn luyện trên giai đoạn đầu, kiểm trên giai đoạn sau; dự báo mức lượt có thể dùng MAE/RMSE và so với dự đoán đơn giản. Không xem test để chọn lặp nhiều lần rồi báo như đánh giá độc lập.

## Sản phẩm và lưu ý

- Sơ đồ pipeline, cách chia và bảng lỗi trên dữ liệu giả.
- Không dùng hồ sơ học sinh hoặc dữ liệu nhận diện thật.
