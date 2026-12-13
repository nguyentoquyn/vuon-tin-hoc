---
title: "Gói tin đi qua mạng như thế nào?"
summary: "Theo dõi cách bộ định tuyến chuyển tiếp gói tin dựa trên địa chỉ đích và bảng định tuyến."
grades: [9]
topic: "Mạng máy tính"
keywords: ["lớp 9", "mạng máy tính", "gói tin", "bộ định tuyến", "router", "bảng định tuyến"]
---

## Sau bài này

- Giải thích vì sao dữ liệu lớn thường được chia thành các gói tin.
- Đọc bảng định tuyến để tìm chặng kế tiếp của một gói.
- Phân biệt chuyển tiếp gói tin với việc ghép lại thông điệp ở thiết bị nhận.

## Chia thông điệp thành các gói

Khi gửi một bức ảnh, thiết bị không nhất thiết đẩy cả ảnh qua mạng như một khối duy nhất. Dữ liệu được chia thành các **gói tin** nhỏ. Mỗi gói mang dữ liệu cùng thông tin điều khiển cần thiết, chẳng hạn địa chỉ đích; một số giao thức còn đánh số thứ tự để thiết bị nhận sắp xếp lại.

**Bộ định tuyến** (router) nhận gói, xem địa chỉ đích rồi tra bảng định tuyến cục bộ để chọn **chặng kế tiếp**. Router không cần biết toàn bộ cuộc trò chuyện; nó chuyển gói sang một hướng phù hợp. Các gói của cùng thông điệp có thể đi qua những tuyến khác nhau.

| Đích mạng | Chặng kế tiếp |
| --- | --- |
| Mạng phòng học | giao trực tiếp |
| Mạng thư viện | Router B |
| Mạng Internet khác | Router C |

Nếu máy tính gửi tới mạng thư viện, router đang tra bảng trên sẽ chuyển gói tới Router B. Khi đến đích, thiết bị nhận dùng thông tin của giao thức để ghép dữ liệu theo đúng thứ tự. Việc kiểm tra mất gói hoặc gửi lại thường do giao thức ở các đầu cuối phối hợp; không nên cho rằng mọi router tự sửa mọi lỗi.

## Một hành trình có thể thay đổi

Giả sử các gói `P1`, `P2`, `P3` được gửi đi. Do mạng bận, chúng có thể tới theo thứ tự `P2`, `P1`, `P3`. Thông tin thứ tự giúp thiết bị nhận sắp xếp lại trước khi ứng dụng dùng thông điệp. Nếu tuyến Router B tạm thời không sẵn sàng, bảng định tuyến có thể dẫn các gói mới qua chặng khác.

Địa chỉ đích giúp mạng đưa dữ liệu đến đúng thiết bị hoặc mạng; số cổng ở tầng khác có thể giúp chuyển dữ liệu tới đúng ứng dụng. Không cần ghi nhớ toàn bộ tầng mạng ở đây: hãy tập trung vào vai trò “nhận gói, xem đích, chọn chặng kế”.

## Luyện tập

Router R có bảng:

| Mạng đích | Chặng kế tiếp |
| --- | --- |
| Mạng A | trực tiếp |
| Mạng B | R2 |
| Mạng C | R3 |

1. Gói có đích ở mạng B được chuyển đến đâu?
2. Ba gói của một thông điệp đến theo thứ tự 3, 1, 2; thiết bị nhận cần làm gì trước khi đưa thông điệp cho ứng dụng?
3. Router có nhất thiết phải gửi mọi gói qua cùng một tuyến không?

### Đáp án gợi ý

1. Chuyển tới chặng kế tiếp R2.
2. Dựa vào thông tin thứ tự để ghép lại thành 1, 2, 3.
3. Không. Tuyến có thể khác theo quyết định chuyển tiếp và tình trạng mạng.
