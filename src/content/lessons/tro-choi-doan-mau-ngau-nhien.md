---
title: "Tạo trò chơi đoán màu ngẫu nhiên"
summary: "Kết hợp biến, số ngẫu nhiên, câu trả lời và nhánh đúng/sai thành một lượt chơi ngắn."
grades: [5]
topic: "Tuần tự, lặp và rẽ nhánh"
keywords: ["lớp 5", "Scratch", "số ngẫu nhiên", "trò chơi", "biến", "điều kiện"]
---

## Sau bài này

- Mô tả được vai trò của số ngẫu nhiên trong trò chơi.
- Lưu kết quả bí mật vào biến trước khi hỏi người chơi.
- Dùng điều kiện để phản hồi theo câu trả lời.

## Chọn một màu bí mật

Trò chơi chọn ngẫu nhiên `1` hoặc `2`. Ta quy ước `1` là đỏ, `2` là xanh. Người chơi đoán một màu; nhân vật báo đúng hoặc cho biết màu bí mật.

```text
khi bấm cờ xanh
đặt [màu_bí_mật] thành số ngẫu nhiên từ 1 đến 2
nếu [màu_bí_mật = 1] thì
    đặt [đáp_án] thành "đỏ"
ngược lại
    đặt [đáp_án] thành "xanh"
hỏi "Bạn đoán màu nào: đỏ hay xanh?" và chờ
nếu [trả lời = đáp_án] thì
    nói "Chính xác!"
ngược lại
    nói (nối "Màu bí mật là " [đáp_án])
```

Biến `đáp_án` giữ màu tương ứng, nên câu trả lời được so với một giá trị chữ. Chọn số từ 1 tới 2 giúp mỗi màu có một kết quả tương ứng trong ví dụ.

## Khởi tạo mỗi lượt

Khi chơi lại, hãy chọn màu bí mật mới trước khi hỏi. Nếu chỉ chọn khi khởi động lần đầu, lượt sau có thể dùng lại đáp án cũ. Hãy thử nhiều lượt để xem kết quả thay đổi.

Trò chơi ngẫu nhiên không nhất thiết phải công bằng trong từng vài lượt ngắn. Sau nhiều lượt, mỗi màu thường xuất hiện gần một nửa, nhưng không bắt buộc chính xác bằng nhau.

## Thực hành và tự kiểm tra

Thêm biến `diem`, đặt về 0 khi bắt đầu. Tăng điểm khi người chơi đoán đúng. Chạy ba lần thử: luôn đoán đỏ, luôn đoán xanh, và nhập một màu không nằm trong hai lựa chọn.

1. Vì sao cần lưu đáp án trước khi hỏi?
2. Nếu số ngẫu nhiên là 2, màu bí mật là gì?
3. Có thể kết luận trò chơi sai công bằng chỉ vì đỏ xuất hiện hai lần liên tiếp không?

### Đáp án gợi ý

1. Để so sánh câu trả lời với kết quả đã chọn cho lượt đó.
2. Xanh.
3. Không; một chuỗi ngắn có thể lệch ngẫu nhiên.
