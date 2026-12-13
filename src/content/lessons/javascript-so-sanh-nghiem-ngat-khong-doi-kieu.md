---
title: "So sánh nghiêm ngặt không tự đổi kiểu trong JavaScript"
summary: "Dùng === và !== để so giá trị cùng kiểu trước khi quyết định."
grades: [9]
topic: "So sánh giá trị trong JavaScript"
keywords: ["lớp 9","JavaScript","so sánh nghiêm ngặt","kiểu dữ liệu"]
---

## Sau bài này
- Phân biệt so sánh nghiêm ngặt với so sánh có ép kiểu.
- Dự đoán kết quả khi so số với chuỗi cùng chữ số.
- Chuyển dữ liệu rõ ràng trước khi so sánh hai kiểu khác nhau.

## Đừng để phép so sánh đoán hộ kiểu

Toán tử === chỉ cho kết quả đúng khi kiểu và giá trị phù hợp. Vì vậy số 5 và chuỗi "5" không bằng nhau nghiêm ngặt. Toán tử == có thể chuyển kiểu trước khi so; quy tắc này dễ gây bất ngờ, nên thường ưu tiên === hoặc !==.

Nếu muốn so dữ liệu đọc từ ô văn bản với một số, hãy chuyển kiểu ở bước có tên rõ ràng rồi kiểm tra. Đừng đổi giá trị chỉ để phép so sánh thuận tiện nếu việc đổi làm mất thông tin.

~~~javascript
const nhap = "5";
console.log(nhap === 5); // false
const so = Number(nhap);
console.log(so === 5);   // true
~~~

Dòng đầu so chuỗi với số nên sai. Dòng sau chuyển chuỗi hợp lệ thành số trước khi so.

## Luyện tập
1. true === 1 cho kết quả gì?
2. Ô nhập trả chuỗi "12"; cần làm gì trước khi so với số 12?

### Đáp án gợi ý
1. Sai; boolean và number là hai kiểu khác nhau.
2. Chuyển chuỗi bằng Number, kiểm tra hợp lệ, rồi so số thu được với 12.

Xem [cheatsheet của bài](/cheatsheet/javascript-so-sanh-nghiem-ngat-khong-doi-kieu/).
