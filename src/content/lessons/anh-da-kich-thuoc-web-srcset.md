---
title: "Cho trình duyệt chọn ảnh theo kích thước hiển thị"
summary: "Mô tả các tệp ảnh và kích thước vùng hiển thị bằng srcset và sizes."
grades: [10]
topic: "Tạo trang web"
keywords: ["lớp 10","HTML","srcset","sizes","ảnh đáp ứng","mật độ điểm ảnh"]
---

## Mục tiêu

- Giải thích ý nghĩa của thông số độ rộng `w` trong `srcset`.
- Viết `sizes` theo chiều rộng ảnh trong bố cục.
- Tính độ rộng ảnh cần thiết dựa trên mật độ điểm ảnh của màn hình.

## Kích thước tệp và kích thước vùng ảnh

Trong `srcset`, `400w` báo tệp ảnh rộng thật 400 điểm ảnh. `sizes` mô tả vùng ảnh dự kiến theo pixel CSS để trình duyệt cân nhắc các tệp ứng viên. Nó không thiết lập bố cục. CSS vẫn quyết định ảnh hiển thị rộng bao nhiêu. Với vùng 400 pixel CSS ở mật độ 2, khoảng 800 điểm ảnh theo chiều ngang có thể đủ cho độ sắc nét mong muốn. Trình duyệt còn có quyền cân nhắc điều kiện tải. [MDN về ảnh đáp ứng](https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Responsive_images)

## Ví dụ ảnh vườn trường

Giả sử trang mẫu không có lề, ảnh hiển thị rộng hết khung nhìn đến tối đa 600 pixel CSS. Ba tệp cùng tỷ lệ khung hình và rộng lần lượt 400, 800, 1200 điểm ảnh.

```html
<img
  src="vuon-800.jpg"
  srcset="vuon-400.jpg 400w, vuon-800.jpg 800w, vuon-1200.jpg 1200w"
  sizes="(max-width: 600px) 100vw, 600px"
  style="width: min(100vw, 600px); height: auto"
  width="800" height="450"
  alt="Các luống rau trong vườn trường">
```

Ở khung nhìn 400 pixel CSS và mật độ 2, ứng viên 800w vừa với ước lượng 400 × 2. JavaScript có thể đọc `currentSrc` trên phần tử ảnh để quan sát tệp mà trình duyệt đã chọn.

## Thực hành

1. Khung nhìn 900 pixel CSS, mật độ 2. Vùng ảnh trong ví dụ rộng bao nhiêu và ứng viên nào khớp ước lượng?
2. Nếu tệp `vuon-800.jpg` thật ra rộng 760 điểm ảnh, chỉnh phần nào trong `srcset`?
3. Nếu bố cục đổi để ảnh chỉ rộng 300 pixel CSS ở màn hình rộng, cập nhật những thông tin nào?

### Đáp án gợi ý

1. Vùng ảnh rộng 600 pixel CSS. Ước lượng `600 × 2 = 1200`, khớp ứng viên 1200w.
2. Đổi thông số của tệp thành `760w`, hoặc xuất lại ảnh cho đúng 800 điểm ảnh.
3. Cập nhật CSS cho vùng ảnh mới và chỉnh `sizes` để trình duyệt biết mức 300 pixel CSS ở màn hình rộng.

Xem [cheatsheet của bài](/cheatsheet/anh-da-kich-thuoc-web-srcset/).
