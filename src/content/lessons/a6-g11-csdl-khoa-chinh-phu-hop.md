---
title: "Bài tập: Chọn khóa chính ổn định cho bảng"
summary: "Tin học 11 · Cơ sở dữ liệu: Khóa chính nhận diện duy nhất một bản ghi,
  không rỗng và ít thay đổi. Tên hoặc số thứ tự hiển thị có thể trùng/thay đổi;
  mã nội bộ thường ổn định hơn nếu được quản lí đúng."
grades:
  - 11
topic: Tin học 11 · Cơ sở dữ liệu
keywords:
  - lớp 11
  - Tin học 11 · Cơ sở dữ liệu
  - thực hành
  - bài luyện
  - Kết nối tri thức
---

## Mục tiêu học tập

- Giải thích được trọng tâm của Tin học 11 · Cơ sở dữ liệu.
- Áp dụng kiến thức vào tình huống mới bằng lập luận có thể kiểm tra.
- Tạo được bằng chứng học tập và nêu giới hạn của kết luận.

## Kiến thức trọng tâm

Khóa chính nhận diện duy nhất một bản ghi, không rỗng và ít thay đổi. Tên hoặc số thứ tự hiển thị có thể trùng/thay đổi; mã nội bộ thường ổn định hơn nếu được quản lí đúng.

## Ví dụ có hướng giải

Hai học sinh cùng tên nên tên không phải khóa duy nhất. Mã giả `HS104` có thể nhận diện bản ghi nếu hệ thống đảm bảo không cấp trùng.

## Nhiệm vụ luyện tập

Chọn khóa cho bảng sách thư viện giữa tên sách, ISBN và mã bản sao; giải thích nếu có nhiều bản sao cùng tựa.

### Gợi ý đáp án

ISBN nhận diện phiên bản sách nhưng không nhận diện từng bản sao. Bảng bản sao cần mã bản sao riêng; bảng đầu sách có thể dùng ISBN nếu mọi mục đều có mã hợp lệ.

## Tự rà soát

- Mỗi khóa được chọn tương ứng đúng loại bản ghi.
- Bảng thuộc tính và lí do chọn khóa.
- Ví dụ mã/ISBN chỉ giả định, cần kiểm chứng nếu dùng dữ liệu thực.
