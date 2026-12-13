---
title: "content-visibility: giảm việc dựng phần chưa thấy"
summary: "Cho trình duyệt cơ hội bỏ qua công việc hiển thị ở các vùng nội dung ngoài màn hình."
grades: [10]
topic: "Hiệu năng hiển thị trang web"
keywords: ["lớp 10","CSS","content-visibility","rendering","performance"]
---

## Sau bài này
- Nêu tác dụng của `content-visibility: auto`.
- Phân biệt bỏ qua công việc dựng hình với xóa nội dung khỏi DOM.
- Dùng kích thước nội tại ước lượng để hạn chế bố cục nhảy.

## Giữ nội dung, trì hoãn một phần công việc hiển thị

Với những trang dài có nhiều phần ở ngoài màn hình, `content-visibility: auto` cho trình duyệt cơ hội bỏ qua một phần công việc dựng bố cục và vẽ cho vùng chưa cần hiển thị. Nội dung vẫn ở trong DOM; thuộc tính này không phải cách xóa nội dung hay tải dữ liệu theo từng trang.

~~~css
.lesson-section {
  content-visibility: auto;
  contain-intrinsic-size: auto 24rem;
}
~~~

`contain-intrinsic-size` cung cấp kích thước ước lượng khi trình duyệt chưa dựng vùng đó. Nếu ước lượng quá khác kích thước thật, vị trí cuộn có thể thay đổi khi nội dung được dựng. Hãy đo trang dài thực tế và kiểm tra ảnh hưởng đến trải nghiệm, tìm kiếm trong trang và công nghệ hỗ trợ.

Mức hỗ trợ và hành vi có thể khác nhau theo trình duyệt. Xem bảng hỗ trợ của các trình duyệt mục tiêu và đo hiệu năng trước khi áp dụng rộng; nếu tính năng bị bỏ qua, kiểu mặc định vẫn nên trình bày nội dung đúng.

## Luyện tập
1. `content-visibility: auto` có xóa nội dung của phần ngoài màn hình khỏi DOM không?
2. Vì sao đặt `contain-intrinsic-size` có thể giúp trang dài ổn định hơn?

### Đáp án gợi ý
1. Không. Nội dung vẫn trong DOM; trình duyệt có thể trì hoãn một phần công việc hiển thị khi vùng chưa cần dựng.
2. Kích thước ước lượng giúp giữ chỗ cho vùng chưa dựng, giảm thay đổi bố cục đột ngột khi nó xuất hiện.

Tham khảo: [MDN về content-visibility](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/content-visibility).

Xem [cheatsheet của bài](/cheatsheet/css-content-visibility-bo-qua-khung-chua-thay/).
---