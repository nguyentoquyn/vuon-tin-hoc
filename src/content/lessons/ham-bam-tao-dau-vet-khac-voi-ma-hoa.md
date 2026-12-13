---
title: "Dấu vết băm khác với mã hóa bí mật"
summary: "Phân biệt dấu vết kiểm tra nội dung với dữ liệu có thể giải mã bằng khóa."
grades: [5]
topic: "Hàm băm và tính toàn vẹn"
keywords: ["lớp 5","Hàm băm và tính toàn vẹn","ham bam tao dau vet khac voi ma hoa"]
---

## Mục tiêu
- Mô tả dấu vết băm như giá trị tóm tắt.
- Nhận ra băm không nhằm khôi phục nội dung gốc.
- Dùng hai dấu vết để phát hiện tệp đã đổi.

## Giải thích
Hàm băm biến dữ liệu thành một giá trị tóm tắt có độ dài cố định. Nếu nội dung đổi, dấu vết thường đổi theo. Băm dùng để so sánh tính toàn vẹn, không phải để giấu rồi mở lại nội dung; ta không giải ngược dấu vết để lấy tệp. Hệ thống thực tế cần thuật toán an toàn, còn ví dụ trên lớp chỉ minh họa ý tưởng.

## Ví dụ cụ thể
Giáo viên cung cấp dấu vết của tệp bài tập. Sau khi tải, em so dấu vết tệp với giá trị đã cho; nếu khác, báo giáo viên.

## Bài luyện tập
Một tệp có dấu vết H1 trước khi sửa và H2 sau khi sửa. Điều này cho biết chắc chắn toàn bộ tệp sai hay chỉ cho biết điều gì?

### Đáp án
Nó cho biết nội dung tạo ra dấu vết khác đã thay đổi. Cần nguồn tin cậy để diễn giải và không thể kết luận phần nào đổi chỉ từ hai dấu vết.

