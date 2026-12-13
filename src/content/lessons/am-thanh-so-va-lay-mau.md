---
title: "Âm thanh trở thành dữ liệu số như thế nào?"
summary: "Quan sát cách lấy mẫu âm thanh và tìm hiểu tần số lấy mẫu, độ sâu bit cùng dung lượng thô."
grades: [7]
topic: "Biểu diễn âm thanh số"
keywords: ["lớp 7", "âm thanh số", "lấy mẫu", "tần số lấy mẫu", "độ sâu bit"]
---

## Sau bài này

- Mô tả được việc lấy mẫu bằng cách đo tín hiệu ở các thời điểm đều nhau.
- Phân biệt tần số lấy mẫu với số mức biểu diễn biên độ.
- Tính gần đúng dung lượng thô của một đoạn âm thanh đơn giản.

## Từ sóng âm tới các con số

Âm thanh trong không khí biến đổi liên tục. Microphone biến dao động đó thành tín hiệu điện. Máy tính **lấy mẫu** bằng cách đo biên độ ở những thời điểm cách đều nhau, rồi lưu mỗi phép đo thành một con số.

**Tần số lấy mẫu** cho biết có bao nhiêu phép đo trong một giây. Ví dụ `8.000 Hz` nghĩa là 8.000 mẫu mỗi giây. Tần số cao hơn ghi lại nhiều điểm thời gian hơn.

Mỗi mẫu cũng cần mã hóa độ lớn. **Độ sâu 8 bit** có thể biểu diễn `2⁸ = 256` mức khác nhau. Số bit lớn hơn cho phép nhiều mức biên độ hơn. Đây là hai đặc điểm khác nhau: tần số lấy mẫu nói về thời điểm đo; độ sâu bit nói về số mức dùng cho từng lần đo.

## Tính dung lượng thô

Với âm thanh chưa nén, có thể ước lượng:

```text
dung lượng (bit) ≈ thời lượng × số mẫu/giây × số bit/mẫu × số kênh
```

Đoạn đơn âm dài 2 giây, lấy mẫu ở 8.000 mẫu/giây, độ sâu 8 bit:

```text
2 × 8.000 × 8 × 1 = 128.000 bit
128.000 ÷ 8 = 16.000 byte
```

Âm thanh hai kênh (stereo) trong điều kiện khác giữ nguyên sẽ cần khoảng gấp đôi dung lượng thô. Tệp thực tế có thể lớn hoặc nhỏ khác vì có thêm thông tin định dạng hoặc được nén.

Tăng tần số lấy mẫu hoặc độ sâu bit thường làm dữ liệu thô lớn hơn. Điều đó không tự đảm bảo bản thu nghe hay hơn: micro, môi trường ồn và cách phát cũng ảnh hưởng.

## Thực hành: chọn cách thu tiếng chuông

Một tiếng chuông kéo dài 3 giây được lưu đơn âm, với `10.000` mẫu/giây và 8 bit/mẫu.

1. Có bao nhiêu mẫu được lấy?
2. Dung lượng thô gần đúng là bao nhiêu byte?
3. Nếu giữ nguyên mọi thứ nhưng chuyển thành hai kênh, dung lượng thô đổi thế nào?

### Đáp án gợi ý

1. `3 × 10.000 = 30.000` mẫu.
2. `30.000 × 8 = 240.000` bit, tức khoảng `30.000` byte.
3. Gần gấp đôi, khoảng `60.000` byte.

## Tự kiểm tra

1. Tần số lấy mẫu 8.000 Hz cho biết điều gì?
2. Độ sâu 8 bit biểu diễn được tối đa bao nhiêu mức?
3. Muốn ước lượng dung lượng âm thanh thô, ngoài thời lượng cần biết những gì?

### Đáp án gợi ý

1. Có 8.000 phép đo biên độ mỗi giây.
2. `2⁸ = 256` mức.
3. Tần số lấy mẫu, độ sâu bit và số kênh.
