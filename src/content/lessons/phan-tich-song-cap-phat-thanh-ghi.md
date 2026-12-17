---
title: "Liveness Analysis – Xác định biến còn được dùng để cấp phát thanh ghi"
summary: "Dùng khoảng từ lần gán tới lần dùng cuối để biết hai giá trị có thể dùng chung thanh ghi."
grades: [12]
topic: "Phân tích luồng dữ liệu trong trình biên dịch"
keywords: ["lớp 12", "liveness", "register allocation", "thanh ghi", "compiler"]
---

## Mục tiêu

- Xác định lần dùng cuối của một giá trị trong một luồng lệnh.
- Mô tả khi nào hai giá trị có thể dùng chung một thanh ghi.
- Đọc một cách phân bổ thanh ghi giả lập theo khoảng sống của giá trị.

## Giữ giá trị tới lần dùng cuối

Một giá trị còn sống tại một điểm nếu chương trình có thể dùng nó về sau trước khi gán lại. Trình biên dịch phân tích các lần đọc và ghi để ước lượng khoảng sống. Nếu hai giá trị có khoảng sống không giao nhau, chúng có thể dùng chung thanh ghi. Nếu chúng cùng cần tồn tại, dùng chung sẽ ghi đè một giá trị còn cần.

Thanh ghi vật lý có hạn. Khi số giá trị sống vượt số thanh ghi, trình biên dịch có thể ghi một số giá trị tạm ra bộ nhớ (spill), rồi nạp lại khi cần. Đây là mô hình đơn giản; nhánh và vòng lặp khiến phân tích thực tế phức tạp hơn.

## Ví dụ

| Lệnh | Tác vụ |
| --- | --- |
| 1 | a = 5 |
| 2 | b = a + 2 |
| 3 | c = b * 3 |
| 4 | in c |

Sau lệnh 2, a không được dùng lại; sau lệnh 3, b không được dùng lại. Với hai thanh ghi, có thể đặt a rồi b lên R1 theo các thời điểm khác nhau; c có thể dùng R1 sau khi b đã qua lần dùng cuối. Không được ghi đè b trước lệnh 3.

## Luyện tập

1. Lệnh 1 gán x=4; lệnh 2 gán y=x+1; lệnh 3 in x; lệnh 4 in y. x còn sống tới lệnh nào?
2. Trong ví dụ chính, vì sao không thể tái dùng thanh ghi của b trước khi tính c?

## Đáp án gợi ý

1. x còn sống tới lệnh 3 vì còn được in ở đó.
2. Lệnh 3 cần giá trị b để tính c; ghi đè trước đó làm mất đầu vào.

Xem [cheatsheet của bài](/cheatsheet/phan-tich-song-cap-phat-thanh-ghi/).
