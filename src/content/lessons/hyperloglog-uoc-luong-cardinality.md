---
title: "HyperLogLog – Ước lượng số giá trị phân biệt"
summary: "Dùng nhiều thanh ghi nhỏ để ước lượng cardinality của luồng lớn mà không lưu mọi giá trị."
grades: [12]
topic: "Ước lượng dữ liệu phân biệt trên luồng"
keywords: ["lớp 12", "HyperLogLog", "cardinality", "ước lượng", "dữ liệu luồng"]
---

## Mục tiêu

- Phân biệt đếm số bản ghi với đếm số giá trị riêng biệt.
- Mô tả vai trò của hash và các thanh ghi trong một ước lượng cardinality.
- Nêu rằng kết quả là xấp xỉ, có sai số và không thể liệt kê các phần tử.

## Đếm gần đúng với bộ nhớ nhỏ

Muốn biết có bao nhiêu người dùng riêng đã truy cập trang, không thể chỉ đếm mọi lượt vì một người có thể truy cập nhiều lần. Cách chính xác có thể lưu tập hợp mọi mã người dùng, nhưng bộ nhớ tăng theo số người khác nhau. HyperLogLog băm mỗi mã, dùng phần đầu của hash chọn một thanh ghi, rồi cập nhật thanh ghi theo một đặc trưng của phần bit còn lại, như độ dài chuỗi số 0 đầu tiên.

Nhiều thanh ghi cùng nhau tạo ước lượng thống kê về số giá trị khác nhau. Bộ nhớ phụ thuộc số thanh ghi đã chọn, không tăng tuyến tính theo tổng số bản ghi. Kết quả có sai số; cách triển khai cần hash phân bố đủ đều và thường có hiệu chỉnh cho tập nhỏ. Không dùng kết quả gần đúng làm danh sách người dùng hoặc số tiền chính xác.

## Ví dụ

Một trang nhận 100.000 lượt mở nhưng một phần người dùng quay lại nhiều lần. HyperLogLog với số thanh ghi cố định báo khoảng 18.700 người dùng riêng. Kết quả có thể hơi cao hoặc thấp; nó hữu ích để theo dõi quy mô theo ngày, còn báo cáo cần con số chính xác phải dùng dữ liệu phù hợp khác.

## Luyện tập

1. Một người mở trang 20 lần. Khi đếm lượt mở và đếm người dùng riêng, đóng góp của người đó khác nhau ra sao?
2. Vì sao HyperLogLog không thể cho biết mã cụ thể của tất cả người dùng đã xuất hiện?

## Đáp án gợi ý

1. Đếm lượt mở tăng 20; số người dùng riêng chỉ tăng 1 nếu đó là người mới trong khoảng thống kê.
2. Cấu trúc chỉ giữ các thanh ghi tóm tắt từ hash, không lưu danh sách đầy đủ giá trị gốc.

Xem [cheatsheet của bài](/cheatsheet/hyperloglog-uoc-luong-cardinality/).
