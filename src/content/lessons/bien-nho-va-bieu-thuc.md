---
title: "Biến nhớ và biểu thức trong chương trình"
summary: "Theo dõi giá trị trong biến, cập nhật điểm và tính biểu thức trong một kịch bản ngắn."
grades: [5]
topic: "Biến nhớ và biểu thức"
keywords: ["lớp 5", "biến", "biểu thức", "điểm số", "lập trình trực quan"]
---

## Sau bài này

- Giải thích biến như một nơi có tên để chương trình ghi nhớ giá trị.
- Theo dõi giá trị biến sau các lệnh gán và phép tính đơn giản.
- Chạy thử một kịch bản với giá trị đầu vào khác nhau.

## Biến là chỗ nhớ có tên

Trong trò chơi, ta có thể cần nhớ điểm, số lượt còn lại hoặc tốc độ nhân vật. **Biến** là tên được đặt cho một giá trị mà chương trình có thể đọc và cập nhật.

Ở dạng khối trực quan, một lệnh có thể mang nghĩa “đặt `điểm` thành 0”. Khi nhân vật chạm ngôi sao, chương trình tăng điểm thêm 1. Ta có thể ghi các lệnh bằng giả mã:

```text
điểm ← 0
khi chạm ngôi sao:
    điểm ← điểm + 1
```

Mũi tên ở đây có nghĩa là **gán giá trị mới cho biến**. Sau lệnh đầu, `điểm` là 0. Sau một lần chạm, chương trình tính `0 + 1` rồi ghi 1 vào `điểm`. Lần chạm tiếp theo dùng giá trị đang nhớ là 1, nên điểm thành 2.

## Đọc biểu thức theo giá trị hiện tại

Một biểu thức kết hợp giá trị và phép toán để tạo ra kết quả. Nếu `điểm = 2`, biểu thức `điểm + 3` có giá trị 5. Sau lệnh `điểm ← điểm + 3`, biến được cập nhật thành 5.

Hãy phân biệt hai ý:

- `điểm + 3` là phép tính; nó cho kết quả mới.
- `điểm ← điểm + 3` ghi kết quả mới trở lại biến.

Để dò lỗi, hãy theo dõi từng bước trong bảng:

| Lệnh | Giá trị của `điểm` sau lệnh |
| --- | ---: |
| Đặt `điểm` thành 0 | 0 |
| Cộng 2 điểm | 2 |
| Cộng thêm 3 điểm | 5 |

## Thực hành: bộ đếm bước chân

Thiết kế kịch bản có biến `buoc`, ban đầu bằng 0. Mỗi khi nhân vật đi thêm một ô, tăng `buoc` thêm 1. Ghi giá trị sau ba lần di chuyển. Sau đó thử thay bước đầu thành 5 và tính lại.

## Tự kiểm tra

1. Nếu `so_sao` đang là 4 và chương trình cộng thêm 1, giá trị mới là bao nhiêu?
2. Biểu thức `so_sao + 1` tự thay đổi biến hay cần một lệnh gán để ghi lại?
3. Vì sao cần đặt giá trị ban đầu cho biến điểm trước khi tăng?

### Đáp án gợi ý

1. `5`.
2. Cần lệnh gán hoặc khối cập nhật biến để lưu kết quả trở lại.
3. Để chương trình có giá trị xác định trước khi thực hiện phép tính.
