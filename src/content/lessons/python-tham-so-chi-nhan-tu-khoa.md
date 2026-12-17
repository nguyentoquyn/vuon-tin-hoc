---
title: "Đặt tham số bắt buộc truyền theo tên trong Python"
summary: "Thêm dấu sao để các tùy chọn dễ hiểu và tránh nhầm thứ tự khi gọi hàm."
grades: [10]
topic: "Thiết kế chữ ký hàm Python"
keywords: ["lớp 10", "keyword-only", "tham số", "đối số", "giá trị mặc định"]
---

## Mục tiêu

- Đọc vai trò của dấu `*` trong một chữ ký hàm.
- Gọi hàm với tham số buộc phải nêu tên.
- Phân biệt yêu cầu truyền theo tên với yêu cầu phải cung cấp giá trị.

## Giải thích

Trong chữ ký hàm, dấu `*` đứng riêng đánh dấu rằng những tham số còn lại chỉ nhận giá trị theo tên. Tham số phía sau có thể bắt buộc hoặc có giá trị mặc định. Tên thích hợp giúp người đọc hiểu từng số mà không phải nhớ thứ tự.

Nếu tham số sau dấu sao không có mặc định, người gọi phải cung cấp nó dưới dạng `ten=gia_tri`. Nếu có mặc định, có thể bỏ qua đối số đó hoặc ghi rõ tên khi cần thay giá trị.

## Ví dụ

Hàm tính sức chứa một kệ yêu cầu ghi rõ số khay và số ngăn trên khay để hai con số không bị nhầm.

```python
def suc_chua(ke, *, so_khay, ngan_moi_khay=3):
    return f"{ke}: {so_khay * ngan_moi_khay} ngăn"

print(suc_chua("Kệ H", so_khay=4))  # → Kệ H: 12 ngăn
print(suc_chua("Kệ M", ngan_moi_khay=2, so_khay=5))  # → Kệ M: 10 ngăn
```

## Luyện tập

1. Vì sao `suc_chua("Kệ H", 4, 3)` phát sinh `TypeError`?
2. Viết lời gọi tính sức chứa Kệ R với 6 khay, giữ 3 ngăn mỗi khay.

## Đáp án gợi ý

1. Hai tham số sau dấu `*` cần được truyền theo tên. Lời gọi chỉ truyền được `ke` theo vị trí.
2. `suc_chua("Kệ R", so_khay=6)` dùng giá trị mặc định và trả `"Kệ R: 18 ngăn"`.

Xem [cheatsheet của bài](/cheatsheet/python-tham-so-chi-nhan-tu-khoa/).
