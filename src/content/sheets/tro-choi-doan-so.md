---
title: "Tra nhanh – Trò chơi đoán màu ngẫu nhiên"
summary: "Khởi tạo đáp án bí mật, nhận dự đoán của người chơi và phản hồi theo kết quả."
grades: [5]
topic: "Tuần tự, lặp và rẽ nhánh"
keywords: ["lớp 5", "Scratch", "ngẫu nhiên", "biến", "trò chơi", "điều kiện"]
lesson: "tro-choi-doan-mau-ngau-nhien"
---

## Một lượt chơi

1. Chọn số ngẫu nhiên từ `1` đến `2`.
2. Đổi `1` thành **đỏ**, `2` thành **xanh** và lưu vào `đáp_án`.
3. Hỏi người chơi đoán màu nào.
4. So `trả lời` với `đáp_án`; báo đúng hoặc tiết lộ màu bí mật.

```text
đặt [bí_mật] thành số ngẫu nhiên từ 1 đến 2
nếu [bí_mật = 1] thì đặt [đáp_án] thành "đỏ"
ngược lại đặt [đáp_án] thành "xanh"
hỏi "Đỏ hay xanh?" và chờ
nếu [trả lời = đáp_án] thì nói "Đúng rồi!"
ngược lại nói (nối "Màu bí mật là " [đáp_án])
```

Chọn đáp án mới trước mỗi lượt. Một màu xuất hiện hai lần liên tiếp vẫn có thể là kết quả ngẫu nhiên bình thường.

Ôn tại [bài học Tạo trò chơi đoán màu ngẫu nhiên](/bai-hoc/tro-choi-doan-mau-ngau-nhien/).
