---
title: "Phạm vi khối và khai báo let, const trong JavaScript"
summary: "Chọn khai báo theo việc tên có cần gán lại hay chỉ tồn tại trong một khối lệnh."
grades: [9]
topic: "Biến và phạm vi trong JavaScript"
keywords: ["lớp 9","JavaScript","let","const","phạm vi khối"]
---

## Sau bài này
- Chọn let khi tên cần được gán lại và const khi không cần gán lại.
- Nhận biết biến khai báo bên trong một khối không dùng được bên ngoài.
- Phân biệt không đổi tham chiếu với không thể sửa đối tượng.

## Tên biến nằm trong khối khai báo

let cho phép gán lại tên trong phạm vi khối. const bắt buộc có giá trị lúc khai báo và không cho gán lại tên đó. Cả hai có hiệu lực từ vị trí khai báo tới cuối khối ngoặc nhọn. Với vòng lặp, mỗi lần chạy thân khối có thể có giá trị let riêng.

const không đóng băng nội dung mảng hay object; nó chỉ giữ nguyên liên kết từ tên tới đối tượng. Muốn nội dung không đổi, chương trình còn phải tránh thao tác sửa các phần tử.

~~~javascript
let diem = 0;
const mucTieu = 3;
if (diem < mucTieu) {
  let thongBao = "Cố lên";
  diem += 1;
  console.log(thongBao, diem);
}
// thongBao không tồn tại ở đây
~~~

diem được cập nhật nên dùng let; mucTieu và thongBao không được gán lại nên dùng const. thongBao hết phạm vi sau dấu ngoặc nhọn của if.

## Luyện tập
1. Bộ đếm bắt đầu bằng 0 rồi tăng sau mỗi câu đúng. Dùng let hay const?
2. Mảng khai báo bằng const có luôn cấm thay một phần tử không?

### Đáp án gợi ý
1. Dùng let vì tên bộ đếm được gán lại.
2. Không. const cấm gán lại tên tới mảng, không tự làm các phần tử bất biến.

Xem [cheatsheet của bài](/cheatsheet/javascript-let-va-const-trong-pham-vi-khoi/).
