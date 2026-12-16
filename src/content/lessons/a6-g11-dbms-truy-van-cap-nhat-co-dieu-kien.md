---
title: "Bài thực hành: Cập nhật có điều kiện và đối chiếu số hàng"
summary: "Tin học 11 ICT · Cập nhật dữ liệu: Lệnh cập nhật không có điều kiện có
  thể sửa mọi hàng. Trước khi thực hiện, chạy truy vấn SELECT cùng điều kiện để
  xem phạm vi, sao lưu bản thử và kiểm tra số hàng sau."
grades:
  - 11
topic: Tin học 11 ICT · Cập nhật dữ liệu
keywords:
  - lớp 11
  - Tin học 11 ICT · Cập nhật dữ liệu
  - thực hành
  - bài luyện
  - Kết nối tri thức
---

## Mục tiêu học tập

- Giải thích được trọng tâm của Tin học 11 ICT · Cập nhật dữ liệu.
- Áp dụng kiến thức vào tình huống mới bằng lập luận có thể kiểm tra.
- Tạo được bằng chứng học tập và nêu giới hạn của kết luận.

## Kiến thức trọng tâm

Lệnh cập nhật không có điều kiện có thể sửa mọi hàng. Trước khi thực hiện, chạy truy vấn SELECT cùng điều kiện để xem phạm vi, sao lưu bản thử và kiểm tra số hàng sau.

## Ví dụ có hướng giải

Muốn đổi trạng thái một thiết bị mã D12, xem trước hàng D12; sau UPDATE đối chiếu chỉ một hàng đổi, rồi kiểm tra trường khác còn nguyên.

## Nhiệm vụ luyện tập

Mô tả quy trình an toàn khi tăng 5% mức phí cho các bản ghi thuộc nhóm “A” trong dữ liệu giả.

### Gợi ý đáp án

Chạy SELECT lọc nhóm A và đếm hàng; sao lưu; chạy UPDATE đúng điều kiện trên bản thử; đối chiếu từng mức; nếu sai, rollback/khôi phục theo DBMS.

## Tự rà soát

- Có WHERE rõ và số hàng thực tế khớp dự kiến.
- Câu truy vấn xem trước và bảng kết quả sau.
- Không chạy UPDATE/DELETE trên dữ liệu thật dùng chung.
