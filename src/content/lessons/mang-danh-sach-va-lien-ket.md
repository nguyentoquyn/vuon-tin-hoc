---
title: "Mảng, danh sách và danh sách liên kết"
summary: "Biểu diễn dữ liệu một chiều, hai chiều và bằng nút nối; chọn cách tổ chức theo thao tác cần thực hiện."
grades: [11]
topic: "Tổ chức dữ liệu trong chương trình"
keywords: ["lớp 11", "mảng", "danh sách", "danh sách liên kết", "Python", "mô-đun"]
---

## Sau bài này

- Truy cập dữ liệu một chiều và hai chiều bằng chỉ số.
- Mô tả nút và liên kết trong danh sách liên kết đơn.
- Chọn cấu trúc dữ liệu theo kiểu thao tác cần làm và chia chương trình thành hàm nhỏ.

## Dãy một chiều và bảng hai chiều

Trong Python, `list` là một kiểu danh sách co giãn. Ta có thể dùng nó để học cách làm việc với dãy hoặc mô phỏng mảng trong chương trình. Một số ngôn ngữ hoặc môi trường khác có mảng kích thước cố định, vì vậy không nên cho rằng mọi mảng đều hoạt động giống hệt `list` của Python.

```python
diem = [8, 6, 9]       # ba giá trị theo thứ tự
print(diem[0])         # → 8

diem_theo_mon = [
    [8, 7],             # điểm hai môn của bạn thứ nhất
    [9, 10],            # điểm hai môn của bạn thứ hai
]
print(diem_theo_mon[1][0])  # → 9
```

Chỉ số bắt đầu từ 0. Trong `diem_theo_mon[1][0]`, chỉ số 1 chọn hàng thứ hai (bạn thứ hai), rồi chỉ số 0 chọn cột đầu tiên (môn thứ nhất). Đổi thành `[0][1]` sẽ lấy điểm 7 của bạn thứ nhất ở môn thứ hai.

## Danh sách liên kết đơn

Danh sách liên kết gồm các **nút**. Mỗi nút chứa một giá trị và một liên kết tới nút sau. Nút cuối trỏ tới `None`.

```python
class Nut:
    def __init__(self, gia_tri):
        self.gia_tri = gia_tri
        self.ke_tiep = None


dau = Nut("A")
dau.ke_tiep = Nut("B")
dau.ke_tiep.ke_tiep = Nut("C")

gia_tri = []
hien_tai = dau
while hien_tai is not None:
    gia_tri.append(hien_tai.gia_tri)
    hien_tai = hien_tai.ke_tiep
assert gia_tri == ["A", "B", "C"]
```

Muốn đi tới nút thứ ba, ta bắt đầu từ đầu và theo liên kết. Trong khi đó, danh sách Python cho phép truy cập trực tiếp theo chỉ số. Chèn một nút sau nút đã biết trong danh sách liên kết có thể chỉ cần đổi liên kết, còn tìm nút ở vị trí đó vẫn phải đi qua các nút trước.

## Tách thao tác thành hàm

Một mô-đun nhỏ nên đặt tên rõ và có nhiệm vụ hẹp, chẳng hạn hàm tính điểm trung bình hoặc hàm đọc các nút. Tách thao tác giúp kiểm thử riêng, sửa lỗi dễ hơn và dùng lại được. Trước khi chọn cấu trúc, hãy hỏi: chương trình thường truy cập theo chỉ số, đi lần lượt, hay chèn/xóa ở vị trí đã biết?

## Thực hành và tự kiểm tra

Tạo bảng hai hàng, ba cột cho hai đội và ba lượt chơi. Viết một hàm nhận danh sách điểm và trả về tổng của một hàng. Vẽ ba nút `X → Y → Z`, rồi thêm nút `W` giữa `X` và `Y` bằng cách đổi liên kết.

1. Biểu thức nào lấy giá trị ở hàng thứ hai, cột thứ nhất trong `diem_theo_mon`?
2. Danh sách liên kết dùng gì để biết nút kế tiếp?
3. Khi muốn lấy nhanh phần tử thứ 100, cấu trúc nào trong hai ví dụ thường thuận tiện hơn?

### Đáp án gợi ý

1. `diem_theo_mon[1][0]`.
2. Một liên kết từ nút hiện tại tới nút kế tiếp.
3. Danh sách Python truy cập bằng chỉ số thường thuận tiện hơn; danh sách liên kết cần lần theo các nút trước đó.
