---
title: "Ước lượng dung lượng video từ tốc độ bit trung bình"
summary: "Đổi thời lượng và tốc độ bit về cùng hệ đơn vị để ước lượng dung lượng tệp xuất."
grades: [9]
topic: "Ước lượng tệp đa phương tiện theo bitrate"
keywords: ["lớp 9","video","tốc độ bit","bitrate trung bình","MB"]
---

## Mục tiêu

- Tính dung lượng gần đúng của video từ tốc độ bit và thời lượng.
- Cộng phần âm thanh khi thông số video và âm thanh được ghi riêng.

## Giải thích

Tốc độ bit trung bình là lượng bit đi qua mỗi giây tính trung bình trên cả đoạn. Nếu bảng xuất ghi riêng tốc độ phần hình và tiếng, cộng hai giá trị cùng đơn vị. Sau đó nhân tổng tốc độ với số giây. Với quy đổi thập phân, `8 bit = 1 byte` và `1 Mb/s` trong một giây tương ứng `1/8 MB`.

Đây là ước lượng. Tệp có thể thêm thông tin đóng gói. Nội dung dùng tốc độ thay đổi vẫn có thể được ước tính nếu biết tốc độ trung bình.

## Ví dụ

Một video dài 40 giây có phần hình trung bình 3,8 Mb/s và phần tiếng 0,2 Mb/s. Tổng khoảng 4 Mb/s. Dung lượng ước tính `4 × 40 / 8 = 20 MB`, chưa tính phần đóng gói.

## Luyện tập

1. Một clip 30 giây có tốc độ tổng 2,4 Mb/s. Dung lượng ước tính là bao nhiêu MB?
2. Nếu đã có tốc độ trung bình tổng gồm hình và tiếng, có cần cộng phần tiếng lần nữa không?

### Đáp án gợi ý

1. Khoảng 9 MB.
2. Không cộng lần nữa. Tốc độ tổng đã gồm cả phần âm thanh.

Xem [cheatsheet của bài](/cheatsheet/uoc-luong-dung-luong-video-tu-toc-do-bit/).
