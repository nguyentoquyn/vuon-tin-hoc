---
title: "Data contract – Quy định và kiểm tra chất lượng dữ liệu"
summary: "Viết các điều kiện kiểm tra cấu trúc, miền giá trị và tính duy nhất trước khi phân tích."
grades: [12]
topic: "Chất lượng và xác thực dữ liệu"
keywords: ["lớp 12", "data contract", "schema", "data quality"]
---

## Sau bài này

- Viết điều kiện kiểm tra rõ ràng cho một bảng dữ liệu.
- Phân biệt vi phạm cấu trúc với giá trị bất thường.
- Quyết định dừng, cách ly hay xem lại bản ghi lỗi.

## Dữ liệu vào cũng cần hợp đồng

Trước khi tính kết quả, hãy xác định cột bắt buộc, kiểu dữ liệu, miền hợp lệ và khóa duy nhất. Ví dụ bảng điểm cần mã lớp dạng văn bản, điểm từ 0 đến 10 và mỗi hàng có mã bài kiểm tra. Mã lớp có thể lặp vì nhiều học sinh cùng lớp; mã bản ghi cần duy nhất.

```text
Kiểm tra schema: đủ cột ma_ban_ghi, ma_hoc_sinh, ma_bai_kiem_tra, ma_lop, diem
Kiểm tra miền: 0 <= diem <= 10
Kiểm tra bắt buộc: ma_hoc_sinh không rỗng
Kiểm tra khóa: mỗi ma_ban_ghi duy nhất
```

Một giá trị ngoài miền có thể do lỗi nhập, đơn vị khác hoặc quy tắc chưa được cập nhật. Hệ thống có thể dừng lô, đưa hàng vào vùng cách ly hoặc yêu cầu người phụ trách xem lại. Không tự xóa hàng lỗi nếu còn khả năng khôi phục. Các ngưỡng cần xuất phát từ định nghĩa dữ liệu, và báo cáo nên ghi số hàng đạt/không đạt cùng thời điểm kiểm tra.

## Tự luyện

Điểm `12` xuất hiện trong cột thang 0–10. Nêu hai cách xử lý có trách nhiệm trước khi dùng dữ liệu.

### Đáp án gợi ý

Đưa bản ghi vào vùng cần xem lại và kiểm tra nguồn/đơn vị; hoặc dừng lô theo quy tắc đã thống nhất. Không tự đổi 12 thành 10 nếu chưa rõ nguyên nhân.
