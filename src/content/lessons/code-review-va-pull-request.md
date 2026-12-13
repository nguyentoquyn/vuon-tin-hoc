---
title: "Rà soát thay đổi mã nguồn bằng pull request"
summary: "Đọc một thay đổi nhỏ theo yêu cầu, luồng xử lý và ca kiểm thử trước khi hợp nhất vào nhánh chính."
grades: [10]
topic: "Rà soát mã nguồn trong nhóm"
keywords: ["lớp 10","code review","pull request","diff","kiểm thử","phát triển phần mềm"]
---

## Mục tiêu

- Đọc diff để xác định chính xác phần nào đã đổi.
- Đối chiếu thay đổi với yêu cầu và ca kiểm thử.
- Viết nhận xét cụ thể, tôn trọng và có thể hành động.

## Giải thích

**Rà soát mã nguồn** là việc một người khác xem thay đổi trước khi nhóm hợp nhất. Pull request (PR) tập hợp mô tả, diff, thảo luận và kết quả kiểm tra cho một thay đổi. Người rà soát cần hiểu mục tiêu trước, rồi theo luồng dữ liệu để tìm lỗi logic, trường hợp biên, thông tin nhạy cảm hoặc phần khó bảo trì.

Nhận xét nên chỉ rõ vị trí và lý do. Thay vì viết “mã xấu”, có thể hỏi “Nếu danh sách rỗng, hàm này trả gì? Thêm ca đó vào kiểm thử được không?”. Rà soát bổ sung cho kiểm thử chứ không thay thế nó; một PR được chấp thuận vẫn có thể còn lỗi. Thay đổi nhỏ, có mô tả rõ thường dễ kiểm tra hơn.

## Ví dụ

PR thay cách tính số chỗ còn trống. Người rà soát:
1. Xác nhận yêu cầu nói chỗ trống không thể âm.
2. Đọc công thức mới và thử tình huống sức chứa bằng số người đang có.
3. Kiểm tra có ca kiểm thử cho phòng đầy và phòng còn chỗ.
4. Ghi nhận xét nếu giá trị biên chưa được xử lý.

## Luyện tập

Một PR thêm nút “Lưu” nhưng chỉ thử trường hợp nhập đầy đủ. Viết một nhận xét ngắn, chỉ ra ca cần bổ sung mà không quy lỗi cho người viết.

## Đáp án gợi ý

“Bạn có thể thêm ca khi tên còn trống không? Mình muốn xác nhận nút Lưu báo lỗi phù hợp và không tạo bản ghi thiếu tên.”

