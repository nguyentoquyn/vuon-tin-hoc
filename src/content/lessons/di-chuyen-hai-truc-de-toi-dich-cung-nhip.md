---
title: "Chia độ dời hai trục để tới đích cùng nhịp"
summary: "Tính mức thay đổi x và y mỗi lượt để một vật đi theo đường thẳng trong số lượt đã chọn."
grades: [8]
topic: "Chuyển động theo hai trục tọa độ"
keywords: ["lớp 8","độ dời","tọa độ","chuyển động"]
---

## Sau bài này

- Tính độ dời có dấu theo từng trục.
- Chia cùng một số lượt cho hai trục và dự đoán vị trí giữa đường.

## Mỗi lượt thực hiện một phần của cả hai độ dời

Giả sử nhân vật đi từ `(x0, y0)` tới `(x1, y1)` trong `n` lượt với `n > 0`. Độ dời theo trục x là `x1 − x0`, theo trục y là `y1 − y0`. Chia mỗi hiệu cho `n` để lấy phần tăng mỗi lượt. Hai trục cập nhật trong cùng lượt nên cùng tới đích.

Dấu âm cho biết tọa độ giảm. Nếu một hiệu bằng 0, trục đó giữ nguyên. Công cụ có thể dùng tọa độ thập phân. Nếu cần làm tròn để hiển thị bằng tọa độ nguyên, tính vị trí từ điểm đầu và số lượt đã qua để giảm sai số tích lũy, rồi xác nhận điểm cuối trùng đích.

## Ví dụ

Từ `(2, 3)` tới `(14, 9)` trong 3 lượt, mỗi lượt x tăng 4 và y tăng 2. Đường đi qua `(6, 5)` và `(10, 7)` rồi tới `(14, 9)`.

## Tự luyện

1. Đi từ `(12, 3)` tới `(0, 9)` trong 3 lượt. Ghi bước mỗi trục và điểm sau lượt đầu.
2. Từ `(7, 10)` tới `(7, 2)` trong 4 lượt thì tọa độ nào giữ nguyên?

### Đáp án gợi ý

1. Mỗi lượt cộng `−4` vào x và `2` vào y. Sau lượt đầu là `(8, 5)`.
2. x giữ ở 7. y giảm 2 mỗi lượt.
