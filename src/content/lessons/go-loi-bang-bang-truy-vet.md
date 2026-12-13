---
title: "Gỡ lỗi bằng bảng truy vết"
summary: "So sánh kết quả mong đợi với giá trị biến sau từng lệnh để tìm đúng bước làm chương trình sai."
grades: [8]
topic: "Lập trình trực quan và sửa lỗi"
keywords: ["lớp 8", "gỡ lỗi", "bảng truy vết", "biến", "điều kiện", "kiểm thử"]
---

## Sau bài này

- Mô phỏng được giá trị biến theo thứ tự lệnh chạy.
- Nhận ra lỗi do khối lệnh đặt sai vị trí.
- Sửa một lỗi mỗi lần rồi thử lại bằng cùng dữ liệu.

## Theo dõi điều gì thực sự chạy

Trong một chương trình trực quan, màu khối hoặc cách xếp khối cho biết các lệnh nào nằm bên trong điều kiện. Khi kết quả sai, hãy dùng một đầu vào nhỏ, dự đoán kết quả đúng, rồi ghi trạng thái sau mỗi bước. Cách ghi này gọi là **bảng truy vết**.

Trò chơi có ba câu trả lời `đúng, sai, đúng`. Luật là chỉ cộng điểm khi trả lời đúng. Phiên bản sau có lỗi vì lệnh tăng điểm nằm ngoài điều kiện:

```text
đặt điểm thành 0
lặp với từng câu trả lời:
    nếu câu trả lời = "đúng" thì
        nói "Chính xác!"
    tăng điểm thêm 1       ← lỗi: lệnh này chạy cả khi trả lời sai
```

Bảng truy vết cho thấy điểm tăng cả ở lượt sai:

| Lượt | Trả lời | Điểm sau lượt trong bản lỗi |
| ---: | --- | ---: |
| Bắt đầu | — | 0 |
| 1 | đúng | 1 |
| 2 | sai | 2 |
| 3 | đúng | 3 |

Kết quả mong đợi là `2`. Đưa lệnh tăng điểm vào trong nhánh đúng:

```text
lặp với từng câu trả lời:
    nếu câu trả lời = "đúng" thì
        nói "Chính xác!"
        tăng điểm thêm 1
```

## Sửa từng giả thuyết

Hãy xác nhận chương trình bắt đầu với `điểm = 0`; thử một câu đúng và một câu sai; theo dõi khối điều kiện được thực hiện. Sửa đúng vị trí khối, rồi chạy lại cùng dãy câu trả lời. Nếu sửa nhiều phần cùng lúc, khó biết thay đổi nào đã xử lý lỗi.

Sau khi qua ví dụ đúng–sai–đúng, thử cả ba câu đúng và cả ba câu sai. Hai phép thử này giúp kiểm tra thêm các nhánh.

## Tự kiểm tra

1. Bản lỗi cho điểm cuối là bao nhiêu?
2. Lệnh tăng điểm cần nằm trong hay ngoài nhánh đúng?
3. Vì sao nên chạy lại cùng dữ liệu sau khi sửa?

### Đáp án gợi ý

1. `3`, vì điểm tăng ở cả ba lượt.
2. Bên trong nhánh đúng.
3. Để so sánh trực tiếp kết quả mới với lỗi ban đầu và xác nhận sửa đổi có tác dụng.
