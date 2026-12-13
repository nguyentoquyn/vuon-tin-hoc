---
title: "Tạo chuỗi có dữ liệu bằng template literal"
summary: "Chèn biểu thức vào chuỗi JavaScript mà không phải nối nhiều đoạn."
grades: [9]
topic: "Định dạng chuỗi trong JavaScript"
keywords: ["lớp 9","JavaScript","template literal","chuỗi"]
---

## Sau bài này
- Viết chuỗi mẫu bằng dấu huyền ngược.
- Chèn biểu thức vào vị trí đánh dấu.
- Phân biệt dấu huyền ngược với dấu nháy đơn hoặc kép.

## Chèn biểu thức vào chuỗi mẫu

Template literal bắt đầu và kết thúc bằng dấu huyền ngược. Bên trong, cặp ký hiệu đô la và ngoặc nhọn bao quanh một biểu thức; khi tạo chuỗi, JavaScript thay phần đó bằng giá trị biểu thức. Cách này hữu ích khi ghép tên, số và thông báo.

Dấu nháy đơn hoặc kép tạo chuỗi thường nên không tự thay phần đặt trong ngoặc nhọn. Nếu nội dung được đưa vào HTML, vẫn cần chọn API an toàn như textContent thay vì coi dữ liệu là mã HTML.

~~~javascript
const ten = "An";
const diem = 8;
const thongBao = `Chào ${ten}, em có ${diem} điểm.`;
~~~

Kết quả là chuỗi “Chào An, em có 8 điểm.” Các biểu thức có thể gọi hàm hoặc tính toán, nhưng nên giữ vừa đủ dễ đọc.

## Luyện tập
1. Với ten là "Bình", chuỗi `Xin chào ${ten}` tạo ra gì?
2. Nếu dùng "Xin chào ${ten}" trong dấu nháy kép, tên có được thay không?

### Đáp án gợi ý
1. Xin chào Bình.
2. Không; đó là chuỗi thường và giữ nguyên ký hiệu.

Xem [cheatsheet của bài](/cheatsheet/javascript-template-literal-noi-chuoi-co-bien/).
