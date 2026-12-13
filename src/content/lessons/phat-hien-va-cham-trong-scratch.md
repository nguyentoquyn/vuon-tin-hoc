---
title: "Nhận biết va chạm trong trò chơi Scratch"
summary: "Dùng khối cảm biến chạm để làm nhân vật phản ứng khi gặp tường hoặc vật thể."
grades: [4]
topic: "Lập trình trực quan: phát hiện va chạm"
keywords: ["lớp 4", "Scratch", "va chạm", "cảm biến", "chạm màu"]
---

## Sau bài này

- Nhận ra khối cảm biến kiểm tra nhân vật có chạm vật thể hay màu sắc.
- Đặt kiểm tra va chạm bên trong vòng lặp để phản ứng liên tục.
- Thử nhiều vị trí để phát hiện lỗi do màu hoặc cách vẽ sân khấu.

## Kiểm tra trong khi di chuyển

Trò chơi mê cung có thể dùng khối **chạm màu [ ]?** để biết nhân vật có đụng tường đỏ không. Kiểm tra một lần ở đầu chương trình là chưa đủ; nhân vật có thể chạm tường ở bất kỳ lúc nào khi đang chơi.

```text
khi bấm cờ xanh
    đi tới điểm xuất phát
    liên tục
        nếu <chạm màu [đỏ]?> thì
            đi tới điểm xuất phát
```

Khối `liên tục` kiểm tra lại điều kiện trong lúc trò chơi chạy. Nếu chạm tường, nhân vật trở về điểm bắt đầu. Có thể thay bằng hiệu ứng như phát âm thanh hoặc nói “Thử lại”.

## Kiểm tra cảm biến

1. Chọn đúng màu tường bằng công cụ lấy màu nếu có.
2. Chạy thử ở nhiều đoạn mê cung, không chỉ ở điểm đầu.
3. Kiểm tra nhân vật có bị một màu nền khác trùng với màu tường không.
4. Nếu nhân vật rung ở cạnh tường, giảm bước di chuyển hoặc chỉ đưa về vị trí an toàn một lần.

Khối `chạm [nhân vật]?` kiểm tra vật thể khác, còn `chạm cạnh?` nhận biết rìa sân khấu.

## Tự kiểm tra

1. Vì sao cần đặt điều kiện chạm trong vòng lặp?
2. Nếu tường có hai màu, cần làm gì để phát hiện cả hai?
3. Nêu một phản hồi khác ngoài quay về điểm xuất phát.

### Đáp án gợi ý

1. Vì va chạm có thể xảy ra bất cứ lúc nào trong khi chương trình chạy.
2. Kiểm tra từng màu hoặc thiết kế sân khấu dùng một màu tường nhất quán.
3. Phát tiếng “bộp”, giảm một mạng hoặc hiện lời nhắc.
