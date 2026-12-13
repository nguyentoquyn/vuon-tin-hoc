---
title: "Thiết kế hàm Python thuần và dễ kiểm tra"
summary: "Tách phép tính không đổi trạng thái bên ngoài khỏi thao tác đọc, ghi và cập nhật dữ liệu."
grades: [10]
topic: "Hàm thuần và tác dụng phụ trong Python"
keywords: ["lớp 10","Python","hàm thuần","tác dụng phụ","thiết kế hàm"]
---

## Mục tiêu

- Phân biệt hàm chỉ tính kết quả với hàm có tác dụng phụ.
- Viết một hàm nhận dữ liệu qua tham số và trả kết quả.
- Tách thao tác vào ra khỏi quy tắc xử lý.

## Giải thích

Một **hàm thuần** cho cùng kết quả khi nhận cùng đầu vào và không âm thầm thay đổi trạng thái bên ngoài. Nó không đọc tệp, sửa danh sách dùng chung, in ra màn hình hay gọi mạng. Hàm có tác dụng phụ vẫn cần trong chương trình, nhưng tách riêng giúp biết lúc nào dữ liệu bị thay đổi.

Thiết kế thường dễ kiểm tra hơn khi có luồng: đọc dữ liệu → gọi hàm tính → ghi hoặc hiển thị kết quả. Hàm thuần có thể được kiểm tra bằng vài cặp đầu vào/kết quả mà không cần tạo tệp hay mạng. Không phải hàm nào cũng cần thuần; mục tiêu là đặt ranh giới rõ ràng.

## Ví dụ

~~~python
def gia_sau_giam(gia, phan_tram):
    return gia * (100 - phan_tram) / 100

gia_goc = 240
gia_moi = gia_sau_giam(gia_goc, 15)
print(gia_moi)
~~~

Hàm không sửa gia_goc và không tự in. Có thể gọi nó trong kiểm thử với nhiều giá trị mà không cần chuẩn bị thiết bị hay tệp.

## Luyện tập

1. Hàm nhận danh sách rồi sắp xếp trực tiếp danh sách đó có tác dụng phụ không?
2. Hàm tính diem * he_so rồi trả kết quả có dễ kiểm thử không? Vì sao?
3. Nên đặt lệnh đọc tệp ở trong hàm tính thuần hay ở lớp gọi bên ngoài?

## Đáp án gợi ý

1. Có, vì nó làm thay đổi đối tượng được truyền vào.
2. Có; đầu vào và kết quả rõ, không cần trạng thái bên ngoài.
3. Đọc tệp ở lớp gọi bên ngoài rồi truyền dữ liệu vào hàm tính.

