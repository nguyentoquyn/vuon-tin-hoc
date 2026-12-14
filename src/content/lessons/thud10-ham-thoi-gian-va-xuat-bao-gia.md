---
title: "Dùng hàm thời gian và xuất biểu mẫu thành phẩm"
summary: "Tự điền ngày/giờ bằng TODAY và NOW, định dạng bản in rồi xuất một bản chia sẻ đã kiểm tra."
grades: [10]
topic: "Chuyên đề Tin học ứng dụng · Bảng tính"
keywords: ["lớp 10", "Chuyên đề ICT", "TODAY", "NOW", "ngày giờ", "PDF"]
---

## Sau bài này

- Phân biệt TODAY trả ngày hiện tại với NOW trả ngày và giờ hiện tại.
- Định dạng ô thời gian và kiểm tra cách công thức cập nhật.
- Thiết lập vùng in, xem trước và xuất bản sản phẩm.

## Thời gian trong bảng tính

`=TODAY()` trả ngày hiện tại; `=NOW()` trả cả ngày và giờ. Hai hàm có thể tự cập nhật khi bảng tính tính toán lại, nên giá trị nhìn thấy hôm nay không nhất thiết là dấu thời gian cố định cho lần tạo báo giá. Chọn định dạng ô để hiện ngày/giờ mong muốn; định dạng chỉ đổi cách hiển thị, không đổi dữ liệu nền.

Ví dụ giả định: nếu ngày lập ở `B2`, hạn dùng sau 14 ngày có thể tính bằng `=B2+14`. Kiểm tra xem B2 là giá trị ngày hợp lệ, không phải chuỗi văn bản. Nếu cần bản ghi ngày lập cố định, hãy làm theo quy trình của nhóm/giáo viên để ghi nhận giá trị đã chốt và giữ bản có công thức riêng.

## Xuất bản

1. Kiểm tra các công thức, mã và tổng cuối.
2. Dùng `TODAY()`/`NOW()` theo yêu cầu; định dạng ô rõ ràng.
3. Chọn vùng in, hướng trang và khổ giấy; xem trước toàn bộ trang.
4. Xuất sang PDF hoặc định dạng được yêu cầu.
5. Mở tệp xuất, kiểm tra ngày, đơn vị tiền, cột bị cắt và dòng tổng.

Tên hàm/dấu phân cách phụ thuộc ngôn ngữ phần mềm. Nên thử trên bản sao trước khi thay công thức của sản phẩm đang dùng.

**Câu hỏi:** tại sao nên mở tệp PDF sau khi xuất thay vì chỉ nhìn nút “hoàn tất”? **Đáp án:** PDF có thể bị cắt cột, sang trang sai hoặc định dạng ngày không như dự kiến.
