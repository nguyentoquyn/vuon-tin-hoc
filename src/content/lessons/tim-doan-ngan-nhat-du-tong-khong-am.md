---
title: "Tìm đoạn liên tiếp ngắn nhất có tổng đạt ngưỡng"
summary: "Mở rộng và thu hẹp cửa sổ trên dãy không âm để lấy độ dài nhỏ nhất."
grades: [10]
topic: "Cửa sổ trượt có độ dài thay đổi"
keywords: ["lớp 10", "hai con trỏ", "cửa sổ trượt", "tổng đoạn", "Python"]
---

## Mục tiêu

- Giữ tổng hiện tại khi đưa phần tử qua hai đầu cửa sổ.
- Thu hẹp cửa sổ sau khi tổng đạt một ngưỡng dương.
- Giải thích vì sao điều kiện phần tử không âm làm cách thu hẹp an toàn.

## Giải thích

Giả sử các phần tử không âm và ngưỡng lớn hơn 0. Mở rộng đầu phải làm tổng không giảm. Khi tổng đạt ngưỡng, ghi nhận độ dài rồi lần lượt bỏ phần tử đầu trái chừng nào cửa sổ vẫn còn đạt. Các điểm bắt đầu đã bỏ từng tạo được một đoạn hợp lệ. Đợi tới một điểm kết thúc xa hơn với cùng điểm bắt đầu chỉ cho đoạn dài hơn.

Hai đầu đều dịch về phía trước, nên thuật toán dùng `O(n)` thời gian. Nếu có số âm, bỏ một phần tử có thể làm tổng tăng và việc dừng thu hẹp khi tổng thấp có thể bỏ lỡ đáp án.

## Ví dụ

Dãy `[2, 1, 4, 3]` có ngưỡng 6. Khi thêm 4, cửa sổ `[2, 1, 4]` có tổng 7. Bỏ 2 thì tổng còn 5. Khi thêm 3, cửa sổ `[1, 4, 3]` có tổng 8 và có thể thu thành `[4, 3]` với tổng 7. Độ dài nhỏ nhất là 2.

```python
def do_dai_nho_nhat(day, nguong):
    trai = 0
    tong = 0
    tot_nhat = None
    for phai, x in enumerate(day):
        tong += x
        while tong >= nguong:
            dai = phai - trai + 1
            if tot_nhat is None or dai < tot_nhat:
                tot_nhat = dai
            tong -= day[trai]
            trai += 1
    return tot_nhat
```

## Luyện tập

1. Tìm độ dài nhỏ nhất với dãy `[1, 0, 5, 2]` và ngưỡng 6.
2. Giải thích đoạn hợp lệ bị bỏ lỡ trên dãy `[1, -1, 5]`, ngưỡng 5, khi dùng nguyên cách thu hẹp của bài.

## Đáp án gợi ý

1. Độ dài 2, với đoạn `[5, 2]` có tổng 7. Phần tử lớn nhất chỉ bằng 5 nên đoạn dài 1 không đạt.
2. Cửa sổ cả ba phần tử có tổng 5. Bỏ 1 làm tổng còn 4 và vòng thu hẹp dừng, dù bỏ tiếp `-1` sẽ thấy đoạn `[5]` hợp lệ.

Xem [cheatsheet của bài](/cheatsheet/tim-doan-ngan-nhat-du-tong-khong-am/).
