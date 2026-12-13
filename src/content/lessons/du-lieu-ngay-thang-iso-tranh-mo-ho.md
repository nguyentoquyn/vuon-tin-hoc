---
title: "Ghi ngày theo năm, tháng và ngày để tránh đọc nhầm"
summary: "Chuẩn hóa dữ liệu ngày về YYYY-MM-DD để việc trao đổi và sắp xếp dễ kiểm tra."
grades: [9]
topic: "Định dạng ngày trong dữ liệu"
keywords: ["lớp 9", "ngày tháng", "YYYY-MM-DD", "ISO 8601", "sắp xếp"]
---

## Mục tiêu

- Nhận ra ngày có thể mơ hồ khi chỉ nhìn chuỗi gồm hai chữ số mỗi phần.
- Chuyển một giá trị đã xác định sang dạng `YYYY-MM-DD`.
- Giải thích vì sao thứ tự chữ trùng thứ tự thời gian với các ngày có cùng định dạng.

## Giải thích

Chuỗi `06/09/2027` có thể được hiểu là ngày 6 tháng 9 hoặc ngày 9 tháng 6 nếu nguồn chưa nói rõ cách ghi. Khi ghi dữ liệu trao đổi, dùng thứ tự năm bốn chữ số, tháng hai chữ số và ngày hai chữ số. Đây là dạng ngày lịch mở rộng của ISO 8601.

Cần xác định đúng cách đọc của nguồn trước khi đổi. Sau đó kiểm tra ngày thực sự tồn tại. Ví dụ `2027-02-31` có hình thức đúng nhưng tháng 2 không có ngày 31. Với các ngày hợp lệ cùng dùng bốn chữ số năm và số 0 đệm, sắp chữ từ trái sang phải sẽ xét năm, tháng rồi ngày.

## Ví dụ

Lịch sửa mô hình có ngày 5 tháng 11 năm 2027 và ngày 12 tháng 2 năm 2028. Ghi lần lượt `2027-11-05` và `2028-02-12`. Khi xếp tăng dần, chuỗi bắt đầu bằng `2027` đứng trước chuỗi `2028`.

## Luyện tập

1. Biết nguồn ghi ngày/tháng/năm, chuyển `03/07/2029` sang định dạng chuẩn của bài.
2. Trong `2027-10-02`, `2027-02-19`, `2027-02-03`, ngày nào sớm nhất?

## Đáp án gợi ý

1. `2029-07-03`.
2. `2027-02-03`. Ba năm bằng nhau, tháng `02` nhỏ hơn `10` và ngày `03` nhỏ hơn `19`.

Xem [cheatsheet của bài](/cheatsheet/du-lieu-ngay-thang-iso-tranh-mo-ho/).
