---
title: "Giá trị truthy và falsy trong điều kiện JavaScript"
summary: "Dự đoán giá trị được xem như đúng hoặc sai và tránh điều kiện rút gọn sai mục tiêu."
grades: [9]
topic: "Điều kiện và giá trị truthy trong JavaScript"
keywords: ["lớp 9","JavaScript","truthy","falsy","điều kiện"]
---

## Sau bài này
- Nhận ra các giá trị falsy thường gặp.
- Giải thích vì sao mảng và object rỗng vẫn là truthy.
- Chọn điều kiện riêng khi cần kiểm tra chuỗi hoặc danh sách rỗng.

## Điều kiện có thể ép giá trị thành đúng hoặc sai

JavaScript xem false, 0, chuỗi rỗng, null, undefined và NaN là falsy. Phần lớn giá trị khác là truthy, gồm "0", "false", mảng rỗng và object rỗng. Vì vậy if (danhSach) không kiểm tra danh sách có phần tử không; hãy dùng danhSach.length > 0.

Quy tắc này hữu ích khi dùng giá trị mặc định, nhưng có thể làm mất số 0 hợp lệ. Nếu 0 là dữ liệu thật, hãy kiểm tra trường hợp thiếu tường minh.

~~~javascript
const ten = "";
const diem = 0;
const danhSach = [];
console.log(Boolean(ten));       // false
console.log(Boolean(diem));      // false
console.log(Boolean(danhSach));  // true
~~~

## Luyện tập
1. Boolean("0") và Boolean(0) cho kết quả gì?
2. Muốn kiểm tra coVat có ít nhất một mục, viết điều kiện nào?

### Đáp án gợi ý
1. Lần lượt true và false.
2. coVat.length > 0.

Xem [cheatsheet của bài](/cheatsheet/javascript-phan-biet-gia-tri-truthy/).
