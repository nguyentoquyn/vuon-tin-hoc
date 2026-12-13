---
title: "Tách dãy bit thành các mã lệnh cùng độ dài"
summary: "Dùng bảng mã và độ dài nhóm để đọc một dãy lệnh, phát hiện nhóm dư hoặc nhóm chưa được gán."
grades: [6]
topic: "Giải mã theo nhóm bit"
keywords: ["lớp 6","bảng mã","nhóm bit","giải mã"]
---

## Sau bài này

- Tách dãy bit thành nhóm theo độ dài và điểm bắt đầu đã cho.
- Chỉ ra nhóm thiếu bit hoặc nhóm đủ bit nhưng chưa được gán lệnh.

## Điểm bắt đầu và độ dài nhóm

Một bảng mã có thể quy định mọi kí hiệu chiếm đúng số bit như nhau. Khi nhận được dãy bit, người đọc cần biết vị trí bắt đầu và độ dài một nhóm. Từ đó, tách nhóm đều đặn rồi tra từng nhóm theo thứ tự. Cùng một dãy bit có thể cho kết quả khác nếu em nhóm từ giữa dòng.

Với mã dài 2 bit, có bốn nhóm `00`, `01`, `10`, `11`. Một bảng có thể gán ba nhóm đầu cho lệnh và để `11` chưa dùng. Nếu vừa đọc hết các nhóm mà còn một bit, đó là nhóm thiếu. Nếu đọc được nhóm `11`, nhóm đã đủ độ dài nhưng thiếu lệnh tương ứng trong bảng.

## Ví dụ

Trên bảng điều khiển sân chơi mô phỏng, `00` là tiến, `01` là rẽ trái, `10` là rẽ phải. Dãy `00011000` tách thành `00 | 01 | 10 | 00`. Vật thực hiện lần lượt tiến, rẽ trái, rẽ phải và tiến.

## Tự luyện

1. Giải mã `10010001` theo bảng trên.
2. Trong `00110`, vị trí nào có nhóm chưa gán và vị trí nào có nhóm thiếu?

### Đáp án gợi ý

1. `10 | 01 | 00 | 01` cho rẽ phải, rẽ trái, tiến và rẽ trái.
2. `00 | 11 | 0`. Nhóm thứ hai là mã chưa được gán, nhóm thứ ba còn thiếu một bit.
