---
title: "Theo dõi kết nối bằng thông điệp heartbeat"
summary: "Dùng nhịp xác nhận và thời hạn chờ để phát hiện khi một thiết bị lâu chưa báo trạng thái."
grades: [10]
topic: "Giám sát kết nối mạng"
keywords: ["lớp 10","heartbeat","timeout","nhịp xác nhận","trạng thái kết nối"]
---

## Mục tiêu

- Phân biệt chu kỳ gửi heartbeat và thời hạn chờ.
- Đọc chuỗi thời điểm để xác định trạng thái giám sát.
- Giải thích vì sao hết hạn chờ chỉ là dấu hiệu cần kiểm tra.

## Nhịp xác nhận và hạn chờ

Một dịch vụ có thể gửi thông điệp nhỏ theo chu kỳ để báo mình còn phản hồi. Bên quan sát ghi lại thời điểm nhận heartbeat hợp lệ gần nhất. Nếu đã biết thời điểm đó, phép kiểm tra là `thời_điểm_hiện_tại - lần_nhận_cuối ≥ hạn_chờ`.

Chọn hạn dài hơn một chu kỳ giúp chịu được một số nhịp trễ hoặc mất. Hạn dài cũng làm hệ thống báo chậm hơn. Khi chưa từng nhận nhịp, có thể dùng trạng thái “đang chờ xác nhận” và đặt riêng hạn khởi tạo. Một nhịp mới cập nhật trạng thái quan sát cho kết nối tương ứng.

## Ví dụ bảng thông báo trong phòng máy

Thiết bị gửi nhịp mỗi 2 giây. Bên quan sát dùng hạn chờ 6 giây và ghi nhận nhịp cuối vào giây 10. Ở giây 15, mới qua 5 giây nên chưa hết hạn. Ở giây 16, hệ thống hiển thị “Chưa nhận xác nhận trong 6 giây”. Nếu nhận nhịp hợp lệ ở giây 17, hệ thống cập nhật trạng thái và dùng mốc 17 cho lần tính tiếp theo.

## Thực hành

1. Với nhịp cuối ở giây 21 và hạn 8 giây, lần kiểm tra ở giây 28 và 29 cho kết quả nào?
2. Mất một nhịp giữa hai nhịp cách nhau 2 giây. Nếu nhịp tiếp theo đến đúng lịch, khoảng cách giữa hai nhịp nhận được là bao nhiêu?
3. Nêu hai nguyên nhân khiến không nhận được nhịp.

### Đáp án gợi ý

1. Giây 28 mới qua 7 giây. Giây 29 đủ 8 giây nên hết hạn.
2. 4 giây vì một kỳ gửi bị bỏ qua.
3. Ví dụ đường truyền bị gián đoạn hoặc ứng dụng gửi đang bận và phản hồi muộn. Cần thêm thông tin để xác định nguyên nhân.

Xem [cheatsheet của bài](/cheatsheet/heartbeat-theo-doi-ket-noi/).
