---
title: "Đảo mức sáng của ảnh xám"
summary: "Tính ảnh âm bản trong thang 8 bit bằng cách lấy mức tối đa trừ giá trị từng điểm ảnh."
grades: [8]
topic: "Phép biến đổi giá trị điểm ảnh xám"
keywords: ["lớp 8","ảnh xám","âm bản","điểm ảnh"]
---

## Sau bài này

- Tính mức mới của một điểm ảnh trong ảnh xám 8 bit.
- Giải thích điều xảy ra với thứ tự sáng tối và kết quả của hai lần đảo.

## Ánh xạ mỗi mức về phía đối diện

Trong ảnh xám 8 bit của bài, mức sáng chạy từ 0 (đen) đến 255 (trắng). Phép đảo ánh xạ giá trị `v` sang `255 − v`. Như vậy, vùng sáng sẽ tối đi, vùng tối sẽ sáng lên. Hai mức 127 và 128 đổi cho nhau vì chúng nằm hai phía của trung điểm 127,5.

Áp dụng công thức độc lập cho từng điểm ảnh, giữ nguyên vị trí của các điểm. Hiệu giữa hai mức giữ nguyên độ lớn nhưng chiều chênh lệch đổi dấu. Nếu đảo cùng một điểm hai lần thì được `255 − (255 − v) = v`.

## Ví dụ

Một hàng ảnh xám có các điểm `[0, 40, 130, 255]`. Sau khi đảo thành `[255, 215, 125, 0]`. Điểm ở vị trí thứ hai vẫn là vị trí thứ hai, chỉ đổi mức sáng.

## Tự luyện

1. Đảo ba mức `12, 127, 200` trong thang 0–255.
2. Hai điểm có mức 50 và 80. Tính hai mức sau khi đảo và độ chênh của chúng.

### Đáp án gợi ý

1. Các mức mới là `243, 128, 55`.
2. Các mức mới là 205 và 175. Chênh lệch vẫn là `30`, phía sáng hơn đã đổi.
