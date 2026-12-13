---
title: "Truy cập mảng JavaScript mà không vượt chỉ số"
summary: "Dùng chỉ số bắt đầu từ 0 và length để kiểm tra phần tử cuối hoặc chỉ số không hợp lệ."
grades: [9]
topic: "Chỉ số và độ dài mảng JavaScript"
keywords: ["lớp 9","JavaScript","mảng","index","length"]
---

## Sau bài này
- Đổi giữa vị trí đếm từ 1 và chỉ số mảng bắt đầu từ 0.
- Tính chỉ số phần tử cuối cùng từ length.
- Dự đoán kết quả khi đọc ngoài khoảng chỉ số.

## Độ dài không phải chỉ số cuối

Với n phần tử, chỉ số hợp lệ là 0 đến n - 1. Vì vậy chỉ số cuối bằng length - 1; arr[arr.length] trả undefined. Mảng rỗng có length bằng 0 và không có chỉ số cuối.

Đừng đọc arr[0] rồi kết luận mọi mảng đều có dữ liệu. Kiểm tra length trước khi dùng phần tử.

~~~javascript
const mau = ["đỏ", "xanh", "vàng"];
const cuoi = mau[mau.length - 1];
const ngoai = mau[mau.length];
~~~

cuoi là "vàng"; ngoai là undefined. Chỉ số 3 không gây lỗi ngay nhưng không trỏ tới phần tử.

## Luyện tập
1. Mảng có 7 mục, chỉ số cuối là bao nhiêu?
2. Khi mảng rỗng, arr[arr.length - 1] có trả một mục không?

### Đáp án gợi ý
1. Chỉ số 6.
2. Không; chỉ số là -1 và kết quả là undefined.

Xem [cheatsheet của bài](/cheatsheet/javascript-truy-cap-mang-khong-vuot-gioi-han/).
