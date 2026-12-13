---
title: "Viết tiêu chí chấp nhận kiểm tra được"
summary: "Chuyển mong muốn của người dùng thành điều kiện quan sát được để nhóm biết khi nào một chức năng đáp ứng yêu cầu."
grades: [9]
topic: "Yêu cầu và tiêu chí chấp nhận phần mềm"
keywords: ["lớp 9","yêu cầu phần mềm","tiêu chí chấp nhận","user story","kiểm thử"]
---

## Mục tiêu

- Viết một yêu cầu ngắn từ góc nhìn người dùng.
- Tạo tiêu chí chấp nhận có thể quan sát và kiểm tra.
- Phân biệt yêu cầu với cách lập trình bên trong.

## Giải thích

Yêu cầu mô tả điều người dùng cần đạt được. Một câu mẫu là: “Là [vai trò], tôi muốn [khả năng] để [lợi ích].” Câu đó giúp nhóm giữ mục tiêu, nhưng chưa luôn đủ để kiểm tra. **Tiêu chí chấp nhận** bổ sung các điều kiện cụ thể về kết quả trong những tình huống quan trọng.

Tiêu chí nên nói điều người dùng có thể thấy, không ép nhóm phải dùng một thuật toán hoặc thư viện nhất định. Hãy xét trường hợp bình thường, dữ liệu thiếu và giá trị biên. Một yêu cầu tốt cần vừa có thể kiểm tra vừa đủ nhỏ để nhóm hoàn thành và trao đổi.

## Ví dụ

Yêu cầu: “Là người tham gia câu lạc bộ, tôi muốn xem lịch sinh hoạt để biết giờ bắt đầu.”

Tiêu chí:
- Khi lịch đã được công bố, người dùng nhìn thấy ngày, giờ và địa điểm.
- Khi chưa có lịch, trang hiện thông báo “Chưa có lịch mới”.
- Giờ được ghi theo múi giờ địa phương của câu lạc bộ.

Các tiêu chí không nói trang phải dùng bảng hay thẻ; nhóm có thể chọn cách trình bày rồi thử với người dùng.

## Luyện tập

Viết một yêu cầu cho màn hình đặt chỗ phòng học. Nêu hai tiêu chí có thể kiểm tra, trong đó có một trường hợp phòng đã được đặt.

## Đáp án gợi ý

Yêu cầu: “Là học sinh phụ trách hoạt động, tôi muốn xem phòng còn trống để chọn thời gian phù hợp.” Tiêu chí: lịch hiển thị giờ trống; khi gửi yêu cầu vào giờ đã kín, ứng dụng từ chối và giữ lại lựa chọn để người dùng chọn giờ khác.

