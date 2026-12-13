---
title: "Phân quyền tệp theo nguyên tắc vừa đủ"
summary: "Hiểu quyền đọc, sửa và chạy tệp để tránh cấp quyền rộng hơn công việc cần."
grades: [9]
topic: "Quyền truy cập và an toàn hệ thống"
keywords: ["lớp 9", "quyền truy cập", "đọc", "sửa", "chạy", "an toàn số"]
---

## Sau bài này

- Phân biệt quyền xem, thay đổi và chạy một tệp.
- Giải thích nguyên tắc chỉ cấp quyền cần cho nhiệm vụ.
- Nhận biết vì sao không nên dùng chung tài khoản có quyền quản trị.

## Quyền truy cập giới hạn ai có thể làm gì

Hệ điều hành có thể giới hạn quyền đối với tệp hoặc thư mục. **Đọc** cho phép xem nội dung; **ghi/sửa** cho phép thay đổi; **chạy** cho phép khởi động chương trình. Tên gọi và cách cài đặt khác nhau giữa các hệ điều hành, nhưng ý tưởng chung là phân quyền theo người dùng hoặc nhóm.

Nguyên tắc **quyền tối thiểu** nghĩa là cấp đúng những quyền cần để hoàn thành việc. Nếu nhóm chỉ cần đọc tài liệu hướng dẫn, không cần cấp quyền xóa cả thư mục. Tài khoản quản trị có thể thay đổi nhiều thiết lập quan trọng nên chỉ dùng khi thật sự cần và theo hướng dẫn của người phụ trách.

## Ví dụ

Một nhóm học sinh cùng xem bộ câu hỏi. Giáo viên cho nhóm quyền đọc bản gốc và yêu cầu gửi bản trả lời riêng. Như vậy, các bạn có thể học mà không vô ý ghi đè tài liệu gốc.

## Thực hành: chọn quyền

Một bạn chỉ cần xem hình nền của dự án. Em có nên cấp cho bạn ấy quyền sửa và xóa toàn bộ thư mục dự án không? Nêu quyền tối thiểu phù hợp và giải thích.

### Đáp án gợi ý

Không. Cấp quyền xem/đọc hình nền là đủ. Quyền sửa hoặc xóa không cần cho nhiệm vụ này và có thể làm mất dữ liệu.
