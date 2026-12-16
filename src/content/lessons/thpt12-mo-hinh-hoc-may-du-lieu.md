---
title: Mô hình học máy, dữ liệu huấn luyện và đánh giá
summary: Tách dữ liệu huấn luyện/kiểm tra, nhận diện nhãn và đọc lỗi phân loại trong ví dụ nhỏ.
grades:
  - 12
topic: "Tin học 12: định hướng Khoa học máy tính · học máy"
keywords:
  - lớp 12
  - học máy
  - dữ liệu huấn luyện
  - nhãn
  - đánh giá
---

## Sau bài này

- Phân biệt đặc trưng, nhãn và dự đoán.
- Giải thích vì sao cần dữ liệu kiểm tra chưa dùng khi huấn luyện.
- Tính độ chính xác đơn giản và nêu giới hạn khi lớp mất cân bằng.

## Ý tưởng cốt lõi

Trong học có giám sát, dữ liệu mẫu gồm đặc trưng và nhãn. Mô hình điều chỉnh để dự đoán nhãn cho ví dụ mới. Nếu đánh giá trên chính ví dụ huấn luyện, điểm số có thể quá lạc quan. Tập kiểm tra cần đại diện và không rò rỉ thông tin từ tập huấn luyện.

## Ví dụ có hướng giải

Bảng 10 lá thư giả có nhãn rác/không rác. Ta dùng 8 thư huấn luyện và giữ 2 thư để kiểm tra; nếu 2 thư đều cùng loại, độ chính xác không nói đủ về loại còn lại. Dữ liệu giả giúp luyện mà không cần thư thật.

Xác định mục tiêu; chọn đặc trưng không lộ trực tiếp nhãn; chia dữ liệu trước khi điều chỉnh mô hình; dự đoán tập kiểm tra; lập bảng dự đoán đúng/sai theo lớp; so độ chính xác với tỉ lệ lớp lớn nhất và nêu số ví dụ nhỏ khiến điểm số dao động.

## Thử áp dụng

Mô hình đoán “không rác” cho cả 20 thư trong dữ liệu kiểm tra có 19 thư không rác và 1 thư rác. Độ chính xác là bao nhiêu, và điều gì bị bỏ sót?

### Gợi ý đáp án

19/20 = 95%, nhưng mô hình không nhận ra thư rác nào. Cần xem kết quả theo từng lớp và cân nhắc độ nhạy/ma trận nhầm lẫn, không chỉ một con số tổng.

## Tự rà soát

- Kết quả đánh giá không chỉ báo accuracy khi các lớp lệch nhiều.
- Chỉ dùng bộ dữ liệu tổng hợp hoặc đã cấp phép; không huấn luyện trên thông tin nhận dạng của học sinh.
