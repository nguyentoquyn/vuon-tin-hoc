---
title: "Thực hành quay lui: Cắt nhánh khi vi phạm ràng buộc"
summary: "Chuyên đề Tin học 11 CS · Quay lui: Quay lui thử lựa chọn, mở rộng
  trạng thái và hoàn tác. Nếu một phần lựa chọn đã vi phạm ràng buộc không thể
  sửa về sau, cắt nhánh sớm để giảm tìm kiếm."
grades:
  - 11
topic: Chuyên đề Tin học 11 CS · Quay lui
keywords:
  - lớp 11
  - Chuyên đề Tin học 11 CS · Quay lui
  - thực hành
  - bài luyện
  - Kết nối tri thức
---

## Nhiệm vụ của bạn

Trong bài tìm chuỗi nhị phân không có hai số 1 kề nhau, nêu khi nào không cần mở rộng nhánh.

**Tiêu chí hoàn thành**

Mọi nhánh bị loại đều không thể tạo lời giải hợp lệ.

## Kiến thức trọng tâm

Quay lui thử lựa chọn, mở rộng trạng thái và hoàn tác. Nếu một phần lựa chọn đã vi phạm ràng buộc không thể sửa về sau, cắt nhánh sớm để giảm tìm kiếm.

## Ví dụ có hướng giải

Xếp lịch hai phòng: khi hai hoạt động trùng giờ bị gán cùng phòng, nhánh hiện tại không thể thành lời giải hợp lệ; hoàn tác và thử phòng khác.

## Gợi ý đáp án

Không mở rộng nếu lựa chọn vừa thêm là 1 trong khi ký tự cuối hiện tại cũng là 1. Nhánh đó đã vi phạm điều kiện và mọi hậu tố đều không sửa được cặp kề.

## Sản phẩm và lưu ý

- Cây tìm kiếm nhỏ với nhãn thử/cắt.
- Dùng n nhỏ để có thể kiểm tra vét cạn.
