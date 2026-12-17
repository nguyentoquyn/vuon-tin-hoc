---
title: "Python – Gom các mục cùng khóa bằng defaultdict"
summary: "Tạo một danh sách mới cho từng nhóm và giữ thứ tự xuất hiện của các mục."
grades: [10]
topic: "Lập trình cơ bản bằng ngôn ngữ bậc cao"
keywords: ["lớp 10","Python","defaultdict","gom nhóm","khóa","danh sách"]
---

## Mục tiêu

- Chọn trường làm khóa và trường đưa vào từng nhóm.
- Tạo nhóm bằng `defaultdict(list)`.
- Phân biệt đọc khóa có thể tạo nhóm với xem giá trị mặc định.

## Mỗi khóa có một danh sách

`defaultdict(list)` gọi `list()` khi truy cập một khóa còn thiếu bằng dấu ngoặc vuông. Danh sách mới được gắn cho khóa đó, rồi ta có thể thêm dữ liệu bằng `append`. Các khóa khác nhau nhận danh sách riêng, nên thêm vào nhóm này không tác động đến nhóm khác.

Khi chỉ muốn xem nhóm chưa tồn tại, dùng `nhom.get(khoa, [])` hoặc kiểm tra `khoa in nhom`. Hai cách này giữ nguyên tập khóa. Với `nhom[khoa]`, lần đọc khóa còn thiếu sẽ tạo thêm một nhóm rỗng.

## Ví dụ gom đồ theo tủ

```python
from collections import defaultdict

do_dung = [("T1", "Kéo"), ("T2", "Kính"), ("T1", "Giấy")]
theo_tu = defaultdict(list)
for ma_tu, ten_do in do_dung:
    theo_tu[ma_tu].append(ten_do)

print(dict(theo_tu))
```

Tủ T1 có `["Kéo", "Giấy"]`, tủ T2 có `["Kính"]`. Thứ tự các món trong mỗi nhóm theo thứ tự duyệt.

## Thực hành

1. Thêm `("T2", "Găng tay")` và `("T3", "Thước")` sau dữ liệu ví dụ. Viết ba nhóm.
2. Trước khi thêm dữ liệu của câu 1, thao tác `theo_tu["T3"]` tạo giá trị nào?
3. Viết lệnh đọc danh sách của T9, trả danh sách rỗng nếu thiếu và giữ nguyên tập khóa.

### Đáp án gợi ý

1. T1 có Kéo, Giấy. T2 có Kính, Găng tay. T3 có Thước.
2. Nó tạo và trả một danh sách rỗng gắn với khóa T3.
3. `theo_tu.get("T9", [])`.

Xem [cheatsheet của bài](/cheatsheet/python-nhom-theo-khoa-voi-defaultdict/).
