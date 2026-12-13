---
title: "Giảm số ca thử bằng cách phủ từng cặp tham số"
summary: "Chọn một tập cấu hình nhỏ sao mỗi cặp lựa chọn đều xuất hiện ít nhất một lần."
grades: [11]
topic: "Thiết kế ca kiểm thử tổ hợp"
keywords: ["lớp 11","pairwise testing","ca kiểm thử","cấu hình","bao phủ tổ hợp"]
---

## Mục tiêu

1. Đếm số cấu hình đầy đủ khi nhiều tham số có nhiều lựa chọn.
2. Chọn bộ ca sao mọi cặp giá trị của hai tham số đều được thử.
3. Nêu giới hạn khi lỗi chỉ xuất hiện từ tương tác ba lựa chọn trở lên.

## Phủ từng cặp thay vì thử mọi cấu hình

Một ứng dụng có nhiều lựa chọn như chủ đề, ngôn ngữ, trạng thái mạng và loại thiết bị. Thử mọi tổ hợp có thể tăng rất nhanh: ba tham số nhị phân đã có 2³ = 8 cấu hình; sáu tham số nhị phân có 64. Pairwise testing chọn một tập nhỏ hơn sao cho mỗi cặp giá trị của hai tham số đều xuất hiện ít nhất một lần. Cách này hữu ích khi nhiều lỗi xuất phát từ tương tác hai thiết lập, nhưng không bảo đảm phát hiện lỗi chỉ xuất hiện khi ba hay nhiều điều kiện kết hợp.

## Ví dụ

Ứng dụng có ba lựa chọn nhị phân: chủ đề Tối/Sáng, ngôn ngữ Việt/Anh, mạng Online/Offline. Có 8 cấu hình đầy đủ. Bốn ca sau phủ đủ mọi cặp lựa chọn giữa từng cặp tham số:

| Ca | Chủ đề | Ngôn ngữ | Mạng |
|---:|---|---|---|
| 1 | Tối | Việt | Online |
| 2 | Tối | Anh | Offline |
| 3 | Sáng | Việt | Offline |
| 4 | Sáng | Anh | Online |

Ví dụ, Tối–Việt, Tối–Anh, Sáng–Việt và Sáng–Anh đều xuất hiện; các cặp chủ đề–mạng và ngôn ngữ–mạng cũng vậy. Bộ bốn ca ngắn hơn tám ca toàn bộ, nhưng vẫn có thể bỏ sót lỗi chỉ xảy ra với tổ hợp Tối–Việt–Offline.

## Luyện tập

1. Trong bảng, cặp Chủ đề=Tối và Mạng=Offline xuất hiện ở ca nào?
2. Một lỗi chỉ xảy ra khi Chủ đề=Tối, Ngôn ngữ=Việt và Mạng=Offline. Bộ bốn ca có chắc bắt được lỗi đó không?

### Đáp án gợi ý

1. Ca 2.
2. Không. Bộ ca phủ từng cặp, còn tổ hợp ba lựa chọn đó không xuất hiện.

Xem [cheatsheet của bài](/cheatsheet/kiem-thu-bao-phu-cap-tham-so/).

