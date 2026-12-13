---
title: "Subresource Integrity kiểm tra thư viện tải từ CDN"
summary: "Khai báo hash mong đợi để trình duyệt từ chối tài nguyên ngoài bị thay đổi."
grades: [9]
topic: "Kiểm tra tính toàn vẹn tài nguyên web"
keywords: ["lớp 9","SRI","integrity","CDN","bảo mật web"]
---

## Sau bài này
- Giải thích hash trong thuộc tính integrity đại diện cho nội dung mong đợi.
- Nhận ra trình duyệt không dùng tệp nếu hash không khớp.
- Phân biệt kiểm tra toàn vẹn với xác nhận thư viện an toàn.

## Khóa tệp theo nội dung mong đợi

Trang web có thể tải một thư viện từ CDN. Thuộc tính integrity chứa hash của đúng phiên bản tệp; trình duyệt tính lại trên byte nhận được và chỉ dùng tài nguyên nếu khớp. Với tài nguyên khác nguồn, cấu hình CORS cần cho phép quy trình kiểm tra.

Hash khớp cho biết byte giống bản đã chọn, không chứng minh bản đó không có lỗ hổng. Khi nâng phiên bản thư viện, nhóm cần cập nhật URL và hash cùng nhau từ nguồn đáng tin.

~~~html
<script src="https://cdn.example/lib-2.1.js"
        integrity="sha384-HASH_MAU"
        crossorigin="anonymous"></script>
~~~

HASH_MAU chỉ là chỗ giữ chỗ, không dùng để phát hành. Giá trị thật phải được tạo từ đúng tệp.

## Luyện tập
1. Trình duyệt nhận tệp có hash khác integrity khai báo. Có nên chạy tệp không?
2. Hash khớp có chứng minh thư viện không có lỗi bảo mật không?

### Đáp án gợi ý
1. Không; SRI yêu cầu khớp nội dung mong đợi.
2. Không; nó chứng minh tệp không đổi so với bản đã chọn, không chứng minh bản đó an toàn.

Xem [cheatsheet của bài](/cheatsheet/sri-kiem-tra-thu-vien-tu-cdn/).
