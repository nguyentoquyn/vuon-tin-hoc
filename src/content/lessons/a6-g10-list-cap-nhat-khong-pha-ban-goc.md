---
title: "Bài tập: Cập nhật danh sách và tránh sửa nhầm dữ liệu"
summary: "Tin học 10 · Thao tác với danh sách: append thêm cuối danh sách; pop
  lấy phần tử theo vị trí; remove xóa theo giá trị. Gán hai tên cho cùng danh
  sách tạo tham chiếu chung, còn `copy()` tạo bản sao nông mới."
grades:
  - 10
topic: Tin học 10 · Thao tác với danh sách
keywords:
  - lớp 10
  - Tin học 10 · Thao tác với danh sách
  - thực hành
  - bài luyện
  - Kết nối tri thức
---

## Mục tiêu học tập

- Giải thích được trọng tâm của Tin học 10 · Thao tác với danh sách.
- Áp dụng kiến thức vào tình huống mới bằng lập luận có thể kiểm tra.
- Tạo được bằng chứng học tập và nêu giới hạn của kết luận.

## Kiến thức trọng tâm

append thêm cuối danh sách; pop lấy phần tử theo vị trí; remove xóa theo giá trị. Gán hai tên cho cùng danh sách tạo tham chiếu chung, còn `copy()` tạo bản sao nông mới.

## Ví dụ có hướng giải

Sau `b=a`, lệnh `b.append(5)` cũng làm a đổi. Dùng `b=a.copy()` nếu cần giữ một bản danh sách độc lập cho thao tác thử.

## Nhiệm vụ luyện tập

Một chương trình cần lọc danh sách điểm nhưng vẫn giữ dữ liệu gốc. Chọn cách tạo bản làm việc và nêu điều cần chú ý nếu có danh sách lồng.

### Gợi ý đáp án

Dùng `ban_lam=a.copy()` cho danh sách phẳng. Nếu phần tử bên trong là danh sách/đối tượng có thể sửa, bản sao nông vẫn dùng chung phần tử đó; cần cân nhắc sao chép sâu hoặc không sửa phần tử lồng.

## Tự rà soát

- Biết biến nào bị thay đổi sau thao tác.
- Trace hai biến và kết quả bản gốc/bản làm việc.
- Bài luyện tập trung cập nhật có chủ đích và tham chiếu danh sách.
