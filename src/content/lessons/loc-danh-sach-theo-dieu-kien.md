---
title: "Lọc danh sách bằng một lượt duyệt"
summary: "Tạo danh sách mới chỉ gồm những phần tử đáp ứng một điều kiện."
grades: [6]
topic: "Thuật toán và cách biểu diễn"
keywords: ["lớp 6", "lọc danh sách", "điều kiện", "duyệt", "Python"]
---

## Sau bài này

- Mô tả thuật toán tạo danh sách kết quả từ danh sách ban đầu.
- Thêm phần tử vào kết quả khi điều kiện đúng.
- Giữ nguyên dãy ban đầu và thứ tự tương đối của các mục được chọn.

## Chọn phần tử, giữ đúng thứ tự

Giả sử danh sách điểm là `[6, 9, 4, 8]` và muốn lấy điểm đạt từ 5 trở lên. Ta bắt đầu với danh sách kết quả rỗng, lần lượt xem từng điểm, rồi thêm điểm phù hợp. Kết quả là `[6, 9, 8]`.

```python
def loc_dat(ds, nguong):
    ket_qua = []
    for x in ds:
        if x >= nguong:
            ket_qua.append(x)
    return ket_qua


assert loc_dat([6, 9, 4, 8], 5) == [6, 9, 8]
assert loc_dat([1, 2], 5) == []
assert loc_dat([], 5) == []
```

Mỗi phần tử được kiểm tra một lần, nên thời gian là `O(n)`. Danh sách kết quả có thể dài bằng danh sách đầu vào nếu mọi phần tử đều đạt điều kiện.

## Lọc khác với thay đổi tại chỗ

Hàm trên tạo danh sách mới, không xóa phần tử khỏi `ds`. Cách này giúp giữ dữ liệu gốc để so sánh hoặc dùng lại. Nếu cần cập nhật danh sách ban đầu, hãy xác định rõ điều đó và tránh xóa phần tử trong lúc duyệt khiến vị trí bị dịch chuyển.

## Tự kiểm tra

Lọc các số âm trong `[-3, 0, 4, -1]`.

1. Kết quả gồm những phần tử nào?
2. Nếu không có phần tử nào phù hợp, hàm trả về gì?
3. Vì sao thứ tự trong kết quả giống thứ tự ban đầu?

### Đáp án gợi ý

1. `[-3, -1]`.
2. Danh sách rỗng `[]`.
3. Thuật toán duyệt từ đầu tới cuối và thêm từng mục ngay khi gặp.
