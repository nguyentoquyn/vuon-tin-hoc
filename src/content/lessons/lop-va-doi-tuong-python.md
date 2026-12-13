---
title: "Gom dữ liệu và hành vi bằng lớp Python"
summary: "Tạo một lớp nhỏ để mỗi đối tượng giữ trạng thái riêng và cung cấp thao tác phù hợp."
grades: [10]
topic: "Lập trình cơ bản"
keywords: ["lớp 10", "Python", "class", "object", "trạng thái", "phương thức"]
---

## Sau bài này

- Phân biệt lớp như bản mô tả với đối tượng được tạo từ lớp.
- Dùng __init__ để khởi tạo trạng thái của một đối tượng.
- Dùng self để đọc hoặc thay đổi trạng thái đó qua phương thức.

## Một khuôn chung, nhiều đối tượng

Lớp mô tả dữ liệu và hành vi chung. Mỗi đối tượng được tạo từ lớp có thể giữ trạng thái riêng. Ta thử mô hình hóa một bộ đếm:

~~~python
class BoDem:
    def __init__(self, bat_dau=0):
        self.gia_tri = bat_dau

    def tang(self):
        self.gia_tri += 1


a = BoDem()
b = BoDem(10)
a.tang()
assert a.gia_tri == 1
assert b.gia_tri == 10
~~~

__init__ chạy khi tạo đối tượng. Tham số self là đối tượng đang nhận lời gọi phương thức; Python truyền đối tượng đó tự động. a và b có trạng thái riêng dù cùng được tạo từ lớp BoDem.

## Giữ quy tắc gần dữ liệu

Ta có thể đặt thao tác liên quan trong lớp, thay vì sửa thuộc tính ở nhiều nơi. Với bài toán nhỏ, từ điển hoặc hàm riêng có thể đủ; lớp hữu ích khi một đối tượng có nhiều trạng thái và hành vi liên quan.

Tránh tạo lớp chỉ để bọc một giá trị duy nhất nếu không có lợi ích rõ ràng. Tên lớp thường viết hoa đầu từ (BoDem), còn tên biến/phương thức thường viết thường với dấu gạch dưới (gia_tri, tang).

## Thực hành và tự kiểm tra

Viết lớp HinhChuNhat nhận chiều dài và chiều rộng trong __init__, rồi có phương thức dien_tich() trả về tích hai số.

1. self trong dien_tich chỉ tới đâu?
2. Nếu tạo hai hình chữ nhật, vì sao đổi chiều dài hình thứ nhất không làm đổi hình thứ hai?
3. Khi nào một hàm riêng có thể đơn giản hơn một lớp?

### Đáp án gợi ý

1. Tới đối tượng đang gọi phương thức.
2. Mỗi đối tượng giữ thuộc tính riêng.
3. Khi chỉ cần một phép biến đổi nhỏ và không cần nhóm nhiều trạng thái với hành vi.
