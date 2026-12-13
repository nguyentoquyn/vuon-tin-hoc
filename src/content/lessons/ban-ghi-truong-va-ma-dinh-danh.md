---
title: "Bản ghi, trường dữ liệu và mã định danh"
summary: "Đọc bảng dữ liệu như các bản ghi có trường và chọn mã giúp phân biệt từng bản ghi."
grades: [8]
topic: "Cấu trúc dữ liệu dạng bảng"
keywords: ["lớp 8", "bản ghi", "trường dữ liệu", "mã định danh", "bảng dữ liệu"]
---

## Sau bài này

- Phân biệt trường dữ liệu với bản ghi trong một bảng.
- Giải thích vì sao mỗi bản ghi cần mã định danh duy nhất.
- Chọn một trường phù hợp làm khóa chính trong ví dụ nhỏ.

## Cột mô tả, hàng ghi một đối tượng

Một bảng dữ liệu gồm các **trường** (các cột mô tả loại thông tin) và **bản ghi** (mỗi hàng chứa thông tin về một đối tượng). Ví dụ, thư viện lớp có thể lưu:

| ma_sach | ten_sach | the_loai |
| --- | --- | --- |
| S014 | Mây trắng | Truyện |
| S027 | Mây trắng | Thơ |
| S031 | Vườn nhỏ | Truyện |

`ma_sach`, `ten_sach` và `the_loai` là các trường; mỗi hàng là một bản ghi về một cuốn sách. Tên sách có thể trùng nhau, nên không phải lúc nào cũng dùng tên để chỉ đúng một cuốn.

Một **mã định danh duy nhất** giúp phân biệt bản ghi ngay cả khi vài trường mô tả giống nhau. Trong thiết kế cơ sở dữ liệu, trường được chọn để nhận diện duy nhất mỗi bản ghi thường gọi là **khóa chính**. Mã cần được cấp nhất quán, không bị dùng lại cho hai bản ghi khác nhau. Bài tập chỉ dùng dữ liệu giả; không cần ghi tên thật, địa chỉ hay thông tin riêng của bạn học.

## Ví dụ: tìm đúng cuốn sách

Hai cuốn đều có tên “Mây trắng”, nhưng mã `S014` và `S027` khác nhau. Nếu bạn mượn cuốn có mã `S027`, mã đó giúp thủ thư tìm đúng bản ghi mà không nhầm với cuốn còn lại.

## Thực hành: chọn trường nhận diện

Một câu lạc bộ lưu danh sách thiết bị mượn:

| ma_thiet_bi | ten_thiet_bi | mau_sac |
| --- | --- | --- |
| TB03 | Máy tính bảng | Đen |
| TB08 | Máy tính bảng | Đen |

1. Trường nào là trường dữ liệu? Mỗi hàng là gì?
2. Vì sao `ten_thiet_bi` không đủ để nhận diện một thiết bị?
3. Nếu thêm một thiết bị mới, em cần làm gì để mã định danh vẫn duy nhất?

### Đáp án gợi ý

1. Các trường là `ma_thiet_bi`, `ten_thiet_bi`, `mau_sac`; mỗi hàng là một bản ghi về một thiết bị.
2. Hai thiết bị có thể cùng tên, thậm chí cùng màu.
3. Cấp một mã mới chưa dùng, chẳng hạn `TB12`, theo quy tắc thống nhất của câu lạc bộ.
