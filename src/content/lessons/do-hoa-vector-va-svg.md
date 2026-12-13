---
title: "Đồ họa vector và định dạng SVG"
summary: "So sánh hình ghép từ điểm ảnh với hình mô tả bằng các đường nét và hình học."
grades: [9]
topic: "Đồ họa vector và hình ảnh số"
keywords: ["lớp 9", "vector", "SVG", "đồ họa"]
---

## Sau bài này

- Phân biệt ảnh raster với ảnh vector.
- Chọn kiểu đồ họa phù hợp cho ảnh chụp hoặc logo.
- Nhận ra SVG mô tả hình bằng các phần tử hình học.

## Hai cách lưu hình

Ảnh raster lưu lưới điểm ảnh nên phù hợp với ảnh chụp và chi tiết tự nhiên. Khi phóng lớn nhiều, các điểm ảnh có thể lộ rõ. Đồ họa vector lưu đường, hình và màu theo mô tả toán học nên có thể đổi kích thước mà đường nét vẫn sắc. Logo, biểu tượng và sơ đồ thường hợp với vector.

SVG là định dạng vector dựa trên XML. Ví dụ này vẽ hình tròn màu xanh:

```xml
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <circle cx="50" cy="50" r="30" fill="#2c8c68" />
</svg>
```

SVG không tự biến mọi ảnh chụp thành vector; ảnh raster có thể được nhúng vào tệp nhưng vẫn giữ đặc tính điểm ảnh. Khi nhận tệp SVG lạ, chỉ mở trong công cụ đáng tin và không chèn nội dung không rõ nguồn vào trang web.

## Tự luyện

Em cần tạo logo có chữ và hình đơn giản để in ở nhiều kích thước. Chọn ảnh raster hay vector? Nêu một lý do.

### Đáp án gợi ý

Vector phù hợp vì đường nét có thể co giãn tới nhiều kích thước mà không bị vỡ ô điểm ảnh.
