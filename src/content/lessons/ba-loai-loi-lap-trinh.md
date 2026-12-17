---
title: "Nhận biết lỗi cú pháp, lỗi khi chạy và lỗi logic"
summary: "Dựa vào dấu hiệu và kết quả để phân biệt ba nhóm lỗi thường gặp khi lập trình."
grades: [8]
topic: "Lập trình trực quan và sửa lỗi"
keywords: ["lớp 8", "lỗi cú pháp", "lỗi khi chạy", "lỗi logic", "gỡ lỗi"]
---

## Sau bài này

- Phân biệt lỗi cú pháp, lỗi xảy ra khi chạy và lỗi logic.
- Chọn cách kiểm tra phù hợp với từng loại lỗi.
- Dùng đầu vào nhỏ để tìm nơi chương trình bắt đầu cho kết quả sai.

## Ba kiểu trục trặc khác nhau

**Lỗi cú pháp** là câu lệnh không đúng quy tắc viết của ngôn ngữ hoặc môi trường. Chẳng hạn trong Python, quên dấu `:` sau `if` khiến chương trình không thể bắt đầu chạy.

**Lỗi khi chạy** xảy ra sau khi chương trình bắt đầu, khi một thao tác không thực hiện được. Ví dụ lấy phần tử ở vị trí 5 trong danh sách chỉ có 3 phần tử sẽ gây lỗi chỉ số.

**Lỗi logic** không nhất thiết làm chương trình dừng, nhưng kết quả khác điều ta mong đợi. Ví dụ muốn tính tổng `1 + 2 + 3` mà lại đặt `tong = 0` bên trong mỗi lượt lặp, chương trình chỉ giữ số cuối cùng.

| Dấu hiệu | Có thể là | Cách bắt đầu kiểm tra |
| --- | --- | --- |
| Không thể chạy, báo vị trí câu lệnh | Cú pháp | Đọc đúng dòng báo lỗi; kiểm tra dấu câu, ngoặc và thụt lề |
| Dừng giữa chừng khi gặp dữ liệu nào đó | Lỗi khi chạy | Kiểm tra chỉ số, kiểu dữ liệu và trường hợp đặc biệt |
| Chạy hết nhưng đáp án sai | Logic | Tính tay với đầu vào nhỏ, rồi truy vết từng bước |

## Ví dụ: cộng ba điểm

```python
diem = [4, 6, 8]
tong = 0
for x in diem:
    tong += x
print(tong)  # → 18
```

Nếu dòng `tong = 0` bị thụt vào trong vòng lặp, chương trình vẫn chạy nhưng kết quả cuối là `8`: đó là lỗi logic. Nếu viết `tong +=` mà bỏ phần bên phải, đó là lỗi cú pháp. Nếu vòng lặp truy cập `diem[3]`, đó là lỗi khi chạy vì vị trí hợp lệ chỉ từ `0` đến `2`.

## Thực hành và tự kiểm tra

Phân loại từng tình huống: (a) thiếu dấu `)` nên không chạy; (b) chia cho 0 khi nhập dữ liệu đặc biệt; (c) chương trình tìm số lớn nhất nhưng lại cập nhật khi gặp số nhỏ hơn.

1. Loại nào thường làm chương trình không thể bắt đầu?
2. Loại nào có thể cho ra đáp án sai mà không báo lỗi?
3. Với lỗi logic, vì sao nên thử dữ liệu nhỏ trước?

### Đáp án gợi ý

1. Lỗi cú pháp.
2. Lỗi logic.
3. Dữ liệu nhỏ giúp tự tính kết quả và theo dõi từng thay đổi để tìm bước lệch đầu tiên.
