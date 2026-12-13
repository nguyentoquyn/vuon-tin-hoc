---
title: "Vòng lặp lồng nhau trên lưới"
summary: "Dùng một vòng lặp cho các hàng và một vòng lặp bên trong cho từng cột."
grades: [10]
topic: "Lập trình cơ bản bằng ngôn ngữ bậc cao"
keywords: ["lớp 10", "Python", "vòng lặp lồng nhau", "lưới", "range"]
---

## Sau bài này

- Đọc được vòng lặp nằm bên trong vòng lặp khác.
- Dự đoán thứ tự giá trị hàng và cột được tạo ra.
- Tính được số lần chạy của khối bên trong.

## Mỗi hàng, rồi từng cột

Một lưới có 3 hàng và 4 cột gồm 12 ô. Vòng lặp ngoài chọn hàng; mỗi lần chọn được một hàng, vòng lặp trong chạy qua cả bốn cột:

```python
for hang in range(1, 4):
    for cot in range(1, 5):
        print(hang, cot)
```

Kết quả bắt đầu là `(1, 1)`, `(1, 2)`, `(1, 3)`, `(1, 4)`, rồi tới `(2, 1)`. Khi `hang` bằng 1, vòng lặp trong chạy xong cả bốn cột trước khi vòng ngoài chuyển sang hàng 2.

| Hàng | Các cột được xét |
| ---: | --- |
| 1 | 1, 2, 3, 4 |
| 2 | 1, 2, 3, 4 |
| 3 | 1, 2, 3, 4 |

`range(1, 4)` tạo `1, 2, 3`; điểm dừng 4 không được lấy. `range(1, 5)` tạo bốn giá trị `1, 2, 3, 4`. Vì thế khối `print` chạy `3 × 4 = 12` lần.

## Lỗi thụt lề làm đổi ý nghĩa

`print(hang, cot)` thụt vào bên trong cả hai vòng nên in một dòng cho mỗi ô. Nếu thụt nó ngang hàng với vòng `for cot`, chương trình chỉ in một lần cho mỗi hàng, sau khi vòng trong kết thúc. Khi kết quả sai, kiểm tra thụt lề cùng với phạm vi của từng biến.

Hai vòng lặp lồng nhau thường dùng cho bảng, lưới, tọa độ và mọi cặp giá trị. Nếu mỗi vòng có `n` lượt, khối trong cùng có thể chạy `n × n` lần; hãy cân nhắc kích thước dữ liệu trước khi xử lý lưới rất lớn.

## Thực hành và tự kiểm tra

Sửa ví dụ thành 2 hàng và 3 cột. Ghi sáu cặp tọa độ theo đúng thứ tự. Thử đổi vị trí hai vòng và mô tả điều gì thay đổi.

1. `range(2, 5)` tạo những số nào?
2. Trong ví dụ, vòng nào thay đổi nhanh nhất?
3. Nếu có 5 hàng và 6 cột, khối trong cùng chạy bao nhiêu lần?

### Đáp án gợi ý

1. `2, 3, 4`.
2. Vòng `cot` bên trong.
3. `5 × 6 = 30` lần.
