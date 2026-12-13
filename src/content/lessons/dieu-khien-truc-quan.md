---
title: "Biến, biểu thức và điều khiển trong lập trình trực quan"
summary: "Kết hợp biến, phép tính, điều kiện và vòng lặp để làm trò chơi đoán số có thể chạy thử và sửa lỗi."
grades: [8]
topic: "Lập trình trực quan và cấu trúc điều khiển"
keywords: ["lớp 8", "biến", "biểu thức", "kiểu dữ liệu", "gỡ lỗi"]
---

## Sau bài này

- Giải thích được biến giữ giá trị và có thể được cập nhật khi chương trình chạy.
- Đọc được biểu thức và điều kiện trong chương trình trực quan.
- Kết hợp được khởi tạo, lặp và rẽ nhánh trong một trò chơi nhỏ.

## Biến lưu trạng thái của chương trình

Biến là một tên gắn với giá trị mà chương trình cần ghi nhớ. Ví dụ, biến `diem` có thể bắt đầu bằng `0`, rồi tăng khi người chơi trả lời đúng. Giá trị hiện tại của biến là **trạng thái** của trò chơi.

Kiểu dữ liệu cho biết giá trị là số, chữ hay dạng khác. Biểu thức kết hợp giá trị và phép toán để tạo kết quả. `3 * (4 + 2)` cho `18` vì phép tính trong ngoặc được thực hiện trước. Điều kiện như `diem >= 2` được dùng để chọn nhánh đúng hoặc sai.

## Ví dụ: đếm câu đúng

```text
khi bấm cờ xanh
đặt [diem] thành 0
lặp lại 3 lần
    hỏi "5 + 3 bằng bao nhiêu?" và chờ
    nếu (trả lời = "8") thì
        thay đổi [diem] thêm 1
nói (nối "Số câu đúng: " [diem])
```

Biến `diem` được đặt lại **trước** vòng lặp. Mỗi lượt hỏi đúng thì tăng một điểm; câu sai không đổi điểm. Sau ba lượt, nếu hai câu đúng, `diem` bằng `2`.

Trong nhiều môi trường trực quan, câu trả lời được lưu dưới dạng chữ. Vì vậy điều kiện trong ví dụ so sánh với `"8"`. Hãy dùng đúng loại dữ liệu mà môi trường cung cấp.

## Lần theo trạng thái

Giả sử ba câu trả lời là đúng, sai, đúng:

| Thời điểm | Điểm |
| --- | --- |
| Bắt đầu | 0 |
| Sau câu 1 đúng | 1 |
| Sau câu 2 sai | 1 |
| Sau câu 3 đúng | 2 |

Nếu quên đặt lại `diem = 0` khi bắt đầu, lượt chơi mới có thể giữ điểm của lượt trước. Nếu tăng điểm ngoài nhánh đúng, mọi câu trả lời đều được tính điểm.

## Thực hành: đổi câu đố, giữ luật

Tạo trò chơi có ba câu cộng. Dùng biến đếm điểm, tăng điểm chỉ khi đáp án đúng, rồi hiện kết quả. Chạy thử ba lượt: đúng cả ba, sai cả ba, và đúng–sai–đúng. Đối chiếu lần lượt với kết quả `3`, `0`, `2`.

## Tự kiểm tra

1. Vì sao cần đặt `diem` về `0` trước khi vòng lặp bắt đầu?
2. `3 * (4 + 2)` bằng bao nhiêu?
3. Nếu điểm tăng ở mọi lượt, em sẽ kiểm tra vị trí nào của khối thay đổi điểm?

### Đáp án gợi ý

1. Để một lượt chơi mới bắt đầu từ trạng thái sạch.
2. `18`.
3. Xác nhận khối tăng điểm nằm bên trong nhánh câu trả lời đúng, không nằm ngoài điều kiện.
