---
title: "Sơ đồ mạng hình sao và đường dự phòng"
summary: "So sánh mạng có điểm nối trung tâm với mạng nhiều đường để thấy nơi dễ xảy ra gián đoạn."
grades: [7]
topic: "Cấu trúc kết nối mạng"
keywords: ["lớp 7", "mạng", "hình sao", "dự phòng", "điểm lỗi"]
---

## Sau bài này

- Đọc được sơ đồ mạng hình sao đơn giản.
- Nhận ra thiết bị hoặc đường nối nào là điểm lỗi chung.
- So sánh lợi ích và chi phí của một kết nối dự phòng.

## Các đường nối tạo thành cấu trúc

Trong mạng **hình sao**, mỗi thiết bị nối về một điểm trung tâm, chẳng hạn bộ chuyển mạch. Cấu trúc này dễ thêm thiết bị và tìm một số lỗi: nếu một dây riêng hỏng, thường chỉ thiết bị ở cuối dây đó bị ảnh hưởng. Nhưng nếu điểm trung tâm ngừng hoạt động, nhiều thiết bị có thể cùng mất kết nối.

Một mạng có nhiều đường nối thay thế có thể tiếp tục hoạt động khi một đường hỏng. Tuy vậy, thêm đường làm hệ thống tốn chi phí, cần quản lý và đôi khi cần quy tắc để tránh dữ liệu đi vòng lặp. Sơ đồ giúp ta đặt câu hỏi về độ dự phòng; mạng thật còn có thiết bị và cấu hình cụ thể.

## Ví dụ: cảm biến trong nhà kính

Ba cảm biến nhiệt độ gửi số đo về một máy thu trung tâm. Nếu dây cảm biến thứ hai bị tuột, hai cảm biến còn lại vẫn có thể gửi dữ liệu; nếu máy thu hỏng, cả ba mất nơi nhận. Người thiết kế có thể thêm máy thu dự phòng hoặc đường nối thứ hai, nhưng cần người phụ trách kiểm tra và duy trì chúng.

## Luyện tập

Một nhóm vẽ bốn máy tính nối vào cùng một switch. Điều gì có thể xảy ra khi một dây máy tính bị hỏng? Điều gì xảy ra nếu switch mất điện? Nêu một cách giảm rủi ro và một chi phí đi kèm.

### Đáp án gợi ý

Máy tính có dây hỏng có thể mất kết nối riêng; nếu switch mất điện, cả bốn máy có thể bị ảnh hưởng. Có thể dùng thiết bị hoặc đường nối dự phòng, nhưng phải mua, cấp nguồn, cấu hình và kiểm tra thiết bị dự phòng.
