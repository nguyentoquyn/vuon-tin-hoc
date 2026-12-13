---
title: "Tìm mẫu văn bản bằng biểu thức chính quy"
summary: "Dùng mẫu ký tự để nhận diện mã lớp, số và các cấu trúc văn bản lặp lại."
grades: [11]
topic: "Xử lý văn bản: biểu thức chính quy"
keywords: ["lớp 11", "Python", "regex", "biểu thức chính quy", "chuỗi"]
---

## Sau bài này

- Đọc được một số ký hiệu thường dùng trong biểu thức chính quy.
- Dùng re.fullmatch để kiểm tra cả chuỗi có đúng mẫu không.
- Biết biểu thức chính quy kiểm tra hình dạng, không tự xác minh ý nghĩa hay độ an toàn.

## Mẫu ký tự thay cho nhiều phép so sánh

Giả sử mã nhóm có hai chữ in hoa, sau đó là bốn chữ số, ví dụ AB2048. Ta có thể mô tả mẫu bằng biểu thức chính quy:

```python
import re

mau = r"[A-Z]{2}\d{4}"
ma_nhom = "AB2048"
hop_le_theo_mau = re.fullmatch(mau, ma_nhom) is not None
```

Trong mẫu này:

- [A-Z] khớp một chữ in hoa từ A đến Z.
- {2} yêu cầu đúng hai ký tự loại đó.
- \d khớp một chữ số; {4} yêu cầu bốn chữ số.
- fullmatch yêu cầu **toàn bộ** chuỗi vừa mẫu. Nếu chỉ dùng search, phần chuỗi không khớp ở đầu hoặc cuối vẫn có thể bị bỏ qua.

Tiền tố r tạo chuỗi thô trong Python để dấu gạch chéo ngược được giữ cho biểu thức. Ví dụ tìm mọi nhóm chữ số trong câu:

```python
re.findall(r"\d+", "Nhóm 12 có 8 điểm")  # ['12', '8']
```

Biểu thức chỉ cho biết chuỗi có đúng hình dạng mong đợi. Mã ZZ9999 có thể khớp mẫu nhưng không có nghĩa là nhóm đó thật sự tồn tại. Kiểm tra dữ liệu quan trọng cần thêm quy tắc phù hợp; không nên dựa vào một mẫu ngắn duy nhất để chứng minh dữ liệu an toàn.

## Luyện tập: mã sản phẩm

Một mã sản phẩm có một chữ cái in hoa, dấu gạch ngang và ba chữ số, như M-125. Hãy viết mẫu biểu thức và nêu kết quả kiểm tra M-125, m-125, M-12.

### Đáp án gợi ý

- Mẫu: r"[A-Z]-\d{3}", dùng với re.fullmatch.
- M-125 khớp; m-125 không khớp vì chữ thường; M-12 không khớp vì thiếu một chữ số.
