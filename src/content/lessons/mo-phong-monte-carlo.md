---
title: "Ước lượng số pi bằng mô phỏng Monte Carlo"
summary: "Dùng điểm ngẫu nhiên trong hình vuông để ước lượng tỉ số diện tích của hình tròn."
grades: [12]
topic: "Chuyên đề lựa chọn Khoa học máy tính: mô phỏng"
keywords: ["lớp 12", "mô phỏng", "Monte Carlo", "số pi", "ngẫu nhiên"]
---

## Sau bài này

- Nêu vùng lấy mẫu và sự kiện được đếm trong mô phỏng Monte Carlo.
- Giải thích tỉ lệ diện tích liên quan tới công thức ước lượng pi.
- Mô tả vì sao kết quả dao động và cần kiểm tra giả định.

## Ý tưởng từ diện tích

Chọn đều điểm (x, y) trong hình vuông [0, 1] × [0, 1]. Một phần tư hình tròn bán kính 1 nằm trong hình vuông khi x² + y² <= 1. Tỉ số diện tích phần tư hình tròn với hình vuông là pi/4. Vì vậy, tỉ lệ điểm rơi trong phần tư hình tròn có thể ước lượng pi/4.

    import random

    rng = random.Random(2026)
    so_diem = 100_000
    trong_quy_tron = 0

    for _ in range(so_diem):
        x = rng.random()
        y = rng.random()
        if x * x + y * y <= 1:
            trong_quy_tron += 1

    pi_uoc_luong = 4 * trong_quy_tron / so_diem
    print(pi_uoc_luong)

Phải nhân tỉ lệ với 4 để ước lượng pi. Mỗi điểm được sinh độc lập, phân bố đều trong hình vuông; nếu lấy mẫu lệch thì lập luận theo diện tích không còn đúng.

## Đọc kết quả thận trọng

Kết quả có thể lớn hơn hoặc nhỏ hơn giá trị quen thuộc của pi. Tăng số điểm thường làm ước lượng ổn định hơn, nhưng không bảo đảm từng lần tăng mẫu đều gần hơn. Hạt giống cố định giúp tái lập cùng chuỗi giả ngẫu nhiên, không biến mô phỏng thành phép đo chính xác.

1. Vì sao số điểm trong phần tư hình tròn được chia cho tổng điểm rồi nhân 4?
2. Điều kiện kiểm tra một điểm có thuộc phần tư hình tròn là gì?
3. Hạt giống cố định có làm ước lượng chính xác tuyệt đối không?

### Đáp án gợi ý

1. Tỉ lệ ước lượng diện tích phần tư hình tròn là pi/4; nhân 4 để lấy pi.
2. x*x + y*y <= 1.
3. Không; nó chỉ giúp lặp lại chuỗi giả ngẫu nhiên.
