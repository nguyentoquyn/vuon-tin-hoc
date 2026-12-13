---
title: "Đặt hai khung hình khóa cho một chuyển động"
summary: "Đặt thuộc tính ở hai mốc và tính một vị trí trung gian theo nội suy tuyến tính."
grades: [9]
topic: "Nội suy chuyển động giữa các mốc khóa"
keywords: ["lớp 9","hoạt hình","khung hình khóa","nội suy","mốc thời gian"]
---

## Mục tiêu

- Đặt vị trí vật thể tại hai mốc khóa trên dòng thời gian.
- Dự đoán vị trí trung gian khi phần mềm dùng nội suy tuyến tính.

## Giải thích

Khung hình khóa lưu giá trị của một thuộc tính tại mốc chọn trước, ví dụ tọa độ ngang `x`. Phần mềm có thể sinh giá trị giữa hai mốc. Với nội suy tuyến tính, phần đường đã đi bằng phần thời gian đã trôi giữa hai mốc.

Nếu `x` đi từ 10 đến 90, độ thay đổi là 80. Ở vị trí 1/4 thời lượng, cộng 1/4 của 80 vào 10. Khi chọn kiểu tăng chậm lúc đầu hoặc cuối, cần đọc quy tắc khác.

## Ví dụ

Đặt `x = 10` ở giây 0 và `x = 90` ở giây 4. Sau 1 giây đã qua 1/4 thời lượng nên `x = 30`. Sau 2 giây đi được một nửa quãng đường nên `x = 50`.

## Luyện tập

1. Đặt `x = 0` ở giây 2 và `x = 60` ở giây 8. Tính `x` ở giây 5 với nội suy tuyến tính.
2. Để vật dừng ở `x = 90` từ giây 4 đến giây 6, đặt thêm mốc khóa nào cho tọa độ ngang?

### Đáp án gợi ý

1. Giây 5 là giữa hai mốc, nên `x = 30`.
2. Đặt mốc giây 6 cũng có `x = 90` và giữ kiểu nội suy tuyến tính trong khoảng ấy.

Xem [cheatsheet của bài](/cheatsheet/tao-chuyen-dong-bang-hai-khung-hinh-khoa/).
