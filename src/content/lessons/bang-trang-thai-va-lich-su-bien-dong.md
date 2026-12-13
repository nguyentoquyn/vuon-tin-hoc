---
title: "Lưu trạng thái hiện tại và lịch sử thay đổi"
summary: "Dùng bảng hiện trạng hoặc bảng sự kiện để trả lời hai loại câu hỏi về thiết bị."
grades: [9]
topic: "Tổ chức dữ liệu trong cơ sở dữ liệu"
keywords: ["lớp 9","trạng thái","bảng sự kiện","lịch sử","mốc thời gian","mã thiết bị"]
---

## Mục tiêu

- Xác định bảng nào trả lời câu hỏi về trạng thái hiện tại và quá khứ.
- Đọc trạng thái mới nhất của từng thiết bị từ nhật ký.
- Chọn trường cần lưu để xếp đúng thứ tự sự kiện.

## Hai cách tổ chức bản ghi

Bảng hiện trạng có một hàng cho mỗi thiết bị. Khi thiết bị đổi trạng thái, ta sửa giá trị ở hàng đó. Bảng sự kiện dùng một hàng mới mỗi lần thay đổi. Mỗi hàng giữ mã thiết bị, thời điểm và trạng thái sau thay đổi.

Để suy ra hiện trạng từ nhật ký, xét các hàng của đúng thiết bị rồi lấy sự kiện mới nhất. Nếu hai sự kiện có cùng thời điểm ghi, cần trường thứ tự bổ sung. Ví dụ, mã số sự kiện tăng theo thứ tự ghi trong nhật ký.

## Ví dụ theo dõi máy ảnh

| Sự kiện | Giờ | Thiết bị | Trạng thái sau thay đổi |
| ---: | --- | --- | --- |
| 21 | 08:00 | M1 | Có sẵn |
| 22 | 08:10 | M2 | Có sẵn |
| 23 | 08:30 | M1 | Đang mượn |
| 24 | 09:00 | M1 | Có sẵn |

Tại 08:45, hàng mới nhất của M1 là 23 nên M1 đang được mượn. Sau 09:00, bảng hiện trạng ghi M1 và M2 đều có sẵn. Nhật ký vẫn cho phép tìm lượt mượn của M1.

## Thực hành

1. Viết hiện trạng của hai thiết bị sau sự kiện 24.
2. Thêm sự kiện 25 ở 09:00, M2 đang mượn, và sự kiện 26 cũng ở 09:00, M2 có sẵn. Theo quy tắc dùng số sự kiện để phân thứ tự, M2 có trạng thái gì sau cả hai?
3. Với câu hỏi “M1 được mượn lần đầu lúc nào?”, cần giữ bảng nào?

### Đáp án gợi ý

1. M1 có sẵn, M2 có sẵn.
2. M2 có sẵn vì sự kiện 26 đến sau 25 theo quy ước.
3. Dùng bảng sự kiện để tìm lần xuất hiện đầu tiên của trạng thái “Đang mượn”, ở 08:30.

Xem [cheatsheet của bài](/cheatsheet/bang-trang-thai-va-lich-su-bien-dong/).
