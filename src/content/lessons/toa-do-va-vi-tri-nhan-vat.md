---
title: "Tọa độ giúp đặt nhân vật đúng vị trí"
summary: "Đọc hai giá trị x và y để xác định vị trí nhân vật trên sân khấu lập trình trực quan."
grades: [4]
topic: "Lập trình trực quan"
keywords: ["lớp 4", "tọa độ", "trục x", "trục y", "vị trí nhân vật", "Scratch"]
---

## Sau bài này

- Xác định được trục ngang x và trục dọc y trên sân khấu.
- Mô tả được nhân vật dịch chuyển khi x hoặc y thay đổi.
- Dùng tọa độ để đặt nhân vật về vị trí bắt đầu.

## Một vị trí cần hai thông tin

Trên sân khấu mặc định của Scratch, tâm có tọa độ `(0, 0)`. Trục `x` chạy ngang: số dương về bên phải, số âm về bên trái. Trục `y` chạy dọc: số dương lên trên, số âm xuống dưới.

Ví dụ, nhân vật ở `(0, 0)`. Nếu tăng `x` thêm 40 và tăng `y` thêm 20, vị trí mới là `(40, 20)`: sang phải và lên trên.

| Tọa độ mới | Hướng so với tâm |
| --- | --- |
| `(40, 0)` | Sang phải |
| `(-40, 0)` | Sang trái |
| `(0, 30)` | Lên trên |
| `(0, -30)` | Xuống dưới |

## Khối điều khiển vị trí

Trong môi trường có khối `đặt x thành ...` và `đặt y thành ...`, dùng chúng để đặt lại vị trí khi bắt đầu:

```text
khi bấm cờ xanh
đặt x thành -100
đặt y thành 40
```

Đặt lại cả hai tọa độ giúp nhân vật không giữ vị trí từ lượt chạy trước. Nếu chỉ thay đổi `x`, tọa độ `y` cũ vẫn được giữ nguyên.

## Thực hành: tới ngôi sao

Đặt nhân vật ở `(0, 0)`. Hãy viết hai lệnh: dịch phải 60 đơn vị và dịch xuống 30 đơn vị. Ghi tọa độ cuối. Sau đó đặt ngôi sao tại đó và chạy thử.

## Tự kiểm tra

1. Từ `(0, 0)`, tăng `x` 25 thì nhân vật đi về phía nào?
2. Từ `(0, 0)`, giảm `y` 10 thì nhân vật đi về phía nào?
3. Muốn nhân vật xuất hiện lại đúng điểm bắt đầu, nên dùng khối gì?

### Đáp án gợi ý

1. Sang phải.
2. Xuống dưới.
3. Đặt cả tọa độ x và y về giá trị ban đầu.
