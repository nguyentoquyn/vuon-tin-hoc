---
title: "Kiểm thử các nhánh của hai điều kiện"
summary: "Liệt kê đủ tổ hợp đúng sai của hai điều kiện để xem chương trình xử lý từng trường hợp."
grades: [8]
topic: "Lập trình trực quan và sửa lỗi"
keywords: ["lớp 8", "kiểm thử", "điều kiện", "nhánh", "bảng chân trị"]
---

## Sau bài này

- Liệt kê bốn tổ hợp đúng sai của hai điều kiện.
- Đối chiếu mỗi tổ hợp với kết quả chương trình dự kiến.
- Nhận ra nhánh chưa được kiểm tra.

## Hai câu hỏi, bốn trường hợp

Khi một quyết định dùng hai điều kiện `A` và `B`, mỗi điều kiện có thể đúng hoặc sai. Vì vậy có bốn tổ hợp cần xem xét:

| A | B | `A and B` | `A or B` |
| --- | --- | --- | --- |
| Sai | Sai | Sai | Sai |
| Sai | Đúng | Sai | Đúng |
| Đúng | Sai | Sai | Đúng |
| Đúng | Đúng | Đúng | Đúng |

Ví dụ trò chơi cho qua cửa nếu nhân vật **có chìa khóa và cửa đã mở**. Gọi `A` là “có chìa khóa”, `B` là “cửa đã mở”. Chỉ hàng cuối thỏa `A and B`; thử mỗi điều kiện riêng giúp phát hiện nếu chương trình vô tình dùng `or`.

## Lập bảng ca thử trước khi chạy

Ta có thể ghi đầu vào hoặc cách tạo trạng thái cho từng tổ hợp rồi dự đoán thông báo:

| Có chìa khóa? | Cửa mở? | Kết quả mong đợi |
| --- | --- | --- |
| Không | Không | Chưa qua được |
| Không | Có | Chưa qua được |
| Có | Không | Chưa qua được |
| Có | Có | Qua cửa |

Trong môi trường kéo thả, tạo lần lượt bốn trạng thái hoặc gán giá trị cho hai biến. Sau mỗi lần chạy, so kết quả thật với cột mong đợi. Đây là kiểm tra các nhánh logic, không phải chỉ thử một tình huống thuận lợi.

## Thực hành và tự kiểm tra

Một huy hiệu được trao khi người chơi đạt ít nhất 10 điểm **hoặc** tìm được kho báu. Hãy lập đủ bốn tổ hợp của `đủ điểm` và `có kho báu`.

1. Có bao nhiêu trường hợp mà huy hiệu không được trao?
2. Tổ hợp nào làm `A and B` đúng?
3. Vì sao cần thử cả trường hợp chỉ A đúng và chỉ B đúng?

### Đáp án gợi ý

1. Một trường hợp: cả hai điều kiện sai.
2. Chỉ khi A và B cùng đúng.
3. Chúng phân biệt rõ phép kết hợp đang là “và” hay “hoặc”, đồng thời phát hiện nhánh bị bỏ sót.
