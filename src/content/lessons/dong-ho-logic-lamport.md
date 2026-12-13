---
title: "Ghi thứ tự sự kiện bằng đồng hồ logic Lamport"
summary: "Đánh số sự kiện qua nhiều tiến trình để bảo toàn thứ tự ảnh hưởng của thông điệp."
grades: [11]
topic: "Hệ thống phân tán"
keywords: ["lớp 11","Lamport","đồng hồ logic","thứ tự sự kiện","thông điệp","quan hệ nhân quả"]
---

## Mục tiêu

- Tính số đồng hồ logic của sự kiện nội bộ, gửi và nhận.
- Giải thích vì sao lần nhận có số lớn hơn lần gửi tương ứng.
- Đọc giới hạn của việc so sánh hai số đồng hồ từ các tiến trình khác nhau.

## Một số tăng dần cho từng tiến trình

Mỗi tiến trình giữ bộ đếm `L` bắt đầu từ 0. Trước sự kiện nội bộ hoặc gửi, tăng `L` thêm 1. Thông điệp gửi mang giá trị `L` sau khi tăng. Khi nhận thông điệp mang số `m`, cập nhật `L = max(L, m) + 1`.

Nếu sự kiện A có thể ảnh hưởng đến B qua thứ tự trong một tiến trình hoặc qua thông điệp, số của A nhỏ hơn số của B. Chiều ngược lại cần kiểm tra đường ảnh hưởng trong hệ thống. Hai tiến trình có thể đặt số khác nhau cho những sự kiện độc lập. [Bài báo của Leslie Lamport](https://lamport.org/pubs/time-clocks.pdf)

## Ví dụ trao đổi giữa hai tiến trình

| Bước | Sự kiện | Số của sự kiện |
| ---: | --- | ---: |
| 1 | P xử lý nội bộ | 1 |
| 2 | P gửi yêu cầu sang Q | 2 |
| 3 | Q xử lý việc riêng trước khi nhận | 1 |
| 4 | Q nhận yêu cầu | 3 |
| 5 | Q gửi trả lời | 4 |
| 6 | P nhận trả lời | 5 |

Ở bước 4, Q lấy `max(1, 2) + 1 = 3`. Số 3 cao hơn lần gửi 2 và sự kiện nội bộ 1 của Q.

## Thực hành

1. Tiến trình A đang có `L = 8` và nhận thông điệp mang số 4. Sự kiện nhận có số nào?
2. Một lần gửi từ B mang số 12. A đang ở 9 khi nhận được. A cập nhật thế nào?
3. P có sự kiện với số 4 và Q có sự kiện với số 7. Chỉ từ hai số đó có đủ kết luận P đã ảnh hưởng Q không?

### Đáp án gợi ý

1. `max(8, 4) + 1 = 9`.
2. `max(9, 12) + 1 = 13`.
3. Cần thêm bằng chứng về thứ tự nội bộ và đường gửi nhận. Hai bộ đếm có thể đã tăng độc lập.

Xem [cheatsheet của bài](/cheatsheet/dong-ho-logic-lamport/).
