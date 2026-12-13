---
title: "Hàm JavaScript trả kết quả để phần khác sử dụng"
summary: "Phân biệt return với console.log khi chia phép tính thành hàm."
grades: [9]
topic: "Hàm và giá trị trả về trong JavaScript"
keywords: ["lớp 9","JavaScript","hàm","return","console.log"]
---

## Sau bài này
- Mô tả giá trị được gửi lại từ một lần gọi hàm.
- Nhận ra console.log không thay cho return.
- Dùng kết quả hàm trong phép tính tiếp theo.

## Tính xong rồi gửi kết quả về nơi gọi

return kết thúc lượt gọi và đưa giá trị về biểu thức gọi hàm. Phần gọi có thể lưu giá trị, in nó hoặc đưa vào hàm khác. console.log chỉ hiển thị thông tin; nó không trả lại số vừa hiển thị.

Nếu không có return, kết quả trả về mặc định là undefined. Mọi nhánh điều kiện nên trả kiểu kết quả mà phần gọi mong đợi.

~~~javascript
function cong(a, b) {
  return a + b;
}
function congVaHien(a, b) {
  console.log(a + b);
}
const tong = cong(3, 4);
const khongCoTong = congVaHien(3, 4);
~~~

tong bằng 7; khongCoTong là undefined dù bảng điều khiển hiện 7.

## Luyện tập
1. Hàm trả 10 được gọi trong biểu thức 10 * ham(). Kết quả là bao nhiêu?
2. Hàm chỉ gọi console.log(5). Giá trị của biểu thức gọi hàm là gì?

### Đáp án gợi ý
1. `100`.
2. undefined, dù số 5 được hiển thị.

Xem [cheatsheet của bài](/cheatsheet/javascript-ham-tra-ket-qua-thay-vi-in-ra/).
