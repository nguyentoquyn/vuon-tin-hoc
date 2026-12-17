---
title: "Python – Tùy chỉnh dấu phân cách và ký tự kết thúc với print()"
summary: "Dùng sep và end để in các mục trên cùng một hàng hoặc kết thúc hàng đúng chỗ."
grades: [9]
topic: "Điều khiển định dạng đầu ra của print"
keywords: ["lớp 9","Python","print","sep","end"]
---

## Mục tiêu

- Xác định dấu ngăn giữa các đối số và phần kết thúc mỗi lần in.
- Dự đoán văn bản từ nhiều lệnh in liên tiếp.

## Giải thích

`print` mặc định chèn một khoảng trắng giữa các đối số và kết thúc bằng ký hiệu xuống dòng. `sep` thay phần nằm giữa các đối số trong cùng một lần gọi. `end` thay phần đặt sau đối số cuối của lần gọi đó. Có thể dùng chuỗi rỗng cho một trong hai tham số.

Nếu in nhiều phần vào cùng một hàng, hãy đọc `end` của từng lệnh để biết dòng mới bắt đầu ở đâu. Chọn ký tự hiển thị tránh trùng với dấu đang dùng bên trong nhãn.

## Ví dụ

`print('Đỏ', 'Xanh', sep=' | ', end=' / ')` tiếp theo bởi `print('Vàng')` tạo một dòng `Đỏ | Xanh / Vàng`, rồi xuống dòng. Dấu ` | ` ngăn hai mục trong lần in đầu. Dấu ` / ` nằm cuối lần in đầu và ngăn với lần in sau.

## Luyện tập

1. Dự đoán đầu ra của `print(2, 4, 6, sep='-')`.
2. Muốn in `A+B` trên một hàng bằng hai lần gọi `print` với đối số `'A'` và `'B'`, thêm `end` nào cho lệnh đầu tiên?

### Đáp án gợi ý

1. Một dòng `2-4-6` rồi xuống dòng.
2. `print('A', end='+')` rồi `print('B')`. Lần đầu kết thúc bằng dấu `+`, lần sau kết thúc bằng xuống dòng.

Xem [cheatsheet của bài](/cheatsheet/python-lap-bang-hien-thi-voi-print-sep-end/).
