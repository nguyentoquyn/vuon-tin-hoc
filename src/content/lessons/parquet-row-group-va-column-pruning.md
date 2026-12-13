---
title: "Parquet bỏ qua cột và nhóm dòng không cần đọc"
summary: "Dùng lưu trữ theo cột và thống kê từng row group để giảm dữ liệu quét."
grades: [12]
topic: "Định dạng cột cho phân tích dữ liệu lớn"
keywords: ["lớp 12", "Parquet", "columnar", "row group", "column pruning"]
---

## Mục tiêu

- Phân biệt lưu dữ liệu theo cột với cách lưu từng hàng liên tiếp.
- Chọn cột cần đọc cho truy vấn phân tích.
- Dùng thống kê của nhóm dòng để bỏ qua nhóm không thể thỏa điều kiện.

## Chỉ đọc phần truy vấn cần

Parquet là một định dạng tệp dạng cột thường dùng cho phân tích. Tệp được chia thành row group; trong mỗi nhóm có các chunk dữ liệu theo từng cột. Nếu truy vấn chỉ cần thời gian và nhiệt độ, bộ đọc có thể bỏ qua cột ghi chú hoặc tên thiết bị. Thống kê như giá trị nhỏ nhất và lớn nhất trong row group còn có thể giúp bỏ nhóm không thể chứa ngày cần tìm.

Lưu dạng cột phù hợp khi đọc một số cột trên nhiều hàng, nhưng không phải lựa chọn tốt nhất cho mọi kiểu cập nhật từng bản ghi. Thống kê chỉ giúp bỏ nhóm nếu dữ liệu được sắp/ghi có bố cục đủ hữu ích; nó không thay cho điều kiện lọc chính xác.

## Ví dụ

Một tệp Parquet có cột ngày, nhiệt độ, độ ẩm và ghi chú. Báo cáo chỉ cần nhiệt độ tháng 6. Bộ đọc có thể bỏ cột độ ẩm và ghi chú; nếu row group có min ngày tháng 5 và max ngày tháng 5, nhóm đó không cần đọc cho báo cáo tháng 6.

## Luyện tập

1. Truy vấn chỉ cần mã phòng và nhiệt độ. Có cần đọc cột ghi chú dài không?
2. Một row group có ngày nhỏ nhất 1/5 và lớn nhất 31/5. Truy vấn tháng 6 có cần đọc nhóm đó nếu thống kê đáng tin?

## Đáp án gợi ý

1. Không; có thể chỉ đọc các cột được truy vấn dùng.
2. Không; toàn bộ nhóm nằm ngoài khoảng tháng 6 theo thống kê.

Xem [cheatsheet của bài](/cheatsheet/parquet-row-group-va-column-pruning/).
