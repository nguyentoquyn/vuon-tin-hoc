---
title: "Lập trình điều khiển còi, đèn và phụ kiện robot"
summary: "Điều khiển thiết bị đầu ra để báo trạng thái, phản hồi sự kiện và hỗ trợ người dùng."
grades: [10]
topic: "Chuyên đề học tập Khoa học máy tính · robot giáo dục"
keywords: ["lớp 10", "robot", "còi", "đèn LED", "phụ kiện", "đầu ra"]
---

## Sau bài này

- Nhận biết được phụ kiện nào nhận lệnh đầu ra.
- Viết được quy tắc bật/tắt đèn hoặc còi theo trạng thái chương trình.
- Kiểm tra được đầu ra riêng trước khi ghép vào chương trình chuyển động.

## Phụ kiện làm tín hiệu dễ nhận ra

Đèn LED có thể báo trạng thái như sẵn sàng, đang xử lí hoặc gặp vật cản. Còi phát tín hiệu âm thanh khi chương trình yêu cầu. Một số bộ kit có phụ kiện khác, nhưng chân kết nối, kiểu lệnh và giới hạn điện áp do nhà sản xuất quy định. Không tự nối LED/còi ngoài kit nếu chưa có sơ đồ và hướng dẫn.

Ví dụ thiết kế trạng thái:

| Trạng thái | Đèn | Còi | Ý nghĩa |
| --- | --- | --- | --- |
| Sẵn sàng | Sáng ngắn một lần | Tắt | Có thể bắt đầu |
| Gặp vật cản | Nháy theo nhịp chậm | Một tiếng ngắn | Robot dừng để chờ |
| Hoàn tất | Sáng ổn định | Tắt | Nhiệm vụ đã kết thúc |

Mã giả:

§§§text
nếu trạng_thái = "gặp vật cản"
    dừng động cơ
    bật đèn cảnh báo
    phát một tiếng ngắn
nếu trạng_thái = "hoàn tất"
    dừng động cơ
    tắt còi
§§§

Không để còi kêu liên tục; tín hiệu phải dễ phân biệt nhưng không gây khó chịu. Nếu đèn hoặc còi không đáp ứng, thử riêng phụ kiện với mẫu được giáo viên duyệt, kiểm tra đúng cổng và cấu hình đầu ra, rồi mới ghép lại.

## Thực hành: thiết kế bộ báo trạng thái

Chọn ba trạng thái cho robot giao hàng giả lập. Gán một tín hiệu đèn/còi dễ phân biệt cho từng trạng thái và ghi khi nào tín hiệu tắt. Nếu chưa có phụ kiện thật, mô tả bảng trạng thái và truy vết bằng giấy.

### Tự kiểm tra

1. Đèn LED và cảm biến khác nhau ở vai trò nào?
2. Vì sao nên thử phụ kiện riêng trước khi ghép vào chương trình lái?
3. Thiết kế tín hiệu thế nào để tránh báo liên tục?

### Đáp án gợi ý

LED nhận lệnh đầu ra, cảm biến đưa dữ liệu vào; thử riêng giúp khoanh vùng sai cổng/cấu hình; giới hạn thời lượng và chỉ báo theo trạng thái có ý nghĩa.
