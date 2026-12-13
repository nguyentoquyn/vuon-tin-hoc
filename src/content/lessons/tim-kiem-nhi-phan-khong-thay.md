---
title: "Tìm kiếm nhị phân khi không có kết quả"
summary: "Theo dõi hai biên của khoảng tìm kiếm và nhận biết chính xác lúc dãy không chứa giá trị cần tìm."
grades: [7]
topic: "Thuật toán tìm kiếm"
keywords: ["lớp 7", "tìm kiếm nhị phân", "biên trái", "biên phải", "không tìm thấy"]
---

## Sau bài này

- Cập nhật đúng biên trái và biên phải sau mỗi lần so sánh.
- Nhận biết trường hợp khoảng tìm kiếm rỗng.
- Trả về dấu hiệu “không tìm thấy” mà không kiểm tra ô ngoài dãy.

## Khoảng đóng và điều kiện dừng

Tìm `26` trong dãy tăng `[3, 7, 12, 19, 25, 34, 46, 58]`. Dùng khoảng đóng: cả `trái` và `phải` đều là chỉ số còn được xét.

| Khoảng trước khi xét | Giữa | So sánh | Khoảng kế tiếp |
| --- | ---: | --- | --- |
| `0–7` | 3 | `19 < 26` | `4–7` |
| `4–7` | 5 | `34 > 26` | `4–4` |
| `4–4` | 4 | `25 < 26` | `5–4` |

Giờ `trái = 5` lớn hơn `phải = 4`: khoảng đóng `5–4` không chứa vị trí nào. Thuật toán kết thúc và báo không tìm thấy, thường quy ước trả `-1`.

## Cập nhật biên

```text
trong khi trái ≤ phải:
    giữa ← (trái + phải) // 2
    nếu ds[giữa] < cần_tìm: trái ← giữa + 1
    ngược lại nếu ds[giữa] > cần_tìm: phải ← giữa - 1
    ngược lại: báo tìm thấy
báo không tìm thấy
```

Không dùng `trái < phải` làm điều kiện nếu còn phải kiểm tra khi hai biên bằng nhau. Trong ví dụ trên, chính lượt cuối với khoảng `4–4` mới xác nhận không có giá trị 26.

## Thực hành và tự kiểm tra

Với cùng dãy, tìm `3` rồi tìm `60`. Ghi từng khoảng, sau đó xác định kết quả là chỉ số hay `-1`.

1. Khi nào khoảng tìm kiếm rỗng?
2. Vì sao không đặt `phải = giữa` khi giá trị giữa nhỏ hơn cần tìm?
3. Có thể dùng tìm kiếm nhị phân trên dãy chưa sắp xếp không?

### Đáp án gợi ý

1. Khi `trái > phải`.
2. Vì giá trị ở giữa đã được loại; đặt `trái = giữa + 1` để tiến vào nửa phải.
3. Không; thứ tự là điều kiện để loại một nửa.
