---
title: "Thử từng bước để tìm lỗi đường đi"
summary: "So sánh vị trí dự kiến và vị trí thật sau từng lệnh chuyển động để xác định nơi xuất hiện lỗi."
grades: [4]
topic: "Lập trình trực quan"
keywords: ["lớp 4", "kiểm thử", "tìm lỗi", "vị trí", "lệnh chuyển động"]
---

## Sau bài này

- Nêu được vị trí và hướng bắt đầu trước khi chạy kịch bản.
- Ghi lại vị trí sau mỗi lệnh chuyển động.
- Tìm được bước đầu tiên mà vị trí thật khác dự đoán.

## Dự đoán trước khi chạy

Nhân vật bắt đầu tại `(0, 0)` và quay sang phải. Kịch bản yêu cầu đi 10 bước, quay phải 90 độ, rồi đi tiếp 10 bước. Nếu mỗi bước đổi một đơn vị tọa độ:

| Sau lệnh | Vị trí dự kiến | Hướng |
| --- | --- | --- |
| Bắt đầu | `(0, 0)` | Sang phải |
| Đi 10 bước | `(10, 0)` | Sang phải |
| Quay phải 90° | `(10, 0)` | Xuống dưới |
| Đi 10 bước | `(10, -10)` | Xuống dưới |

Nếu nhân vật kết thúc ở `(0, -20)`, hãy so từng dòng. Có thể lệnh quay phải đang đặt trước lần di chuyển đầu, khiến nhân vật đi xuống ngay từ đầu.

## Cô lập lỗi

Chạy lại từ cùng vị trí và hướng ban đầu. Tạm dừng sau mỗi lệnh, ghi vị trí, rồi so với bảng. Khi tìm ra bước đầu tiên lệch, sửa đúng một vị trí lệnh và thử lại. Nếu thay nhiều lệnh cùng lúc, khó xác định thay đổi nào đã sửa lỗi.

Đừng chỉ nhìn điểm cuối: hai lỗi khác nhau có thể tình cờ đưa nhân vật tới cùng một ô. Theo dõi từng bước sẽ giúp phát hiện sớm hơn.

## Thực hành: đi quanh một ô

Hãy đặt nhân vật ở `(0, 0)` và lập kịch bản đi thành hình vuông cạnh 5 bước. Ghi vị trí sau mỗi đoạn thẳng. Nếu đoạn cuối không về điểm đầu, kiểm tra số lần quay và hướng quay.

## Tự kiểm tra

1. Vì sao cần ghi hướng lúc bắt đầu?
2. Vị trí sau lần đi thứ nhất là gì?
3. Bước nào cần kiểm tra nếu nhân vật đi xuống thay vì sang phải?

### Đáp án gợi ý

1. Vì cùng lệnh “đi tới” có thể tạo hướng khác tùy hướng nhân vật đang nhìn.
2. `(10, 0)`.
3. Kiểm tra có lệnh quay trước lần đi đầu hay không.
