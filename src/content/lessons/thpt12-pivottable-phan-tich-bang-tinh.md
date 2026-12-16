---
title: Phân tích dữ liệu bằng PivotTable
summary: Tóm tắt bảng dữ liệu theo nhóm, chọn phép tổng hợp và kiểm tra tổng sau khi lọc.
grades:
  - 12
topic: "Chuyên đề Tin học ứng dụng 12: phân tích dữ liệu bảng tính"
keywords:
  - lớp 12
  - PivotTable
  - bảng tính
  - nhóm dữ liệu
  - tổng hợp
---

## Sau bài này

- Chuẩn bị bảng dữ liệu dạng mỗi hàng là một bản ghi.
- Đặt trường vào hàng, cột, giá trị và bộ lọc.
- Kiểm tra kết quả tổng hợp với dữ liệu nguồn.

## Ý tưởng cốt lõi

PivotTable tạo bảng tổng hợp từ dữ liệu có tiêu đề cột và một bản ghi mỗi hàng. Trường phân loại thường đặt ở hàng/cột; trường số ở vùng giá trị với hàm tổng, đếm hoặc trung bình. Nếu ô trống, kiểu dữ liệu lẫn lộn hoặc bản ghi lặp, kết quả có thể gây hiểu nhầm.

## Ví dụ có hướng giải

Bảng đơn giả lập có các cột ngày, mặt hàng, số lượng và lớp bán. Có thể đếm số đơn theo mặt hàng hoặc cộng số lượng theo lớp; hai câu hỏi khác nhau nên dùng phép tổng hợp khác nhau.

Đổi dữ liệu thành bảng liền mạch; đặt tên cột duy nhất; kiểm tra trùng/thiếu; chèn PivotTable; kéo “mặt hàng” vào hàng, “số lượng” vào giá trị và chọn Sum; thêm “tháng” làm bộ lọc; đối chiếu tổng với cột nguồn sau lọc.

## Thử áp dụng

Bạn cần biết mỗi lớp đã nộp bao nhiêu tệp. Có cột Lớp và Mã tệp. Trường nào đặt ở hàng và giá trị, dùng hàm nào?

### Gợi ý đáp án

Lớp ở hàng, Mã tệp ở giá trị với Count/Đếm. Nếu mỗi tệp có một hàng duy nhất, số đếm là số tệp; nếu có hàng lặp phải xử lí trước.

## Tự rà soát

- Có thể giải thích vì sao dùng Sum, Count hay Average cho câu hỏi đang hỏi.
- Ẩn hoặc loại dữ liệu nhận dạng cá nhân trước khi chia sẻ bảng tổng hợp.
