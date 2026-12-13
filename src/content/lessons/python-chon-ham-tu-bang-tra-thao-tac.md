---
title: "Chọn hàm từ bảng tra thao tác Python"
summary: "Ánh xạ mã thao tác đã định nghĩa tới hàm xử lý và báo rõ mã không có trong bảng."
grades: [10]
topic: "Điều phối xử lý qua từ điển hàm"
keywords: ["lớp 10","Python","hàm","bảng tra","điều phối"]
---

## Mục tiêu

- Lưu tên hàm vào từ điển để gọi sau khi tra mã.
- Xử lý chính xác mã chưa có mà vẫn giữ nguyên dữ liệu đầu vào.

## Giải thích

Một từ điển Python có thể chứa các hàm làm giá trị. Khi khởi tạo, ghi tên hàm để lưu hàm. Khi nhận mã thao tác, tra bảng rồi thêm dấu ngoặc với đối số để chạy hàm đã chọn. Ghép mỗi mã với một thao tác mà chương trình đã định nghĩa trước.

Nếu mã có thể không tồn tại, dùng `bang.get(ma)` hoặc kiểm `ma in bang`. Chọn thông báo cho trường hợp mã lạ. Giữ chữ ký các hàm cùng dạng để điểm điều phối dễ đọc.

## Ví dụ

~~~python
def viet_hoa(text):
    return text.upper()

def dem_do_dai(text):
    return len(text)

thao_tac = {'hoa': viet_hoa, 'dem': dem_do_dai}
ham = thao_tac.get('dem')
if ham is not None:
    print(ham('Vuon'))  # 4
~~~

## Luyện tập

1. Nếu đổi mã thành `'hoa'`, ví dụ in kết quả gì?
2. Đoạn `{'hoa': viet_hoa('Vuon')}` lưu gì, và phải đổi thế nào mới lưu hàm?

### Đáp án gợi ý

1. `VUON`.
2. Đoạn đó gọi hàm ngay và lưu chuỗi `'VUON'`. Bỏ dấu ngoặc và đối số để ghi `{'hoa': viet_hoa}`.

Xem [cheatsheet của bài](/cheatsheet/python-chon-ham-tu-bang-tra-thao-tac/).
