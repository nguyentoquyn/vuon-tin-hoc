---
title: "NAT và địa chỉ mạng nội bộ"
summary: "Theo dõi bộ định tuyến chia sẻ một địa chỉ công cộng cho nhiều thiết bị."
grades: [9]
topic: "Địa chỉ mạng và bộ định tuyến"
keywords: ["lớp 9", "NAT", "địa chỉ IP", "bộ định tuyến"]
---

## Sau bài này

- Phân biệt địa chỉ IP riêng trong mạng với địa chỉ công cộng.
- Mô tả NAT ánh xạ kết nối của nhiều thiết bị.
- Hiểu NAT không tự thay thế tường lửa hay bảo vệ toàn diện.

## Chia sẻ kết nối ra Internet

Trong nhà, máy tính bảng có thể dùng địa chỉ riêng như `192.168.1.12`, còn điện thoại dùng `192.168.1.13`. Bộ định tuyến chuyển yêu cầu ra ngoài bằng địa chỉ công cộng của mạng. NAT (Network Address Translation) ghi nhớ kết nối để dữ liệu trả về đúng thiết bị đã yêu cầu.

NAT giúp nhiều thiết bị dùng chung kết nối, nhưng không phải giải pháp bảo mật hoàn chỉnh. Thiết bị vẫn cần cập nhật, mật khẩu mạnh và quy tắc tường lửa phù hợp. Địa chỉ riêng thường chỉ có ý nghĩa trong mạng cục bộ; cùng một địa chỉ có thể xuất hiện ở nhiều gia đình.

## Ví dụ

Hai thiết bị gửi yêu cầu web qua bộ định tuyến. Bộ định tuyến tạo các mục ánh xạ khác nhau cho từng kết nối; khi phản hồi trở về, nó chuyển tới đúng thiết bị.

## Tự luyện

Hai gia đình cùng có thiết bị mang địa chỉ `192.168.1.12`. Điều đó có nhất thiết là trùng địa chỉ trên Internet không?

### Đáp án gợi ý

Không. Đây là địa chỉ riêng, có thể được dùng lại trong nhiều mạng nội bộ khác nhau.
