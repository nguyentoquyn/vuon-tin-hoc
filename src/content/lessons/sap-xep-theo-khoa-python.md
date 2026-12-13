---
title: "Sắp xếp dữ liệu theo khóa trong Python"
summary: "Sắp xếp bản ghi theo một trường cần quan tâm bằng sorted và tham số key."
grades: [10]
topic: "Lập trình cơ bản bằng ngôn ngữ bậc cao"
keywords: ["lớp 10", "Python", "sắp xếp", "sorted", "key", "lambda"]
---

## Sau bài này

- Dùng `sorted` để tạo danh sách mới theo một khóa.
- Viết hàm khóa bằng `lambda` cho bản ghi đơn giản.
- Phân biệt `sorted` với phương thức thay đổi danh sách `.sort()`.

## Sắp xếp theo điều ta quan tâm

Một bản ghi có thể chứa nhiều trường, nhưng ta thường chỉ muốn sắp xếp theo một trường cụ thể. Tham số `key` nhận một hàm, hàm này trả về giá trị dùng để so sánh:

```python
hoc_sinh = [("An", 8), ("Bình", 10), ("Chi", 8)]
theo_diem = sorted(hoc_sinh, key=lambda ban_ghi: ban_ghi[1], reverse=True)

assert theo_diem == [("Bình", 10), ("An", 8), ("Chi", 8)]
```

Hàm `lambda ban_ghi: ban_ghi[1]` lấy điểm ở vị trí thứ hai. `reverse=True` sắp thứ tự giảm dần. Với điểm bằng nhau, Python giữ nguyên thứ tự ban đầu; nếu cần tiêu chí phụ rõ ràng, có thể trả về tuple khóa:

```python
theo_diem_roi_ten = sorted(
    hoc_sinh,
    key=lambda ban_ghi: (-ban_ghi[1], ban_ghi[0])
)
assert theo_diem_roi_ten[0] == ("Bình", 10)
```

Ở khóa phụ trên, điểm lớn đứng trước nhờ đổi dấu, rồi tên tăng dần để phá hòa.

## Kết quả mới hay thay đổi tại chỗ?

`sorted(ds, key=...)` trả về danh sách mới và giữ nguyên `ds`. `ds.sort(key=...)` sắp xếp ngay chính danh sách đó và trả về `None`. Chọn cách phù hợp với việc có cần giữ dữ liệu ban đầu hay không.

## Thực hành và tự kiểm tra

Tạo danh sách sản phẩm dạng `(tên, giá)`. Tạo danh sách mới sắp theo giá tăng dần, rồi thử khóa phụ theo tên.

1. `key` nhận vào và trả về điều gì?
2. `sorted` có làm đổi thứ tự danh sách đầu vào không?
3. Vì sao nên quy định tiêu chí phụ khi hai bản ghi bằng nhau ở tiêu chí chính?

### Đáp án gợi ý

1. Nhận một phần tử; trả về giá trị khóa để so sánh.
2. Không; `sorted` trả về danh sách mới.
3. Để thứ tự kết quả được xác định rõ theo yêu cầu bài toán.

