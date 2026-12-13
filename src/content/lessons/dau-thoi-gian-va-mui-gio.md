---
title: "Dấu thời gian và múi giờ"
summary: "Đọc thời điểm có kèm múi giờ và quy đổi lịch hẹn sang giờ địa phương."
grades: [7]
topic: "Thời gian trong dữ liệu số"
keywords: ["lớp 7", "dấu thời gian", "múi giờ", "UTC", "lịch hẹn"]
---

## Sau bài này

- Nhận biết thời điểm và múi giờ trong một dấu thời gian.
- Quy đổi giờ UTC sang giờ Việt Nam trong ví dụ đơn giản.
- Kiểm tra ngày có thể đổi khi quy đổi qua nửa đêm.

## Thời điểm cần một mốc chung

Một dấu thời gian có thể ghi ngày, giờ và múi giờ. Cùng “9 giờ sáng” có thể chỉ hai thời điểm khác nhau ở hai nơi. UTC là mốc tham chiếu chung; nhiều dịch vụ lưu hoặc trao đổi thời điểm theo UTC rồi hiển thị theo giờ địa phương.

Việt Nam dùng UTC+7. Muốn đổi một giờ UTC sang giờ Việt Nam, cộng 7 giờ. Nếu kết quả từ 24:00 trở lên, trừ 24 giờ và chuyển sang ngày kế tiếp. Khi đổi chiều từ giờ Việt Nam sang UTC, trừ 7 giờ; nếu kết quả nhỏ hơn 00:00 thì lùi về ngày trước.

Một số nơi đổi giờ theo mùa, nên khi đọc lịch ở quốc gia khác cần xem múi giờ được ghi và ngày diễn ra sự kiện. Không nên tự đoán chỉ từ tên thành phố.

## Ví dụ: buổi phát trực tiếp

Một buổi phát trực tiếp bắt đầu lúc 18:30 UTC ngày 12 tháng 6. Cộng 7 giờ được 25:30; trừ 24 giờ là 01:30 ngày 13 tháng 6 ở Việt Nam. Ngày địa phương đã chuyển sang hôm sau.

## Luyện tập

1. Một cuộc họp bắt đầu 08:00 UTC ngày 4 tháng 10. Mấy giờ ở Việt Nam?
2. Một trận đấu bắt đầu 22:15 UTC ngày 2 tháng 3. Đổi sang giờ Việt Nam.
3. Vì sao chỉ ghi “20:00” có thể chưa đủ để gửi lịch cho một nhóm ở nhiều nước?

### Đáp án gợi ý

1. 15:00 ngày 4 tháng 10.
2. 05:15 ngày 3 tháng 3; cộng 7 giờ và sang ngày kế tiếp.
3. Cần biết ngày và múi giờ; cùng số giờ địa phương có thể là các thời điểm khác nhau.
