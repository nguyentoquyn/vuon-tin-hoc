---
title: "Điều chỉnh cửa sổ gửi khi đường truyền bị nghẽn"
summary: "Mô phỏng tăng dần số gói đang chờ xác nhận và giảm nhanh khi có dấu hiệu nghẽn."
grades: [11]
topic: "Hiệu năng mạng máy tính"
keywords: ["lớp 11","nghẽn mạng","cửa sổ gửi","AIMD","ACK","gói đang bay"]
---

## Mục tiêu

- Giải thích cửa sổ gửi giới hạn lượng dữ liệu đang chờ xác nhận.
- Tính cửa sổ qua các vòng tăng cộng và giảm nhân.
- Phân tích tác động khi nhiều máy cùng tăng lượng gửi vào đường chung.

## Phản hồi từ đường truyền

Khi nhiều luồng gửi vào một đường ra, gói có thể xếp hàng. Nếu hàng đợi đầy, gói có thể bị loại. Cửa sổ chống nghẽn hạn chế lượng dữ liệu đã gửi nhưng chưa được xác nhận. Khi có xác nhận mới, bên gửi có thể đưa thêm dữ liệu vào phạm vi cửa sổ.

Ta dùng mô hình đơn giản theo vòng. Nếu không thấy dấu hiệu nghẽn, tăng cửa sổ thêm một gói. Nếu thấy nghẽn, chia đôi, làm tròn xuống và giữ tối thiểu một gói. Đây là ý tưởng tăng cộng, giảm nhân, gọi tắt là AIMD. TCP cổ điển dùng các quy tắc chi tiết hơn cho đoạn tăng, dấu hiệu nghẽn và phản ứng với mất gói. [RFC 5681 về kiểm soát nghẽn TCP](https://www.rfc-editor.org/rfc/rfc5681.html#section-3)

## Ví dụ qua bốn vòng

Cửa sổ ban đầu là 4 gói. Ba vòng đầu hoàn tất không có tín hiệu nghẽn, nên giá trị sau từng vòng là 5, 6 và 7. Vòng thứ tư thấy nghẽn, giảm về `7 // 2 = 3`. Nếu vòng kế tiếp thông suốt, tăng từ 3 lên 4.

## Thực hành

1. Bắt đầu từ 3, lần lượt gặp tốt, nghẽn, tốt, tốt. Ghi cửa sổ sau từng vòng.
2. Cửa sổ bằng 1 và có tín hiệu nghẽn. Kết quả theo quy tắc mô hình là gì?
3. Hai luồng đều có cửa sổ 5, gửi đủ cửa sổ trong mỗi vòng trên đường chung phục vụ 10 gói một vòng. Nếu cả hai tăng thêm một, lượng gói gửi vượt sức phục vụ bao nhiêu trong vòng kế?

### Đáp án gợi ý

1. `4, 2, 3, 4`.
2. Giữ ở 1 do ngưỡng tối thiểu.
3. Hai luồng gửi tổng 12 gói, vượt sức phục vụ 2 gói trong vòng đó.

Xem [cheatsheet của bài](/cheatsheet/kiem-soat-nghen-mang-cua-so/).
