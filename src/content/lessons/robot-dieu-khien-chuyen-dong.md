---
title: "Lập trình chuyển động cho robot"
summary: "Dùng lệnh động cơ DC và servo để tạo chuyển động, rồi kiểm tra ảnh hưởng của tốc độ và thời gian."
grades: [10]
topic: "Chuyên đề học tập Khoa học máy tính · robot giáo dục"
keywords: ["lớp 10", "robot", "động cơ DC", "servo", "chuyển động"]
---

## Sau bài này

- Giải thích được đầu ra của động cơ DC và servo khác nhau thế nào.
- Lập được trình tự lệnh tạo chuyển động tiến, rẽ và đưa cơ cấu tới một vị trí.
- Đề xuất được ca thử an toàn cho mỗi lệnh.

## Từ lệnh đến chuyển động

Động cơ DC thường điều khiển bánh xe quay liên tục. Một robot hai bánh có thể đi thẳng khi hai bánh nhận lệnh tương tự; đổi tương quan tốc độ hoặc chiều quay có thể làm robot rẽ. Servo thường di chuyển tới góc hoặc vị trí trong giới hạn thiết kế, nên phù hợp với tay gắp. Tên lệnh, miền giá trị và cách lắp phụ thuộc thiết bị.

Mã giả:

```text
khi được giáo viên cho phép bắt đầu
    đặt tốc độ thấp
    cho bánh trái và phải tiến trong khoảng ngắn
    dừng cả hai động cơ
```

Đây là thứ tự logic, không cam kết robot đi được một khoảng cách chính xác. Pin yếu, bánh trượt, tải và mặt sàn làm quãng đường thay đổi. Với servo, hãy thử trong vùng chuyển động trống, không ép cơ cấu qua điểm chặn.

## Thử có kiểm soát

Dùng bảng sau trong mô phỏng hoặc quan sát do giáo viên hướng dẫn:

| Lần | Lệnh hai bánh | Lệnh servo | Điều mong đợi | Ghi nhận |
| --- | --- | --- | --- | --- |
| 1 | Cùng chiều, tốc độ thấp | Không đổi | Robot tiến | Ghi hướng và độ ổn định |
| 2 | Hai bánh chênh tốc độ | Không đổi | Robot đổi hướng | Ghi hướng rẽ |
| 3 | Dừng hai bánh | Đổi vị trí nhỏ | Robot dừng, cơ cấu đổi góc | Ghi va chạm/kẹt nếu có |

Đừng tăng tốc độ chỉ để đạt một khoảng cách khi chưa hiệu chỉnh. Nếu robot rẽ sai, kiểm tra hướng gắn động cơ, tên cổng, quy ước chiều quay và độ bám của bánh.

### Tự kiểm tra

1. Lệnh động cơ DC phù hợp với chuyển động nào?
2. Vì sao thời gian chạy giống nhau không luôn cho cùng quãng đường?
3. Cần làm gì trước khi thử servo gần một tay gắp?

### Đáp án gợi ý

DC làm bánh xe quay liên tục; kết quả còn phụ thuộc pin, tải và mặt sàn; dọn vùng chuyển động, bắt đầu nhỏ và theo tài liệu bộ kit.
