---
title: "Giữ chuỗi dài nằm trong khung hẹp với overflow-wrap"
summary: "Cho phép ngắt một mã dài hoặc địa chỉ dài khi dòng không còn chỗ."
grades: [9]
topic: "Bố cục văn bản web trên màn hình hẹp"
keywords: ["lớp 9", "CSS", "overflow-wrap", "ngắt dòng", "mã dài"]
---

## Mục tiêu

- Nhận ra chuỗi không có khoảng trắng có thể vượt khung.
- Dùng `overflow-wrap: anywhere` cho nội dung cần ngắt khi hết chỗ.
- Kiểm tra chuỗi còn hiển thị đầy đủ ở chiều rộng nhỏ.

## Giải thích

Trình duyệt có thể xuống dòng ở khoảng trắng trong câu. Một mã dài, địa chỉ hoặc tên tệp có thể thiếu điểm ngắt thuận tiện. `overflow-wrap: anywhere` cho phép thêm điểm ngắt khi chuỗi dài đến mức không vừa trong dòng.

Đây là cách trình bày trên màn hình. Nội dung văn bản gốc vẫn giữ nguyên các ký tự. Có thể thử ở khung hẹp và sao chép lại chuỗi để xác nhận ký tự ở hai bên chỗ xuống dòng đều còn đủ.

## Ví dụ

Nhãn kiểm kê vật tư có một mã dài mà người đọc cần chép đủ. CSS cho phép mã xuống dòng trong thẻ rộng tối đa `18rem`.

```html
<p class="ma">THAMQUAN2027DANHSACHNHOMXANHLAM0127</p>
```

```css
.ma {
  max-width: 18rem;
  overflow-wrap: anywhere;
}
```

## Luyện tập

1. Vì sao tăng cỡ chữ có thể làm mã bắt đầu tràn khung?
2. Nếu màn hình hẹp hơn `18rem`, em quan sát gì để biết dòng mới vẫn đọc được?

## Đáp án gợi ý

1. Mỗi ký tự rộng hơn và tổng chiều rộng của chuỗi có thể vượt phần chỗ trống của khung.
2. Xem mã có xuống dòng trong khung, các ký tự đầu và cuối đều hiển thị và không phải cuộn ngang để đọc phần bị tràn.

Xem [cheatsheet của bài](/cheatsheet/css-ngat-chuoi-dai-trong-khung-hep/).
