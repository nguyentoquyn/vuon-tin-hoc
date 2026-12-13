---
title: "Ước lượng xác suất bằng mô phỏng"
summary: "Lặp thí nghiệm ngẫu nhiên bằng Python, tính tỉ lệ kết quả quan tâm và so với xác suất lý thuyết."
grades: [12]
topic: "Chuyên đề lựa chọn Khoa học máy tính: mô phỏng"
keywords: ["lớp 12", "mô phỏng", "xác suất", "Python", "ngẫu nhiên", "thí nghiệm"]
---

## Sau bài này

- Nêu được giả định của một mô hình tung xúc xắc.
- Viết chương trình mô phỏng nhiều lần và tính tỉ lệ sự kiện.
- Giải thích vì sao kết quả mô phỏng thay đổi và không luôn bằng xác suất chính xác.

## Mô hình hóa thí nghiệm

Ta ước lượng xác suất tổng của hai xúc xắc sáu mặt đạt ít nhất 10. Mô hình giả định mỗi mặt có khả năng xuất hiện như nhau, hai lần tung độc lập. Trong 36 cặp kết quả đồng khả năng, có 6 cặp cho tổng ít nhất 10; xác suất lý thuyết là `6/36 = 1/6`.

## Mô phỏng bằng nhiều lần thử

```python
import random

rng = random.Random(2026)
so_lan = 50_000
thanh_cong = 0

for _ in range(so_lan):
    xuc_xac_1 = rng.randint(1, 6)
    xuc_xac_2 = rng.randint(1, 6)
    if xuc_xac_1 + xuc_xac_2 >= 10:
        thanh_cong += 1

uoc_luong = thanh_cong / so_lan
print("Tỉ lệ mô phỏng:", uoc_luong)
```

Chia số lần sự kiện xảy ra cho tổng số lần thử sẽ cho tỉ lệ mô phỏng. `random.Random(2026)` tạo bộ sinh ngẫu nhiên có hạt giống cố định để cùng chương trình có thể lặp lại dãy thử trên cùng phiên bản môi trường.

## Kết quả có dao động

Tỉ lệ từ 50 000 lần tung thường gần `1/6`, nhưng không nhất thiết đúng bằng. Mỗi lần chạy khác hạt giống có thể cho con số khác. Khi tăng số lần thử, ước lượng thường ổn định hơn, nhưng không có nghĩa mọi lần tăng mẫu đều làm kết quả gần hơn ngay lập tức.

Mô phỏng phản ánh giả định trong mã. Nếu xúc xắc lệch hoặc hai lần tung phụ thuộc nhau, kết quả mô phỏng cũng dựa trên mô hình sai. Hãy ghi rõ giả định trước khi diễn giải kết quả.

## Thực hành và tự kiểm tra

Thay điều kiện thành “tổng bằng 7”. Hãy tính xác suất lý thuyết bằng cách đếm các cặp trước, rồi chạy mô phỏng với 1 000 và 50 000 lượt. So sánh độ dao động.

1. Vì sao tỉ lệ mô phỏng không nhất thiết bằng `1/6`?
2. Hạt giống `2026` có làm xúc xắc thật công bằng hơn không?
3. Mô hình đang giả định điều gì về hai lần tung?

### Đáp án gợi ý

1. Vì số lượt hữu hạn và kết quả ngẫu nhiên có dao động.
2. Không; hạt giống chỉ giúp chuỗi giả ngẫu nhiên có thể lặp lại.
3. Mỗi mặt đồng khả năng và hai lần tung độc lập.
