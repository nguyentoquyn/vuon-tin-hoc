---
title: "Đọc và ghi thuộc tính đối tượng JavaScript"
summary: "Chọn cú pháp dấu chấm hoặc dấu ngoặc để truy cập đúng khóa của object."
grades: [9]
topic: "Đối tượng và thuộc tính trong JavaScript"
keywords: ["lớp 9","JavaScript","object","thuộc tính","khóa"]
---

## Sau bài này
- Truy cập thuộc tính bằng dấu chấm khi tên khóa cố định.
- Dùng dấu ngoặc khi tên khóa nằm trong biến.
- Phân biệt khóa chưa có với khóa có giá trị undefined.

## Chọn cách truy cập theo nơi chứa tên khóa

Object ánh xạ khóa tới giá trị. hocSinh.ten đọc khóa cố định ten. hocSinh[key] tính biến key rồi dùng giá trị đó làm khóa. hocSinh.key tìm khóa có chữ key, không đọc biến key.

Dùng Object.hasOwn để kiểm tra khóa có trực tiếp trong object hay không. Cách này khác với việc chỉ đọc ra undefined, vì object có thể chứa khóa với giá trị ấy.

~~~javascript
const hocSinh = { ten: "An", lop: 9 };
const truong = "ten";
console.log(hocSinh[truong]); // "An"
console.log(hocSinh.truong);  // undefined
console.log(Object.hasOwn(hocSinh, "lop")); // true
~~~

## Luyện tập
1. Biến cot chứa chuỗi "diem". Muốn đọc hocSinh[cot], dùng dấu chấm hay dấu ngoặc?
2. Object có thuộc tính x với giá trị undefined. Object.hasOwn(obj, "x") trả gì?

### Đáp án gợi ý
1. Dùng dấu ngoặc vuông: hocSinh[cot].
2. true vì khóa x có tồn tại.

Xem [cheatsheet của bài](/cheatsheet/javascript-object-property-va-ma-khoa/).
