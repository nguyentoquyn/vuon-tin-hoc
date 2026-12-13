---
title: "Hủy yêu cầu fetch cũ bằng AbortController"
summary: "Dừng yêu cầu mạng không còn cần thiết khi người dùng đổi truy vấn."
grades: [10]
topic: "Hủy tác vụ mạng bất đồng bộ trong trình duyệt"
keywords: ["lớp 10","JavaScript","AbortController","fetch","hủy yêu cầu"]
---

## Sau bài này
- Tạo AbortController và truyền signal vào fetch.
- Hủy yêu cầu bằng abort khi đầu vào mới thay thế yêu cầu cũ.
- Xử lý lỗi hủy riêng với lỗi mạng thông thường.

## Dùng signal để yêu cầu API dừng

AbortController cung cấp signal cho API có hỗ trợ, chẳng hạn fetch. Khi gọi controller.abort(), yêu cầu phía trình duyệt được hủy và Promise fetch thường bị từ chối với lỗi AbortError. Bắt lỗi này riêng để không báo “mạng hỏng” khi người dùng chỉ đổi lựa chọn.

Hủy ở trình duyệt không thể thu hồi công việc máy chủ đã nhận hoặc hoàn tác hành động ghi dữ liệu. Với thao tác làm thay đổi dữ liệu, máy chủ vẫn cần kiểm tra quyền và trạng thái.

~~~javascript
const controller = new AbortController();
const response = await fetch("/api/search?q=hoa", {
  signal: controller.signal
});
// Khi truy vấn mới thay thế:
controller.abort();
~~~

Giao diện có thể giữ một controller hiện hành và hủy nó trước khi bắt đầu lượt tìm mới.

## Luyện tập
1. Đổi truy vấn tìm kiếm thì gọi hàm nào để hủy lượt cũ?
2. Nếu máy chủ đã nhận yêu cầu ghi, abort có đảm bảo dữ liệu được hoàn tác không?

### Đáp án gợi ý
1. controller.abort().
2. Không. Abort dừng phía trình duyệt; máy chủ có thể đã xử lý yêu cầu.

Tham khảo: [MDN AbortController](https://developer.mozilla.org/en-US/docs/Web/API/AbortController).

Xem [cheatsheet của bài](/cheatsheet/javascript-abortcontroller-huy-fetch-cu/).
