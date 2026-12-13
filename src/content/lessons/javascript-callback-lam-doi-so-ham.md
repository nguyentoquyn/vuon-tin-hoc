---
title: "Truyền hàm làm đối số trong JavaScript"
summary: "Hiểu callback là một hàm được gửi vào để phần khác quyết định lúc gọi."
grades: [9]
topic: "Hàm gọi lại trong JavaScript"
keywords: ["lớp 9","JavaScript","callback","hàm"]
---

## Sau bài này
- Phân biệt truyền tên hàm với gọi hàm ngay.
- Dùng callback để tách dữ liệu khỏi cách xử lý.
- Theo dõi thời điểm một hàm được thực thi.

## Gửi cách xử lý cho hàm khác

Callback là hàm được truyền làm đối số. Hàm nhận callback có thể gọi nó ngay, sau khi hoàn thành một bước, hoặc khi có sự kiện. Viết xuLy nghĩa là truyền hàm; viết xuLy() là gọi hàm rồi truyền giá trị trả về.

~~~javascript
function xuLyMotMuc(muc, callback) {
  return callback(muc);
}
function vietHoa(chu) {
  return chu.toUpperCase();
}
const ketQua = xuLyMotMuc("tin học", vietHoa);
~~~

vietHoa được truyền làm đối số rồi gọi bên trong xuLyMotMuc; ketQua là chuỗi viết hoa.

## Luyện tập
1. Trong xuLyMotMuc("tin", vietHoa), hàm nào được truyền?
2. Nếu truyền vietHoa() thay vì vietHoa, điều gì xảy ra trước?

### Đáp án gợi ý
1. vietHoa.
2. vietHoa được chạy trước; giá trị trả về của nó mới được truyền.

Xem [cheatsheet của bài](/cheatsheet/javascript-callback-lam-doi-so-ham/).
