---
title: Tạo liên kết giữa các trang web
summary: Dùng đường dẫn tương đối, tuyệt đối và văn bản liên kết mô tả đích đến.
grades:
  - 12
topic: "Tin học 12: xây dựng trang web"
keywords:
  - lớp 12
  - HTML
  - liên kết
  - đường dẫn
  - href
---

## Sau bài này

- Tạo liên kết bằng phần tử `a` và thuộc tính `href`.
- Phân biệt đường dẫn tương đối với URL đầy đủ.
- Viết văn bản liên kết giúp người đọc dự đoán đích đến.

## Ý tưởng cốt lõi

Phần tử `a` tạo liên kết; `href` chứa đường dẫn đích. Đường dẫn tương đối tính từ vị trí trang hiện tại nên tiện khi các trang cùng dự án; URL tuyệt đối chỉ rõ giao thức và tên miền. Văn bản “xem lịch sinh hoạt” rõ hơn “nhấn vào đây”; liên kết ra ngoài cần kiểm tra nguồn và quyền mở.

## Ví dụ có hướng giải

Từ `index.html`, liên kết `lich.html` mở trang lịch cùng thư mục; `tai-lieu/huong-dan.html` mở trang trong thư mục con; URL đầy đủ dùng để sang website ngoài. Di chuyển tệp có thể làm liên kết tương đối sai nếu không cập nhật.

Lập sơ đồ trang; kiểm tra vị trí tệp; viết `a href` tới trang mục tiêu; dùng nhãn mô tả; mở từng liên kết; thử đường quay về; rà liên kết bị lỗi sau khi đổi tên tệp. Không dùng văn bản liên kết chỉ có màu làm tín hiệu duy nhất.

## Thử áp dụng

`index.html` ở thư mục gốc cần nối tới `gioi-thieu.html` cùng thư mục và `pages/lien-he.html`. Viết hai giá trị `href`.

### Gợi ý đáp án

`href="gioi-thieu.html"` và `href="pages/lien-he.html"`. Đường dẫn phân biệt hoa/thường trên một số máy chủ, nên dùng tên tệp nhất quán.

## Tự rà soát

- Có thể hiểu đích đến từ nhãn liên kết trước khi mở.
- Không liên kết trực tiếp tới tệp tải xuống không rõ nguồn; báo khi liên kết mở ra website ngoài.
