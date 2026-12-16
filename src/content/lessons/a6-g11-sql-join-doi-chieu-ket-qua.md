---
title: "Thực hành SQL: Ghép hai bảng và kiểm tra trùng hàng"
summary: "Tin học 11 ICT · Truy vấn liên kết bảng: JOIN ghép hàng theo khóa
  chung. Nếu một bên có nhiều hàng khớp, kết quả có thể nhân số dòng; cần hiểu
  quan hệ và dự đoán số kết quả trước khi tin bảng đầu ra."
grades:
  - 11
topic: Tin học 11 ICT · Truy vấn liên kết bảng
keywords:
  - lớp 11
  - Tin học 11 ICT · Truy vấn liên kết bảng
  - thực hành
  - bài luyện
  - Kết nối tri thức
---

## Mục tiêu học tập

- Giải thích được trọng tâm của Tin học 11 ICT · Truy vấn liên kết bảng.
- Áp dụng kiến thức vào tình huống mới bằng lập luận có thể kiểm tra.
- Tạo được bằng chứng học tập và nêu giới hạn của kết luận.

## Kiến thức trọng tâm

JOIN ghép hàng theo khóa chung. Nếu một bên có nhiều hàng khớp, kết quả có thể nhân số dòng; cần hiểu quan hệ và dự đoán số kết quả trước khi tin bảng đầu ra.

## Ví dụ có hướng giải

Một học sinh có ba lượt mượn sẽ xuất hiện ba lần khi ghép HọcSinh với LuotMuon. Đó là kết quả đúng nếu cần xem từng lượt, không phải bản ghi trùng tự động.

## Nhiệm vụ luyện tập

Ghép tên sách với từng lượt mượn; chọn cột và nêu vì sao một sách có thể hiện nhiều hàng.

### Gợi ý đáp án

JOIN Sach với LuotMuon qua ma_sach; chọn ten_sach, ma_nguoi_muon, ngay_muon. Một sách có nhiều lượt nên lặp tên sách theo mỗi lượt là hợp lệ.

## Tự rà soát

- Số hàng sau JOIN được giải thích bằng quan hệ.
- Sơ đồ hai bảng, truy vấn và số hàng dự kiến/thực tế.
- Cú pháp JOIN phổ biến nhưng môi trường lớp có thể khác.
