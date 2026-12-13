---
title: "Mô tả một bảng dữ liệu bằng từ điển trường"
summary: "Ghi ý nghĩa, đơn vị và giá trị được phép của từng cột trước khi thu thập dữ liệu."
grades: [6]
topic: "Thiết kế và diễn giải dữ liệu"
keywords: ["lớp 6", "trường dữ liệu", "đơn vị", "bảng dữ liệu", "quy tắc"]
---

## Sau bài này

- Viết được mô tả ngắn cho từng trường trong một bảng.
- Chọn tên trường, đơn vị và kiểu giá trị rõ ràng.
- Nêu quy tắc hợp lệ để người khác ghi dữ liệu nhất quán.

## Bảng cần có quy ước

Một bảng có thể gồm nhiều cột, nhưng tên cột ngắn như “cao”, “ngày” hay “loại” chưa nói đủ. Hai người có thể ghi cùng một phép đo theo đơn vị khác nhau, hoặc dùng “-” để chỉ những ý khác nhau. Từ điển trường là ghi chú mô tả cách hiểu mỗi cột.

Mỗi mô tả nên trả lời: trường này nói về điều gì, giá trị thuộc kiểu nào, có đơn vị gì, và giá trị nào được chấp nhận. Nếu có thông tin chưa đo được, hãy chọn một cách đánh dấu riêng và ghi rõ; không tự đổi chỗ trống thành số 0.

## Ví dụ: theo dõi cây con trong vườn

| Tên trường | Ý nghĩa | Kiểu và đơn vị | Quy tắc |
| --- | --- | --- | --- |
| ma_cay | Mã riêng của cây | Chữ và số | Không lặp |
| chieu_cao_cm | Chiều cao từ đất đến ngọn | Số nguyên, cm | Từ 0 đến 200 |
| ngay_do | Ngày đo | Ngày-tháng-năm | Không ghi ngày tương lai |
| tinh_trang | Tình trạng quan sát | Nhãn chữ | Chọn “khỏe”, “héo” hoặc “chưa rõ” |

Nếu một cây chưa được đo, ghi “chưa đo” theo quy ước của nhóm; không ghi 0 cm vì số 0 có nghĩa là đã đo và thấy chiều cao bằng 0.

## Luyện tập

Một nhóm ghi lượng mưa trong ngày bằng cột “mưa”. Hãy đề xuất tên trường tốt hơn, đơn vị và hai quy tắc kiểm tra. Vì sao nhóm cần ghi rõ đơn vị?

### Đáp án gợi ý

Có thể dùng “luong_mua_mm”, đơn vị milimét. Giá trị không âm; nếu chưa có số đo thì ghi “chưa đo” theo quy ước, không ghi 0. Đơn vị giúp người đọc phân biệt, chẳng hạn 12 mm với 12 cm.
