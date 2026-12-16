---
title: Thiết kế bộ kiểm thử gồm giá trị biên
summary: "Tin học 10 · Kiểm thử và gỡ lỗi: Bộ kiểm thử tốt không chỉ dùng dữ
  liệu giữa miền. Hãy thử biên nhỏ/lớn, giá trị ngay cạnh ngưỡng, dữ liệu rỗng
  và trường hợp không hợp lệ nếu bài toán có quy định."
grades:
  - 10
topic: Tin học 10 · Kiểm thử và gỡ lỗi
keywords:
  - lớp 10
  - Tin học 10 · Kiểm thử và gỡ lỗi
  - thực hành
  - bài luyện
  - Kết nối tri thức
---

## Mục tiêu học tập

- Giải thích được trọng tâm của Tin học 10 · Kiểm thử và gỡ lỗi.
- Áp dụng kiến thức vào tình huống mới bằng lập luận có thể kiểm tra.
- Tạo được bằng chứng học tập và nêu giới hạn của kết luận.

## Kiến thức trọng tâm

Bộ kiểm thử tốt không chỉ dùng dữ liệu giữa miền. Hãy thử biên nhỏ/lớn, giá trị ngay cạnh ngưỡng, dữ liệu rỗng và trường hợp không hợp lệ nếu bài toán có quy định.

## Ví dụ có hướng giải

Hàm nhận số lượng từ 0 đến 100 nên thử -1, 0, 1, 99, 100, 101; các ca 0/100 kiểm tra cận hợp lệ.

## Nhiệm vụ luyện tập

Thiết kế 5 ca cho hàm phân loại nhiệt độ dưới 0 là lạnh, 0–30 bình thường, trên 30 nóng.

### Gợi ý đáp án

Thử -1, 0, 30, 31 và một giá trị bất thường như văn bản nếu đầu vào là người dùng. Ghi kết quả dự kiến trước khi chạy.

## Tự rà soát

- Có giá trị ngay dưới, đúng tại và ngay trên mỗi ngưỡng.
- Bảng đầu vào, kỳ vọng và kết quả chạy.
- Bài luyện tập trung thiết kế ca thử; cần chạy mã học sinh để xác nhận.
