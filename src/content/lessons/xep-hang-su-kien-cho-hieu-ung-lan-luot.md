---
title: "Cho hiệu ứng xuất hiện theo thứ tự sự kiện"
summary: "Giữ các yêu cầu hiệu ứng trong danh sách để chạy lần lượt khi chúng đến dồn dập."
grades: [8]
topic: "Hàng đợi cho hiệu ứng trực quan"
keywords: ["lớp 8","hàng đợi","hiệu ứng","thứ tự đến"]
---

## Sau bài này

- Phân biệt thêm yêu cầu vào cuối hàng với lấy yêu cầu ở đầu.
- Dự đoán điều xảy ra khi hiệu ứng đang chạy và có yêu cầu mới.

## Ghi yêu cầu trước, xử lý lần lượt

Giả sử mỗi lần nhặt vật phẩm sẽ hiện một thông báo trong một giây. Nếu hai lần nhặt xảy ra sát nhau, việc ghi thẳng vào cùng ô chữ có thể làm thông báo đầu biến mất sớm. Mỗi lần nhặt hãy thêm tên thông báo vào cuối danh sách chờ.

Một kịch bản riêng kiểm danh sách. Nếu có mục, lấy mục đầu và xóa khỏi hàng, hiện trong một giây, rồi mới lấy mục tiếp. Kịch bản nhận yêu cầu vẫn có thể thêm mục mới khi kịch bản hiển thị đang chờ.

## Ví dụ

Đang hiện “Nhặt táo”. Trong lúc đó, “Nhặt lê” và “Nhặt mận” lần lượt được thêm. Sau táo, màn hình hiện lê rồi mận, mỗi mục có đủ thời gian.

## Luyện tập

1. Hàng đang có `[B, C]`, hiệu ứng A đang chạy và D đến. Hàng chờ và thứ tự chạy tiếp sẽ ra sao?
2. Điều gì xảy ra nếu cả hai kịch bản đều lấy ở đầu hàng?

### Đáp án gợi ý

1. Hàng thành `[B, C, D]`. Sau A chạy B, C rồi D.
2. Hai kịch bản có thể lấy mục khi hiệu ứng trước chưa xong. Nên để một kịch bản duy nhất lấy và hiển thị.

Xem [cheatsheet Hàng đợi cho hiệu ứng trực quan](/cheatsheet/xep-hang-su-kien-cho-hieu-ung-lan-luot/).
