---
title: "Kiểm thử chuỗi tương tác của trò chơi"
summary: "Thử các bước liên tiếp để tìm lỗi chỉ xuất hiện sau nhiều hành động."
grades: [8]
topic: "Kiểm thử trạng thái và chuỗi sự kiện"
keywords: ["lớp 8", "kiểm thử", "sự kiện", "trạng thái", "trò chơi"]
---

## Sau bài này

- Phân biệt kiểm thử một hành động với kiểm thử chuỗi hành động.
- Viết ca kiểm thử gồm trạng thái đầu, bước thao tác và kết quả mong đợi.
- Lặp lại đúng các bước để người khác xác minh lỗi.

## Một lỗi có thể cần nhiều bước mới xuất hiện

Trò chơi tương tác thường thay đổi trạng thái sau từng hành động. Ví dụ, khi nhân vật nhặt vật phẩm, số lượng tăng; khi mở cửa, cửa chuyển từ “đóng” sang “mở”. Kiểm thử chỉ một nút có thể không phát hiện lỗi xảy ra khi người chơi nhặt vật phẩm hai lần rồi chuyển màn.

Một ca kiểm thử nên ghi trạng thái ban đầu, thao tác theo thứ tự và kết quả mong đợi. Sau khi sửa lỗi, chạy lại đúng chuỗi đó (kiểm thử hồi quy), rồi thử thêm một trường hợp gần giống để xem sửa đổi có làm hỏng chức năng khác không. Ghi kết quả quan sát thay vì chỉ viết “đã thử”.

## Ví dụ

Trò chơi có một chìa khóa. Ca kiểm thử: bắt đầu ở phòng A → nhặt chìa → đi tới cửa → mở cửa. Kết quả mong đợi: chìa chuyển sang trạng thái đã lấy một lần và cửa mở. Nếu quay lại vật phẩm rồi nhặt lần nữa, số chìa không nên tăng thành hai.

## Thực hành: thử chuỗi sự kiện

Một trò chơi cộng đúng 1 điểm mỗi lần chạm mục tiêu và trừ 1 mạng mỗi lần va vào chướng ngại. Hãy viết ca kiểm thử để kiểm tra chuỗi: chạm mục tiêu, va vào chướng ngại, rồi chạm mục tiêu lần nữa.

### Đáp án gợi ý

- Trạng thái đầu: điểm 0, mạng 3.
- Sau lần chạm mục tiêu thứ nhất: điểm 1, mạng 3.
- Sau chướng ngại: điểm 1, mạng 2.
- Sau lần chạm mục tiêu thứ hai: điểm 2, mạng 2.
- Mỗi va chạm chỉ được xử lý một lần; chạy lại đúng chuỗi sau khi sửa lỗi.
