---
title: "preconnect và preload: hai gợi ý tải tài nguyên"
summary: "Phân biệt chuẩn bị kết nối tới máy chủ với tải sớm một tài nguyên cụ thể."
grades: [10]
topic: "Tối ưu tải trang web"
keywords: ["lớp 10","HTML","preconnect","preload","performance"]
---

## Sau bài này
- Phân biệt mục tiêu của `preconnect` và `preload`.
- Chọn tài nguyên đủ quan trọng để tải sớm.
- Giải thích vì sao thêm quá nhiều gợi ý tải có thể phản tác dụng.

## Chuẩn bị kết nối hoặc lấy trước một tài nguyên

`preconnect` gợi ý trình duyệt chuẩn bị kết nối tới một origin sẽ sớm cần dùng. Việc này có thể gồm phân giải tên miền và thiết lập kết nối được mã hóa. Nó không chỉ ra một tệp cụ thể.

`preload` chỉ ra một tài nguyên cụ thể trên trang hiện tại để trình duyệt lấy sớm hơn. Khai báo đúng loại tài nguyên bằng `as`; tài nguyên font thường cần `crossorigin` để yêu cầu sớm khớp với cách CSS tải font.

~~~html
<link rel="preconnect" href="https://static.example" crossorigin>
<link rel="preload" href="/fonts/classroom.woff2"
      as="font" type="font/woff2" crossorigin>
~~~

Dòng đầu chuẩn bị cho origin tĩnh; dòng thứ hai yêu cầu sớm một font cụ thể. Hãy preload những tài nguyên thật sự quan trọng để hiển thị phần đầu trang. Nếu preload tệp không dùng, hoặc preconnect tới nhiều origin không cần thiết, trình duyệt có thể tiêu tốn băng thông và công việc kết nối mà không giúp người học thấy trang nhanh hơn.

Đây là các gợi ý cho trình duyệt, không phải mệnh lệnh bảo đảm thứ tự hoặc thời điểm tải. Hãy đo bằng công cụ mạng và kiểm tra trang thật; kết quả còn phụ thuộc bộ nhớ đệm, mạng và trình duyệt.

## Luyện tập
1. Muốn chuẩn bị kết nối tới máy chủ ảnh nhưng chưa chọn tệp ảnh cụ thể, nên cân nhắc `preconnect` hay `preload`?
2. Vì sao không nên preload mọi ảnh và phông chữ trên trang?

### Đáp án gợi ý
1. `preconnect`, vì mục tiêu là chuẩn bị kết nối tới origin.
2. Tải thừa có thể cạnh tranh băng thông với tài nguyên quan trọng và không được sử dụng.

Tham khảo: [MDN về speculative loading](https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/Speculative_loading).

Xem [cheatsheet của bài](/cheatsheet/web-resource-hints-preconnect-preload/).
---