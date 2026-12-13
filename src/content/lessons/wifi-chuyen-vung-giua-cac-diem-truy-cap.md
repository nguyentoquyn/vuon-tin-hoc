---
title: "Theo dõi thiết bị Wi-Fi chuyển giữa các điểm truy cập"
summary: "Đọc thay đổi điểm truy cập khi một thiết bị di chuyển trong cùng hệ thống Wi-Fi."
grades: [10]
topic: "Vùng phủ sóng và chuyển vùng Wi-Fi"
keywords: ["lớp 10", "Wi-Fi", "roaming", "điểm truy cập", "SSID", "BSSID"]
---

## Mục tiêu

- Phân biệt tên mạng Wi-Fi và danh tính điểm truy cập đang phục vụ.
- Mô tả vì sao một thiết bị có thể chuyển điểm truy cập khi di chuyển.
- Đối chiếu thời điểm chuyển điểm truy cập với lần gián đoạn đã đo.

## Giải thích

Nhiều điểm truy cập có thể cùng phát một tên mạng (SSID) tại các khu vực khác nhau. Thiết bị kết nối với một điểm truy cập cụ thể, có thể nhận biết qua BSSID của kết nối. Khi di chuyển, thiết bị có thể chọn một điểm khác nếu tín hiệu và các điều kiện kết nối phù hợp. Hệ thống Wi-Fi có thể hỗ trợ quyết định này.

Việc chuyển vùng cần được đo ở đoạn di chuyển thật. Một tên Wi-Fi giống nhau chỉ cho biết hai điểm đang phát cùng tên mạng. Khả năng đi tiếp một phiên đang dùng còn phụ thuộc cấu hình, phạm vi mạng và cách thiết bị thực hiện chuyển vùng.

## Ví dụ

Một máy tính bảng dùng mạng `XuThucHanh`. Ở cửa xưởng gốm, nó đang nối điểm A; gần kho đất, nhật ký ghi chuyển sang điểm B lúc `09:14:21`. Trong bài đo, hai nhịp gửi dữ liệu bị trễ đúng khoảng này, rồi kết nối ổn định. Tên mạng vẫn được hiển thị là `XuThucHanh`. Đo lặp lại giúp xem hiện tượng có thường xảy ra ở đúng chỗ đó hay không.

## Luyện tập

1. Tên mạng giữ nguyên nhưng BSSID thay đổi trong lúc đi qua hành lang. Dấu hiệu này gợi ý sự kiện nào?
2. Mạng bị chậm một lần dù BSSID không đổi. Nên theo dõi thêm số liệu nào trước khi gán nguyên nhân cho chuyển vùng?

## Đáp án gợi ý

1. Thiết bị đã chuyển sang một điểm truy cập hoặc giao diện phát khác trong cùng tên mạng.
2. Ghi lại thời điểm, BSSID, độ trễ và mức tín hiệu trước, trong và sau khi xảy ra. Lặp phép đo cùng đường đi để xem có đổi điểm truy cập hay nguyên nhân khác.

Xem [cheatsheet của bài](/cheatsheet/wifi-chuyen-vung-giua-cac-diem-truy-cap/).
