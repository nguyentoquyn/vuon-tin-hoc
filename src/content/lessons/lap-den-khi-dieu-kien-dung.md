---
title: "Lặp đến khi đạt điều kiện trong Scratch"
summary: "Dùng vòng lặp có điều kiện dừng và cập nhật trạng thái để chương trình không lặp vô hạn."
grades: [5]
topic: "Cấu trúc lặp có điều kiện dừng"
keywords: ["lớp 5", "Scratch", "lặp đến khi", "điều kiện dừng", "vòng lặp"]
---

## Sau bài này

- Phân biệt lặp số lần xác định với lặp tới khi một điều kiện đúng.
- Chọn điều kiện kết thúc có thể đạt được.
- Cập nhật trạng thái bên trong vòng lặp để tiến gần đến điều kiện dừng.

## Lặp cho tới khi có chuyện xảy ra

Khi chưa biết cần đi bao nhiêu bước để chạm đích, có thể dùng khối `lặp lại cho đến khi <chạm đích>`. Mỗi lượt lặp thử di chuyển một quãng ngắn rồi kiểm tra lại.

```text
khi bấm cờ xanh
đặt vị trí xuất phát
lặp lại cho đến khi <đang chạm đích?>
    di chuyển 5 bước
```

Điều kiện được kiểm tra trước mỗi lượt. Nếu nhân vật bắt đầu đã chạm đích, thân vòng lặp không chạy lần nào. Nếu lệnh trong thân không thể làm nhân vật gần đích hơn, vòng lặp có thể kéo dài mãi.

## Kiểm tra để vòng dừng

Hãy tự hỏi: trạng thái nào thay đổi trong mỗi lượt, và thay đổi đó có thể khiến điều kiện dừng thành đúng không? Nếu đường đi có tường, thêm kiểm tra va chạm hoặc giới hạn số lượt để tránh nhân vật đi mãi.

## Luyện tập

Tạo nhân vật đi thẳng từng 5 bước tới đích. Đặt đích trên cùng đường đi, rồi thử thêm tường chắn.

1. Điều kiện vòng lặp cần trở thành đúng khi nào?
2. Nếu quên lệnh di chuyển trong thân, điều gì có thể xảy ra?
3. Vì sao nên kiểm tra va chạm hoặc giới hạn số lượt khi có tường?

### Đáp án gợi ý

1. Khi nhân vật chạm đích.
2. Nếu chưa ở đích, vòng lặp không thay đổi trạng thái và có thể không dừng.
3. Để phát hiện ngõ cụt hoặc tránh lặp vô hạn.
