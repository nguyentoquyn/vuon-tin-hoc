---
title: "Đổi ảnh xám sang ảnh hai mức bằng ngưỡng"
summary: "Biến dãy độ sáng thành màu đen trắng rồi so kết quả ở hai ngưỡng."
grades: [8]
topic: "Phân ngưỡng độ sáng của ảnh"
keywords: ["lớp 8","ảnh xám","độ sáng","ngưỡng"]
---

## Sau bài này

- Phân loại điểm ảnh theo quan hệ với ngưỡng độ sáng.
- Dự đoán tác động khi tăng ngưỡng trên cùng ảnh.

## Mỗi điểm ảnh đi vào một trong hai mức

Trong ảnh xám đơn giản, dùng giá trị từ 0 là đen đến 255 là trắng. Chọn ngưỡng `T`. Quy ước điểm có giá trị nhỏ hơn `T` sẽ thành đen, các điểm còn lại thành trắng. Khi tăng ngưỡng, nhiều điểm có thể chuyển sang đen hoặc giữ đen nếu trước đó đã ở mức đen.

Một ảnh chụp có bóng có thể làm vùng nền tối đi, khiến một ngưỡng chung nhuộm đen cả một phần nền. Xem lại ảnh gốc để chọn ngưỡng và kiểm các chi tiết cần giữ.

## Ví dụ

Với dãy `60, 125, 128, 210` và `T = 128`, kết quả là đen, đen, trắng, trắng. Điểm đúng 128 thuộc nhóm trắng theo quy ước đã chọn.

## Luyện tập

1. Dùng dãy trên với `T = 130`. Điểm nào đổi so với ví dụ?
2. Dùng `T = 100` cho dãy `40, 100, 120`. Kết quả thế nào?

### Đáp án gợi ý

1. Chỉ điểm 128 đổi từ trắng sang đen. Ba điểm còn lại giữ màu.
2. Kết quả là đen, trắng, trắng.

Xem [cheatsheet Phân ngưỡng độ sáng của ảnh](/cheatsheet/chuyen-anh-xam-thanh-hai-muc-bang-nguong/).
