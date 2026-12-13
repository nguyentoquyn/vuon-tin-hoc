---
title: "Đặt giới hạn thời gian trong trò chơi Scratch"
summary: "Dùng đồng hồ tích hợp để kết thúc một lượt chơi sau một khoảng thời gian."
grades: [5]
topic: "Lập trình trực quan: đo thời gian"
keywords: ["lớp 5", "Scratch", "đồng hồ", "timer", "thời gian", "trò chơi"]
---

## Sau bài này

- Dùng khối đặt lại đồng hồ trước khi bắt đầu lượt mới.
- Kiểm tra thời gian trong một script đang chờ.
- Gửi thông điệp để các nhân vật cùng phản hồi khi hết giờ.

## Mỗi lượt một chiếc đồng hồ mới

Scratch có khối cảm biến **đồng hồ**, cho biết số giây kể từ lần đặt lại gần nhất. Nếu không đặt lại, thời gian có thể tiếp tục từ lượt trước.

```text
Sân khấu:
    khi bấm cờ xanh
        đặt lại đồng hồ
        phát tin [bat_dau]
        đợi đến khi <(đồng hồ) > 10>
        phát tin [het_gio]

Nhân vật người chơi:
    khi nhận tin [het_gio]
        nói [Hết giờ!] trong 2 giây
```

Sau khi đặt lại, đồng hồ đếm từ gần 0. Khi vượt 10 giây, sân khấu phát tin `het_gio`; các script nhận tin có thể dừng nhân vật, hiện lời nhắn hoặc ghi kết quả. Nếu muốn lượt dài hơn, đổi số 10 thành thời lượng khác.

## Làm lượt chơi công bằng

- Đặt lại đồng hồ đúng lúc bắt đầu một lượt.
- Dùng cùng giới hạn thời gian cho mọi người chơi.
- Kiểm tra hành vi khi bắt đầu lại và khi thời gian vừa vượt ngưỡng.
- Không dùng đồng hồ cho việc cần đo chính xác như thời gian thi đấu chính thức.

## Tự kiểm tra

1. Vì sao phải đặt lại đồng hồ ở đầu lượt?
2. Điều kiện nào làm script phát tin `het_gio`?
3. Muốn lượt chơi kéo dài 20 giây thì sửa giá trị nào?

### Đáp án gợi ý

1. Để thời gian của lượt mới không nối tiếp lượt trước.
2. Khi giá trị đồng hồ lớn hơn 10.
3. Thay 10 bằng 20.
