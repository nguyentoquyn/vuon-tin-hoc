---
title: "QUIC giữ kết nối khi thiết bị đổi mạng"
summary: "Hiểu connection ID giúp một kết nối QUIC tiếp tục qua thay đổi địa chỉ mạng."
grades: [9]
topic: "Duy trì phiên QUIC qua thay đổi đường mạng"
keywords: ["lớp 9","QUIC","UDP","connection ID","di động"]
---

## Sau bài này
- Phân biệt nhận diện kết nối QUIC với chỉ dựa vào cặp địa chỉ IP/cổng.
- Giải thích vì sao đổi từ Wi-Fi sang mạng di động có thể không phải tạo phiên ứng dụng mới.
- Nêu một giới hạn về hỗ trợ hoặc quyền riêng tư.

## Nhận diện phiên không chỉ bằng địa chỉ

Một kết nối TCP thường được nhận diện qua địa chỉ và cổng của hai đầu. Khi điện thoại đổi từ Wi-Fi sang mạng di động, địa chỉ phía máy thay đổi và kết nối cũ có thể bị ngắt. QUIC chạy trên UDP nhưng có mã kết nối để máy chủ nhận biết phiên logic qua thay đổi đường truyền, nếu hai phía hỗ trợ và cấu hình cho phép.

Connection ID không biến mạng thành bất tử: mất tín hiệu lâu, máy chủ hết thời gian chờ hoặc chính sách bảo mật vẫn có thể buộc kết nối lập lại. Mã kết nối cũng cần được quản lý để không tạo dấu vết theo dõi không cần thiết.

## Ví dụ

Một cuộc gọi dùng QUIC đi qua Wi-Fi; điện thoại chuyển sang 4G. Địa chỉ IP đổi, nhưng client gửi mã kết nối được máy chủ chấp nhận nên luồng logic có thể tiếp tục mà không tạo phiên mới.

## Luyện tập
1. Vì sao chỉ dựa vào IP nguồn có thể làm mất kết nối sau khi đổi mạng?
2. Connection ID có bảo đảm cuộc gọi không bao giờ gián đoạn không?

### Đáp án gợi ý
1. IP nguồn có thể đổi khi thiết bị chuyển từ Wi-Fi sang mạng di động.
2. Không. Thiết bị/máy chủ cần hỗ trợ, đường mạng phải hoạt động và phiên chưa hết thời gian chờ.

Xem [cheatsheet của bài](/cheatsheet/quic-giu-phien-khi-doi-mang/).
