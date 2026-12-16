---
title: "Thực hành: Tạo bảng và ràng buộc dữ liệu cơ bản"
summary: "Tin học 11 ICT · Tạo CSDL: Kiểu dữ liệu, khóa chính, NOT NULL và kiểm
  tra miền giúp dữ liệu tuân theo quy tắc. Ràng buộc nên phản ánh yêu cầu thật;
  quá chặt có thể chặn dữ liệu hợp lệ."
grades:
  - 11
topic: Tin học 11 ICT · Tạo CSDL
keywords:
  - lớp 11
  - Tin học 11 ICT · Tạo CSDL
  - thực hành
  - bài luyện
  - Kết nối tri thức
---

## Mục tiêu học tập

- Giải thích được trọng tâm của Tin học 11 ICT · Tạo CSDL.
- Áp dụng kiến thức vào tình huống mới bằng lập luận có thể kiểm tra.
- Tạo được bằng chứng học tập và nêu giới hạn của kết luận.

## Kiến thức trọng tâm

Kiểu dữ liệu, khóa chính, NOT NULL và kiểm tra miền giúp dữ liệu tuân theo quy tắc. Ràng buộc nên phản ánh yêu cầu thật; quá chặt có thể chặn dữ liệu hợp lệ.

## Ví dụ có hướng giải

Cột so_luong là số nguyên không âm; mã không rỗng và duy nhất. Trước khi đặt giới hạn tối đa, cần có căn cứ từ nghiệp vụ.

## Nhiệm vụ luyện tập

Đề xuất kiểu/ràng buộc cho bảng thiết bị gồm mã, tên, ngày nhập và trạng thái đang dùng.

### Gợi ý đáp án

Mã chuỗi PK; tên text NOT NULL; ngày nhập kiểu DATE; trạng thái có tập giá trị cho phép. Kiểu cụ thể phụ thuộc DBMS.

## Tự rà soát

- Ràng buộc từ chối dữ liệu sai nhưng chấp nhận ví dụ hợp lệ.
- Schema và bảng ca thử.
- Không nhập thông tin thiết bị thật nếu chưa được phép.
