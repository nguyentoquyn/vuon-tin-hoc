---
title: "Tra đơn giá từ bảng bằng VLOOKUP"
summary: "Tìm dữ liệu theo mã trong cột đầu của bảng tra và kiểm tra khi mã không tồn tại."
grades: [10]
topic: "Chuyên đề Tin học ứng dụng · Bảng tính"
keywords: ["lớp 10", "Chuyên đề ICT", "VLOOKUP", "tra cứu", "bảng tính"]
---

## Sau bài này

- Xác định cột khóa và cột kết quả trong bảng tra.
- Dùng VLOOKUP với kiểu khớp chính xác khi tra mã.
- Kiểm tra phạm vi bảng và phản hồi khi không tìm thấy mã.

## Bảng tra cần có quy ước rõ

Giả sử một câu lạc bộ quản lí gói vật liệu bằng bảng `A2:B5`: cột A là mã gói, cột B là giá. Mã `G1` ở ô `D2` cần trả về giá trong cột B. Công thức mẫu là `=VLOOKUP(D2;$A$2:$B$5;2;FALSE)`. `2` là số thứ tự cột kết quả tính từ cột đầu của vùng tra; `FALSE` yêu cầu khớp chính xác. Dấu `$` giữ vùng khi sao chép công thức xuống các dòng khác.

VLOOKUP tìm trong cột đầu tiên của vùng. Nếu mã bị thiếu hoặc viết sai, có thể xuất hiện `#N/A`; không nên thay lỗi bằng số 0 nếu điều đó khiến báo cáo hiểu nhầm là có giá bằng không. Có thể bọc bằng `IFERROR` để hiển thị lời nhắc dễ hiểu sau khi công thức tra cứu đã được kiểm thử.

## Quy trình

1. Làm sạch mã: một mã cho một mặt hàng, không có khoảng trắng thừa.
2. Đặt cột mã ở đầu vùng tra, cột giá ở bên phải.
3. Chọn khớp chính xác cho mã phân loại.
4. Khóa địa chỉ vùng tra, nhưng để ô cần tra thay đổi khi sao chép.
5. Thử mã có trong bảng, mã không tồn tại và mã trống.

**Đáp án:** với `G2` có giá 70 000 trong cột B, tra `G2` phải trả 70 000; tra `G9` không có trong danh mục cần hiện lỗi hoặc lời nhắc “chưa có mã”, không tự trả một giá gần giống.
