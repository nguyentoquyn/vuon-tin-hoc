---
title: "Viết liên kết tải tệp có thông tin rõ ràng"
summary: "Nêu nội dung, loại tệp và mục đích tải ngay trong nhãn liên kết."
grades: [9]
topic: "Liên kết tải tệp trên trang web"
keywords: ["lớp 9","HTML","download","liên kết","định dạng tệp"]
---

## Mục tiêu

- Viết liên kết tải cho một tài nguyên cùng nguồn bằng thuộc tính `download`.
- Soạn nhãn để người đọc biết trước nội dung và loại tệp.

## Giải thích

Một liên kết tới tệp trên cùng nguồn có thể dùng thuộc tính `download` để trình duyệt xử lý như lượt tải. Giá trị của thuộc tính có thể đề xuất tên tệp. Nhãn người đọc thấy nên cho biết tài liệu gì sẽ tải và thuộc định dạng nào. Nếu độ lớn quan trọng, có thể ghi kích thước đã kiểm tra.

Hành vi cụ thể còn phụ thuộc trình duyệt, cài đặt và phản hồi máy chủ. Khi dẫn sang một nguồn khác, kiểm tra tệp thực tế trước khi hứa trang sẽ tự tải. [MDN về thuộc tính download](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/a#download).

## Ví dụ

~~~html
<a href="tai-lieu/gio-quan-sat.csv" download="gio-quan-sat.csv">
  Tải bảng giờ quan sát (CSV)
</a>
~~~

Người đọc biết đây là bảng dữ liệu. Thuộc tính đề xuất tên lưu phù hợp với loại tệp.

## Luyện tập

1. Viết nhãn cho liên kết tới tệp PDF hướng dẫn dùng robot giáo dục.
2. Vì sao tên `taphop.pdf` trong thuộc tính `download` không thay được một nhãn rõ ràng?

### Đáp án gợi ý

1. Ví dụ `Tải hướng dẫn dùng robot (PDF)`.
2. Tên gợi ý giúp khi lưu tệp, còn nhãn hiển thị cho biết nội dung và định dạng ngay trước lúc người dùng chọn.

Xem [cheatsheet của bài](/cheatsheet/html-viet-lien-ket-tai-tep-doc-duoc/).
