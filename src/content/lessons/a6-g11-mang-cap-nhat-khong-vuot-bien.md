---
title: "Thử lỗi: Tìm và sửa truy cập ngoài biên mảng"
summary: "Tin học 11 CS · Thực hành mảng: Với danh sách n phần tử, chỉ số hợp lệ
  từ 0 đến n−1. Vòng `range(n)` tạo đúng n chỉ số 0…n−1; dùng cận lớn hơn dễ gây
  IndexError."
grades:
  - 11
topic: Tin học 11 CS · Thực hành mảng
keywords:
  - lớp 11
  - Tin học 11 CS · Thực hành mảng
  - thực hành
  - bài luyện
  - Kết nối tri thức
---

## Mục tiêu học tập

- Giải thích được trọng tâm của Tin học 11 CS · Thực hành mảng.
- Áp dụng kiến thức vào tình huống mới bằng lập luận có thể kiểm tra.
- Tạo được bằng chứng học tập và nêu giới hạn của kết luận.

## Kiến thức trọng tâm

Với danh sách n phần tử, chỉ số hợp lệ từ 0 đến n−1. Vòng `range(n)` tạo đúng n chỉ số 0…n−1; dùng cận lớn hơn dễ gây IndexError.

## Ví dụ có hướng giải

Duyệt `for i in range(len(a))` là an toàn cho từng phần tử; truy cập `a[len(a)]` luôn vượt biên.

## Nhiệm vụ luyện tập

Sửa ý tưởng duyệt danh sách để so mỗi phần tử với phần tử kế bên mà không đọc qua cuối.

### Gợi ý đáp án

Duyệt i từ 0 đến `len(a)-2`, vì cần `a[i+1]`. Nếu danh sách dưới hai phần tử, không có cặp kề để so.

## Tự rà soát

- Mã xử lí đúng danh sách rỗng/nhỏ mà không truy cập phần tử không tồn tại.
- Ba ca biên và trace chỉ số.
- Bài luyện tập trung biên mảng, không chép mã trong sách.
