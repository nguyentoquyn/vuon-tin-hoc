---
title: "Tái kiểm thử bản sửa trên hai môi trường"
summary: "Ghi kết quả từng môi trường và chạy thêm ca đối chứng để biết lỗi còn ở đâu sau bản sửa."
grades: [9]
topic: "Xác nhận bản sửa phần mềm"
keywords: ["lớp 9", "tái kiểm thử", "môi trường", "ma trận ca kiểm thử", "hồi quy"]
---

## Mục tiêu

- Chọn hai môi trường để xác nhận cùng một bản sửa.
- Lập bảng kết quả cho ca từng lỗi và một ca từng hoạt động.
- Kết luận theo từng ô đạt, lỗi hoặc chưa kiểm tra.

## Giải thích

Sau khi nhận bản sửa, chạy lại đúng ca đã lỗi ở môi trường ghi trong báo cáo. Thử cùng dữ liệu và cùng phiên bản ứng dụng ở môi trường thứ hai để xem kết quả có phụ thuộc thiết bị hoặc hệ điều hành. Thêm một ca từng hoạt động để phát hiện nếu bản sửa làm lệch hành vi cũ.

Đặt môi trường trên từng hàng, ca trên từng cột. Điền kết quả quan sát ở từng ô. Khi chưa thể chạy một ô, ghi “chưa kiểm tra” để nhóm phân biệt với ô đạt.

## Ví dụ

Ứng dụng xuất nhãn từng làm mất dấu trong tên `Gỗ mít` trên máy Windows. Bản sửa `1.3` được thử trên Windows và Ubuntu. Cả hai ca đều yêu cầu tên trong tệp xuất khớp đúng với tên đã nhập.

| Môi trường | `Gỗ mít`, ca từng lỗi trên Windows | `Go mit`, ca đối chứng |
| --- | --- | --- |
| Windows | Đạt, xuất `Gỗ mít` | Đạt, xuất `Go mit` |
| Ubuntu | Lỗi, xuất `G mit` | Đạt, xuất `Go mit` |

Bản sửa đã cho kết quả đúng ở nơi lỗi được báo đầu tiên. Ca có dấu trên Ubuntu vẫn cần xử lý.

## Luyện tập

1. Nếu ô Ubuntu với `Go mit` chưa chạy, nên ghi gì và có thể kết luận ca đối chứng đã đạt trên cả hai máy chưa?
2. Vì sao nên giữ cùng dữ liệu `Gỗ mít` và cùng bản `1.3` ở cả hai môi trường?

## Đáp án gợi ý

1. Ghi “chưa kiểm tra”. Chỉ có kết quả xác nhận trên môi trường đã chạy.
2. Khi dữ liệu và phiên bản giống nhau, kết quả khác hướng sự chú ý tới khác biệt môi trường, thay vì sự thay đổi của đầu vào hoặc bản sửa.

Xem [cheatsheet của bài](/cheatsheet/tai-kiem-thu-ban-sua-theo-ma-tran-moi-truong/).
