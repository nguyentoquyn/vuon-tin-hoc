---
title: "Đối soát hai nguồn bằng khóa trước khi chốt số tổng"
summary: "Chỉ ra dòng thiếu, dòng thừa và dòng lệch giá trị dù hai tổng có thể bằng nhau."
grades: [12]
topic: "Đối soát dữ liệu giữa các hệ thống"
keywords: ["lớp 12", "đối soát", "khóa nghiệp vụ", "chênh lệch", "chất lượng dữ liệu"]
---

## Mục tiêu

- Đặt cùng phạm vi dữ liệu và khóa đối chiếu cho hai nguồn.
- Tách trường hợp thiếu một bên khỏi trường hợp cùng khóa nhưng giá trị khác.
- Giải thích vì sao tổng khớp cần đi cùng kiểm tra từng khóa.

## Giải thích

Trước khi so, xác nhận hai nguồn nói về cùng khoảng thời gian, cùng đơn vị và cùng loại sự kiện. Dùng khóa ổn định, chẳng hạn mã lượt in. Kiểm tra khóa có duy nhất trong phạm vi so. Sau đó chia thành mã chỉ có bên A, mã chỉ có bên B, mã có cả hai nhưng số đo khác và mã khớp.

Tổng chênh lệch có thể bằng 0 do một sai lệch bù cho một sai lệch khác. Đối chiếu từng mã giúp lưu được danh sách các dòng phải tìm nguyên nhân và quyết định cách sửa.

## Ví dụ

Nhật ký phòng in ghi `L1 = 8`, `L2 = 5`, `L3 = 2` trang. Sổ tổng hợp ghi `L1 = 7`, `L2 = 5`, `L4 = 3` trang. Cả hai tổng đều bằng 15. Khi so mã, `L1` lệch một trang, `L2` khớp, `L3` chỉ có ở nhật ký và `L4` chỉ có ở sổ tổng hợp.

## Luyện tập

1. Tính chênh lệch nhật ký trừ sổ tổng hợp cho `L1` trong ví dụ.
2. Nếu nhật ký có hai dòng cùng mã `L2`, cần kiểm tra gì trước khi so riêng dòng `L2`?

## Đáp án gợi ý

1. Chênh lệch là `8 − 7 = 1` trang.
2. Xác nhận hai dòng là các phần của cùng lượt hay bản ghi lặp. Sau đó gộp hoặc xử lý lặp theo đúng quy tắc trước khi đối chiếu khóa.

Xem [cheatsheet của bài](/cheatsheet/doi-soat-du-lieu-theo-khoa-va-tong/).
