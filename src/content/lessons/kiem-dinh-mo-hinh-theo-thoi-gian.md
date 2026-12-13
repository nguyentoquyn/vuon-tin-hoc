---
title: "Chia dữ liệu theo thời gian để kiểm định dự báo"
summary: "Giữ dữ liệu tương lai ngoài tập huấn luyện để mô phỏng đúng bài toán dự báo."
grades: [12]
topic: "Đánh giá mô hình chuỗi thời gian"
keywords: ["lớp 12", "time series", "chronological split", "rò rỉ dữ liệu"]
---

## Sau bài này

- Chia tập theo thứ tự thời gian thay vì xáo trộn tùy tiện.
- Nhận ra dấu hiệu rò rỉ từ tương lai vào quá khứ.
- Đánh giá dự báo trên giai đoạn sau thời điểm huấn luyện.

## Dự báo ngày mai bằng dữ liệu đã có hôm qua

Nếu mục tiêu là dự báo lượng mưa tuần tới, mô hình cần học từ các tuần trước rồi được đánh giá trên tuần sau. Xáo trộn các ngày khiến bản ghi tương lai có thể vào tập huấn luyện trong khi ngày cũ nằm ở tập kiểm tra. Điểm số khi đó không phản ánh cách dùng thật.

```text
Thời gian ───────────────────────────────────────→
Train:  tháng 1 ───── tháng 8 | Validation: tháng 9 | Test: tháng 10
```

Khi chọn tham số, dùng các cửa sổ trượt hoặc mở rộng: mỗi lần huấn luyện trên quá khứ và kiểm tra trên khoảng tiếp theo. Thống kê như chuẩn hóa, điền thiếu và chọn đặc trưng cũng chỉ được fit trên phần quá khứ của mỗi lần chia. Nếu dữ liệu có mùa vụ, bảo đảm các giai đoạn đại diện. Không dùng biến được tạo sau thời điểm cần dự báo.

## Tự luyện

Mục tiêu dự báo doanh số tháng 11. Vì sao không nên lấy số liệu tháng 12 vào thống kê huấn luyện?

### Đáp án gợi ý

Tháng 12 xảy ra sau thời điểm dự báo; dùng nó sẽ rò rỉ thông tin tương lai và làm đánh giá lạc quan giả.
