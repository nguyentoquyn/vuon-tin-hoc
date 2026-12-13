---
title: "Duy trì khoảng trống lớn nhất khi chèn mốc"
summary: "Tách đúng một khoảng liên tiếp và duy trì đa tập độ dài."
grades: [12]
topic: "Duy trì khoảng trống lớn nhất khi chèn mốc"
keywords: ["lớp 12","HSG Tin học","ICPC","Truy vấn ngoại tuyến và dữ liệu động","ordered set","multiset"]
---

## Sau bài này

Tách đúng một khoảng liên tiếp và duy trì đa tập độ dài.

## Ý tưởng và điều kiện áp dụng

Cho trước hai đầu mút cố định L<R. Chỉ xét các vị trí chèn p thỏa L<p<R. Khởi tạo tập mốc {L,R} và đa tập độ dài {R−L}. Giữ các mốc theo thứ tự và lưu độ dài giữa mọi cặp mốc kề nhau trong đa tập. Khi chèn p mới, gọi a là mốc gần nhất bên trái và b là mốc gần nhất bên phải. Xóa một bản sao của b−a, rồi chèn hai độ dài p−a và b−p. Đọc độ dài lớn nhất từ cuối đa tập. Với n lần chèn, mỗi thao tác O(log n). Xử lý mốc trùng bằng bỏ qua để không làm lệch tần suất.

## Ví dụ có lời giải

Mốc ban đầu 0 và 10. Chèn 4 thì độ dài là 4 và 6, lớn nhất 6. Chèn 7 thì đoạn 6 tách thành 3 và 3, đa tập {3,3,4}, lớn nhất 4.

## Luyện tập

1. Nếu chèn 7 lần nữa, có đổi độ dài không?
2. Khi xóa độ dài 3 khỏi đa tập có hai bản sao, nên xóa mấy bản sao?

## Đáp án

1. Không. Mốc 7 đã tồn tại.
2. Chỉ xóa một bản sao của khoảng đang thay.

Xem [phiếu tra nhanh](/cheatsheet/icpc-khoang-trong-lon-nhat-khi-chen/).
