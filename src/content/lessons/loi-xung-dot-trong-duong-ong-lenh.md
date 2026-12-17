---
title: "Vì sao CPU phải chờ khi xử lý lệnh theo pipeline?"
summary: "Theo dõi phụ thuộc dữ liệu và rẽ nhánh có thể làm các giai đoạn CPU phải chờ."
grades: [11]
topic: "Kiến trúc máy tính: đường ống lệnh"
keywords: ["lớp 11", "CPU", "pipeline", "data hazard", "control hazard"]
---

## Mục tiêu

1. Mô tả ý tưởng chia lệnh thành các giai đoạn chồng lấp.
2. Nhận ra lệnh sau cần kết quả của lệnh trước có thể tạo xung đột dữ liệu.
3. Giải thích vì sao rẽ nhánh chưa biết hướng có thể làm đường ống chờ.

## Kiến thức

Đường ống lệnh chia việc lấy lệnh, giải mã và thực thi thành các giai đoạn để nhiều lệnh cùng tiến triển ở các giai đoạn khác nhau. Nếu lệnh B cần giá trị mà lệnh A chưa ghi xong, đó là xung đột dữ liệu. CPU có thể chuyển tiếp kết quả, chèn chu kỳ chờ hoặc sắp lịch lệnh khác. Rẽ nhánh tạo xung đột điều khiển vì CPU chưa biết lệnh nào sẽ đến tiếp theo. Chi tiết thực tế phụ thuộc kiến trúc; mô hình năm giai đoạn chỉ giúp minh họa.

## Ví dụ

Lệnh A tính R1 = R2 + R3; ngay sau đó lệnh B tính R4 = R1 + 1. Nếu B đọc R1 trước khi A tạo kết quả, B phải chờ hoặc nhận kết quả qua đường chuyển tiếp.

## Luyện tập

1. Trong ví dụ, lệnh nào phụ thuộc vào kết quả của lệnh nào?
2. Nêu một cách CPU có thể xử lý xung đột dữ liệu.

### Đáp án gợi ý

1. B phụ thuộc vào A vì cần giá trị R1 mà A tạo ra.
2. Chuyển tiếp giá trị, chèn chu kỳ chờ hoặc đổi lịch thực thi khi an toàn.

Xem [cheatsheet của bài](/cheatsheet/loi-xung-dot-trong-duong-ong-lenh/).

