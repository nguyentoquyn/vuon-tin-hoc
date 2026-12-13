---
title: "Tạo hoạt hình bằng các trang phục nhân vật"
summary: "Xếp các trang phục theo thứ tự và đổi chúng theo nhịp để tạo cảm giác chuyển động."
grades: [4]
topic: "Lập trình trực quan: hoạt hình nhân vật"
keywords: ["lớp 4", "Scratch", "trang phục", "hoạt hình", "vòng lặp"]
---

## Sau bài này

- Sắp thứ tự các hình của nhân vật để tạo hoạt hình đơn giản.
- Dùng lệnh chờ để điều chỉnh tốc độ đổi hình.
- Chạy lại từ trang phục đầu tiên để hoạt hình bắt đầu nhất quán.

## Một chuyển động gồm nhiều hình

Một nhân vật có thể có nhiều **trang phục** (costume). Khi các hình hơi khác nhau được đổi liên tiếp đủ nhanh, mắt ta thấy như nhân vật đang chuyển động. Hãy đặt tên trang phục theo thứ tự, chẳng hạn `buoc_1`, `buoc_2`, `buoc_3`, `buoc_4`.

Trong Scratch, kịch bản có thể làm như sau:

```text
khi bấm cờ xanh
chuyển trang phục thành buoc_1
lặp lại 8 lần
    trang phục kế tiếp
    đợi 0,15 giây
```

Nếu đổi hình quá chậm, hoạt hình giật từng khung. Nếu quá nhanh, khó nhìn thấy từng tư thế. Thử thay thời gian chờ để chọn nhịp phù hợp.

## Bắt đầu và kết thúc có chủ ý

Kịch bản cần chọn trang phục đầu tiên trước khi lặp. Nếu quên, lần chạy sau có thể bắt đầu ở hình cuối của lần trước. Với hoạt hình lặp mãi, dùng khối `liên tục`; để dừng đúng lúc, lặp số lần cần thiết hoặc chờ một sự kiện kết thúc.

## Luyện tập

Tạo hoạt hình ba hình cho một chú mèo đang vẫy tay. Chạy kịch bản hai lần và kiểm tra xem cả hai lần có bắt đầu bằng cùng một hình không.

1. Vì sao cần sắp hình theo thứ tự trước khi lập trình?
2. Chờ lâu hơn giữa các lần đổi trang phục làm chuyển động nhanh hay chậm?
3. Lệnh nào giúp hoạt hình luôn bắt đầu từ hình đầu tiên?

### Đáp án gợi ý

1. Để các tư thế chuyển tiếp theo đúng thứ tự.
2. Chậm hơn.
3. Chọn trang phục đầu tiên trước khi vào vòng lặp.
