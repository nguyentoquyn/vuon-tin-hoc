---
title: "Python – Tách và ghép chuỗi theo dấu phân cách"
summary: "Đổi giữa văn bản gồm nhiều mục và danh sách để xử lý từng mục trong Python."
grades: [9]
topic: "Lập trình cơ bản bằng ngôn ngữ bậc cao"
keywords: ["lớp 9","Python","split","join","strip","dấu phân cách"]
---

## Mục tiêu

- Tách một chuỗi bằng dấu phân cách đã biết.
- Bỏ khoảng trắng dư hoặc giữ mục rỗng theo quy tắc của dữ liệu.
- Ghép danh sách chuỗi bằng một dấu phân cách mới.

## Tách, làm sạch, ghép

Lệnh `dong.split(",")` tách ở mọi dấu phẩy. Nếu có hai dấu phẩy sát nhau, danh sách giữ một mục rỗng ở giữa. Lệnh `muc.strip()` bỏ khoảng trắng ở hai đầu mục. Để ghép các chuỗi, gọi `dau_phan_cach.join(danh_sach)`. Dấu ghép chỉ xuất hiện giữa các mục.

Cần biết quy ước về ô rỗng trước khi làm sạch. Với danh sách thẻ tìm kiếm, mục trống có thể được bỏ. Với dữ liệu có các cột theo vị trí, giữ mục trống để các cột sau không bị lệch. Ví dụ này dùng dấu phân cách đơn giản và không có mục chứa dấu phẩy.

## Ví dụ trình bày thẻ tìm kiếm

```python
dong = " tin học, robot, , dữ liệu "
the = []
for muc in dong.split(","):
    muc = muc.strip()
    if muc:
        the.append(muc)

print(" / ".join(the))
```

Dòng in là `tin học / robot / dữ liệu`. Nếu ghép trực tiếp các mục sau `split`, khoảng trắng dư và mục trống vẫn xuất hiện.

## Thực hành

1. Dự đoán danh sách từ `"A,,B,".split(",")`.
2. Ghép `["ngày", "tháng", "năm"]` bằng `"-"`.
3. Với dữ liệu `"SP07,,12"` có cột mã, màu và số lượng, vì sao cần giữ mục trống?

### Đáp án gợi ý

1. `["A", "", "B", ""]`.
2. `"-".join(["ngày", "tháng", "năm"])` cho `"ngày-tháng-năm"`.
3. Mục rỗng giữ vị trí cột màu. Nếu bỏ, `"12"` chuyển sang vị trí màu và mất cột số lượng.

Xem [cheatsheet của bài](/cheatsheet/python-tach-va-ghep-chuoi-theo-dau/).
