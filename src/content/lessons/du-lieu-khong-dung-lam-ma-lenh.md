---
title: "Giữ dữ liệu người dùng tách khỏi lệnh chương trình"
summary: "Xử lý nội dung nhập như dữ liệu cần kiểm tra, không tự biến nó thành lệnh để chạy."
grades: [8]
topic: "Lập trình an toàn với dữ liệu nhập"
keywords: ["lớp 8", "lập trình an toàn", "dữ liệu nhập", "lệnh", "kiểm tra"]
---

## Sau bài này

- Phân biệt dữ liệu người dùng nhập với lệnh mà chương trình thực hiện.
- Giải thích rủi ro khi ứng dụng chạy nguyên văn nội dung nhập.
- Chọn cách giới hạn đầu vào theo quy tắc đã định.

## Nội dung nhập là dữ liệu, không tự trở thành lệnh

Một ứng dụng nhận văn bản, số hoặc lựa chọn để xử lý. Nếu chương trình lấy bất kỳ nội dung nào rồi yêu cầu máy tính thực hiện nó như lệnh, người dùng có thể vô tình hoặc cố ý làm chương trình thực hiện việc ngoài dự kiến.

Ví dụ máy tính điểm chỉ cần nhận số nguyên từ 0 đến 10. Nó nên chuyển đổi sang số, kiểm tra giới hạn rồi mới tính. Nếu nhập “2+2”, chương trình nên báo đây không phải số nguyên theo quy tắc, chứ không tự chạy biểu thức đó. Chỉ cho phép các lựa chọn đã định, như “cộng”, “trừ” hoặc “thoát”, thay vì thực thi một câu lệnh bất kỳ.

Khi thử phần mềm, dùng dữ liệu giả lập trong môi trường được giáo viên cho phép. Không thử lệnh lạ trên máy dùng chung, tài khoản thật hoặc dữ liệu của người khác.

## Ví dụ: bộ tính điểm

Quy tắc của bộ tính điểm là nhận một số nguyên từ 0 đến 10. Khi nhập 7, nó có thể kiểm tra miền rồi lưu điểm. Khi nhập −1, 12 hoặc “bảy”, nó báo đầu vào không hợp lệ. Nó không coi văn bản nhập là mã chương trình.

## Luyện tập

Một chương trình cần nhận số bước đi từ 1 đến 20. Người dùng gõ “3+4”. Nêu kết quả an toàn theo quy tắc và giải thích vì sao chương trình không nên tự tính biểu thức đó.

### Đáp án gợi ý

Báo rằng đầu vào phải là số nguyên trong khoảng 1–20. “3+4” là văn bản, không phải số nguyên theo quy tắc. Chạy nội dung nhập như lệnh có thể khiến chương trình làm việc ngoài dự kiến.
