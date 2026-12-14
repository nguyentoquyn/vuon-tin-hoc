---
title: "Bảng mạch điều khiển và cơ cấu chấp hành của robot"
summary: "Lần theo tín hiệu từ cảm biến qua bảng mạch đến động cơ; phân biệt động cơ DC và servo."
grades: [10]
topic: "Chuyên đề học tập Khoa học máy tính · robot giáo dục"
keywords: ["lớp 10", "robot giáo dục", "bảng mạch điều khiển", "động cơ DC", "servo"]
---

## Sau bài này

- Chỉ được các nhóm cổng và bộ phận chính trên sơ đồ bảng mạch của bộ robot đang học.
- Giải thích được đường đi của tín hiệu từ đầu vào tới cơ cấu chấp hành.
- Phân biệt được vai trò của động cơ DC và động cơ servo trong một tình huống.

## Bảng mạch nhận lệnh và điều khiển

Bảng mạch điều khiển là nơi chương trình được thực thi. Tùy bộ kit, trên đó có thể thấy bộ xử lí, cổng kết nối cảm biến, cổng điều khiển động cơ, đèn báo, nút bấm và mạch cấp nguồn. Một số bộ phận nằm trên mạch chính, một số khác là mô-đun rời. Hãy đọc sơ đồ của chính bộ kit; vị trí và nhãn cổng không giống nhau ở mọi robot.

Luồng làm việc có thể mô tả như sau:

| Vai trò | Ví dụ | Câu hỏi cần trả lời |
| --- | --- | --- |
| Đầu vào | Cảm biến khoảng cách | Robot nhận được thông tin gì? |
| Xử lí | Bộ điều khiển chạy chương trình | Điều kiện nào được kiểm tra? |
| Chấp hành | Mạch điều khiển đầu ra và động cơ | Robot tạo ra hành động gì? |
| Nguồn | Pin hoặc bộ cấp nguồn theo kit | Nguồn có đúng loại được khuyến nghị không? |

Mạch điều khiển tạo tín hiệu ra lệnh; động cơ thường cần mạch điều khiển công suất phù hợp. Không tự nối động cơ vào một chân hoặc nguồn bất kỳ. Khi lắp thật, dùng đúng sơ đồ, điện áp và hướng dẫn của giáo viên.

## Hai kiểu động cơ thường gặp

- **Động cơ DC** quay liên tục. Đổi chiều quay hoặc tốc độ cần lệnh và mạch phù hợp. Trên robot hai bánh, điều khiển hai động cơ ở tốc độ khác nhau có thể làm xe rẽ.
- **Động cơ servo** nhận lệnh tới một vị trí hoặc góc trong phạm vi thiết kế. Nó thường dùng cho tay gắp hay cơ cấu cần đổi góc.

Giá trị lệnh không bảo đảm vị trí cơ học chính xác tuyệt đối. Tải, nguồn điện, lắp ráp và giới hạn của thiết bị đều ảnh hưởng kết quả.

## Ví dụ lần theo một quyết định

Giả sử robot đang đứng trước một vạch đen. Cảm biến gửi trạng thái “đã thấy vạch”; bộ điều khiển so trạng thái đó với điều kiện trong chương trình; đầu ra yêu cầu động cơ dừng và đèn báo bật. Hãy chỉ ra ba phần theo thứ tự: đầu vào, xử lí, đầu ra. Nếu đèn bật nhưng bánh vẫn quay, kiểm tra riêng lệnh dừng và kết nối động cơ theo tài liệu kit.

## Thực hành: đọc sơ đồ khối

Dùng sơ đồ của bộ kit hoặc sơ đồ giả lập gồm bảng mạch, một cảm biến, hai động cơ và một servo.

1. Tô màu đường tín hiệu đầu vào và đường lệnh đầu ra.
2. Ghi bộ phận nào đọc chương trình và bộ phận nào làm động cơ quay.
3. Chọn động cơ phù hợp cho bánh xe và cho tay gắp; giải thích lựa chọn.
4. Liệt kê thông tin cần xem trước khi cắm một mô-đun mới.

### Đáp án gợi ý

Bộ điều khiển đọc tín hiệu cảm biến và phát lệnh tới đầu ra. Động cơ DC thường hợp với chuyển động bánh xe liên tục; servo hợp với thao tác cần đổi góc. Trước khi nối cần kiểm tra đúng sơ đồ/cổng của bộ kit, nguồn cho phép và hướng dẫn an toàn.
