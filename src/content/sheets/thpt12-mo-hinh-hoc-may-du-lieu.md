---
title: "Tra nhanh – Mô hình học máy, dữ liệu huấn luyện và đánh giá"
summary: Phiếu thực hành và tự kiểm tra cho bài “Mô hình học máy, dữ liệu huấn luyện và đánh giá”.
grades:
  - 12
topic: "Tin học 12: định hướng Khoa học máy tính · học máy"
keywords:
  - lớp 12
  - học máy
  - dữ liệu huấn luyện
  - nhãn
  - đánh giá
  - phiếu tra nhanh
lesson: thpt12-mo-hinh-hoc-may-du-lieu
---

## Mục đích

Ôn lại mô hình học máy, dữ liệu huấn luyện và đánh giá và tạo một dấu vết học tập có thể xem lại.

## Nhớ nhanh

học máy · dữ liệu huấn luyện · nhãn. Trước khi kết luận, nói rõ dữ liệu/đối tượng đang xét và điều kiện áp dụng.

## Quy trình thực hiện

1. Ghi mục tiêu, đặc trưng và nhãn.
2. Chia dữ liệu trước khi huấn luyện/điều chỉnh.
3. Dự đoán ví dụ kiểm tra chưa dùng.
4. Đếm đúng/sai theo lớp và ghi giới hạn mẫu.

## Tự kiểm tra

- Kết quả đánh giá không chỉ báo accuracy khi các lớp lệch nhiều.
- Chỉ dùng bộ dữ liệu tổng hợp hoặc đã cấp phép; không huấn luyện trên thông tin nhận dạng của học sinh.
- Ghi kết quả, bằng chứng hoặc câu hỏi còn vướng vào một dòng nhật kí.

## Câu hỏi kiểm tra nhanh

Mô hình đoán “không rác” cho cả 20 thư trong dữ liệu kiểm tra có 19 thư không rác và 1 thư rác. Độ chính xác là bao nhiêu, và điều gì bị bỏ sót?

**Đối chiếu:** 19/20 = 95%, nhưng mô hình không nhận ra thư rác nào. Cần xem kết quả theo từng lớp và cân nhắc độ nhạy/ma trận nhầm lẫn, không chỉ một con số tổng.
