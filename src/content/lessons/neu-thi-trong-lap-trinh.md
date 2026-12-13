---
title: "Nếu… thì…: máy chọn theo điều kiện"
summary: "Diễn tả quyết định bằng điều kiện có thể trả lời có hoặc không, rồi kiểm tra chương trình bằng tình huống cụ thể."
grades: [3]
topic: "Điều kiện trong quyết định"
keywords: ["lớp 3", "nếu thì", "điều kiện", "quyết định", "thuật toán"]
---

## Sau bài này

- Nêu được một điều kiện có câu trả lời đúng hoặc sai.
- Mô tả được việc xảy ra khi điều kiện đúng và khi điều kiện sai.
- Tự thử một quy tắc với hai tình huống khác nhau.

## Một quyết định có thể phụ thuộc vào điều kiện

Trong trò chơi, nhân vật có thể chọn hành động tùy tình huống. Câu lệnh **nếu… thì…** diễn tả một quyết định: kiểm tra điều kiện trước, rồi mới chọn việc cần làm.

Ví dụ: “Nếu trời mưa thì mang áo mưa.” Điều kiện là “trời mưa”. Khi điều kiện đúng, ta mang áo mưa. Khi điều kiện sai, quy tắc này không yêu cầu mang áo mưa. Một chương trình có thể mô tả cả hai nhánh:

```text
nếu trời mưa thì
    mang áo mưa
ngược lại
    đội mũ khi ra nắng
```

Máy không tự đoán trời đang mưa. Chương trình phải nhận thông tin đó, chẳng hạn bằng câu trả lời do người dùng chọn hoặc giá trị từ cảm biến.

## Điều kiện cần rõ ràng

“Nếu ngoài trời khó chịu thì…” khó dùng vì mỗi người hiểu “khó chịu” một cách khác. “Nếu trời mưa thì…” dễ kiểm tra hơn: tại thời điểm này, câu trả lời là có hoặc không.

Khi thiết kế quy tắc, hãy tự hỏi:

1. Điều kiện được viết có thể kiểm tra được không?
2. Khi điều kiện đúng thì chương trình làm gì?
3. Khi điều kiện sai thì chương trình làm gì, nếu cần?

## Thực hành: chọn đường cho nhân vật

Nhân vật đang ở một ngã rẽ. Có một biển báo cho biết “đường bên trái đang mở”. Hãy mô tả quy tắc:

```text
nếu đường bên trái đang mở thì
    đi sang trái
ngược lại
    đi sang phải
```

Thử hai tình huống: biển báo có ghi đường mở và biển báo không ghi đường mở. Ghi lại điều kiện, câu trả lời có/không và hướng nhân vật đi.

## Tự kiểm tra

1. Trong quy tắc “Nếu đèn đỏ thì dừng lại”, điều kiện là gì?
2. Nếu điều kiện sai, nhánh “thì” có được thực hiện không?
3. Vì sao “nếu thấy không ổn” là điều kiện chưa rõ?

### Đáp án gợi ý

1. “Đèn đỏ” (hoặc “đèn đang đỏ”).
2. Không; chương trình chỉ làm nhánh đó khi điều kiện đúng.
3. Vì chưa nói cách nào để xác định “không ổn”; người viết cần mô tả dấu hiệu có thể kiểm tra.
