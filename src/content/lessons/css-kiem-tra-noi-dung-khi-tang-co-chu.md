---
title: "Kiểm tra giao diện web khi người dùng tăng cỡ chữ"
summary: "Tìm nội dung bị cắt hoặc điều khiển bị che rồi để khung tự tăng theo chữ."
grades: [11]
topic: "Khả năng đọc và thao tác khi phóng chữ"
keywords: ["lớp 11", "CSS", "tăng cỡ chữ", "WCAG", "nội dung bị cắt"]
---

## Mục tiêu

- Lặp một luồng thao tác ở chế độ chữ lớn hơn.
- Nhận diện tác động của chiều cao cố định lên nhãn nhiều dòng.
- Sửa khung để nội dung có thể tăng chiều cao mà vẫn giữ khoảng cách.

## Giải thích

Nhiều người tăng chữ trong trình duyệt để đọc. Khi kiểm tra, tăng cỡ chữ dần, thử tới 200% với cơ chế trình duyệt hỗ trợ và thực hiện lại các tác vụ chính. Quan sát chữ có bị lấp, cắt giữa dòng hoặc che mất nút quan trọng hay không. [Giải thích tiêu chí tăng cỡ chữ của W3C WAI](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html).

Một thẻ có `height` cố định và `overflow: hidden` dễ cắt nhãn khi nó xuống dòng. Hãy để khung cao theo nội dung, dùng khoảng đệm phù hợp và thử với chữ dài nhất thường gặp.

## Ví dụ

Thẻ báo mượn quá hạn đang có `height: 3rem` và ẩn phần tràn. Khi chữ tăng, dòng “Trả bộ thí nghiệm trước chiều thứ Tư” xuống hai dòng và dòng thứ hai biến mất. Nhóm bỏ giới hạn chiều cao cố định và dùng quy tắc sau.

```css
.thong-bao {
  min-height: 3rem;
  padding: 0.5em 1em;
}
```

Thử lại với chữ phóng lớn và kiểm tra thẻ bên dưới cũng dịch xuống theo.

## Luyện tập

1. Nhìn vẫn thấy tiêu đề nhưng nút Xác nhận bị đẩy ra sau một lớp che. Ca thử đã đạt chưa?
2. Vì sao `min-height` phù hợp hơn `height` cho thẻ có nhãn dài ngắn khác nhau?

## Đáp án gợi ý

1. Ca thử chưa đạt vì người dùng mất một thao tác cần thiết khi tăng chữ.
2. `min-height` giữ chiều cao tối thiểu và vẫn cho khung cao thêm khi chữ cần nhiều dòng.

Xem [cheatsheet của bài](/cheatsheet/css-kiem-tra-noi-dung-khi-tang-co-chu/).
