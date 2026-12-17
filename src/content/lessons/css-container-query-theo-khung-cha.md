---
title: "CSS Container Queries – Thay đổi bố cục theo kích thước vùng chứa"
summary: "Dùng kích thước của vùng chứa để chọn cách trình bày phù hợp cho thành phần."
grades: [10]
topic: "CSS đáp ứng theo ngữ cảnh"
keywords: ["lớp 10","CSS","container query","responsive"]
---

## Sau bài này
- Phân biệt container query với media query theo kích thước viewport.
- Khai báo vùng chứa và viết điều kiện theo chiều rộng của nó.
- Chọn ngưỡng dựa trên chỗ trống thật của thành phần.

## Hỏi khung chứa trước khi đổi bố cục

Media query thường xét đặc điểm của viewport. Container query xét kích thước một vùng chứa đã được khai báo, nên một thẻ có thể xếp ngang trong cột rộng và xếp dọc trong thanh bên hẹp, dù cả trang vẫn giữ nguyên kích thước.

Đặt `container-type: inline-size` lên phần tử bao quanh. Sau đó dùng `@container` để áp dụng kiểu khi trục inline (thường là chiều ngang trong cách viết thông thường) đạt ngưỡng.

~~~css
.card-list {
  container-type: inline-size;
}

.card {
  display: grid;
  grid-template-columns: 1fr;
}

@container (min-width: 30rem) {
  .card {
    grid-template-columns: 8rem 1fr;
  }
}
~~~

Nếu khung chứa rộng 34rem, thẻ có thể dùng hai cột; ở 24rem, thẻ vẫn xếp một cột. Ngưỡng 30rem là quyết định thiết kế của ví dụ, không phải con số bắt buộc.

Container query cần một vùng chứa phù hợp trong cây phần tử. Khả năng hỗ trợ thay đổi theo trình duyệt và phiên bản; hãy kiểm tra bảng hỗ trợ của trình duyệt mục tiêu và cung cấp bố cục cơ sở có thể đọc được nếu tính năng chưa dùng được.

## Luyện tập
1. Một thành phần đặt trong cột 20rem và vùng chứa đã khai báo `inline-size`. Điều kiện `min-width: 30rem` có đúng không?
2. Khi nào container query thuận tiện hơn media query cho một thẻ dùng lại ở nhiều khu vực?

### Đáp án gợi ý
1. Không; 20rem nhỏ hơn 30rem nên kiểu bên trong `@container` chưa áp dụng.
2. Khi muốn thẻ tự đổi theo chiều rộng khu vực cha, chẳng hạn cùng một thẻ xuất hiện ở nội dung chính và thanh bên.

Tham khảo: [MDN về container queries](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Containment/Container_queries).

Xem [cheatsheet của bài](/cheatsheet/css-container-query-theo-khung-cha/).
---