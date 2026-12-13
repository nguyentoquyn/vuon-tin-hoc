---
title: "Đặt kết quả phép tính vào thẻ output"
summary: "Liên hệ vùng kết quả với các ô đầu vào và cập nhật nội dung từ mã xử lý."
grades: [10]
topic: "Hiển thị kết quả phép tính trong biểu mẫu"
keywords: ["lớp 10","HTML","output","JavaScript","biểu mẫu"]
---

## Mục tiêu

- Liệt kê các điều khiển góp dữ liệu qua thuộc tính for của output.
- Cập nhật kết quả khi người dùng thay một ô.

## Giải thích

`<output>` biểu diễn kết quả phép tính hoặc thao tác người dùng. Có thể ghi danh sách `id` nguồn, ngăn bằng dấu cách, vào thuộc tính `for` để mô tả kết quả lấy từ đâu. Việc tính vẫn do mã xử lý thực hiện. Đặt nhãn dễ hiểu cho vùng kết quả và cập nhật khi đầu vào đổi. [MDN về phần tử output](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/output).

## Ví dụ

~~~html
<label for="a">Số thứ nhất</label><input id="a" type="number" value="2">
<label for="b">Số thứ hai</label><input id="b" type="number" value="3">
<label for="tong">Tổng</label><output id="tong" for="a b">5</output>
<script>
  const a = document.getElementById('a');
  const b = document.getElementById('b');
  const tong = document.getElementById('tong');
  function capNhat() {
    tong.value = a.value === '' || b.value === ''
      ? 'Cần đủ hai số' : String(a.valueAsNumber + b.valueAsNumber);
  }
  a.addEventListener('input', capNhat);
  b.addEventListener('input', capNhat);
</script>
~~~

## Luyện tập

1. Đổi b thành 7 và giữ a bằng 2. Vùng Tổng hiện gì?
2. Nếu xóa sạch ô a, đoạn mã đặt nội dung gì?

### Đáp án gợi ý

1. `9`.
2. `Cần đủ hai số` vì một đầu vào chưa có nội dung.

Xem [cheatsheet của bài](/cheatsheet/html-hien-ket-qua-tinh-bang-the-output/).
