---
title: "Kiểm tra một dãy có tăng dần không"
summary: "So sánh các cặp phần tử kề nhau để kiểm tra điều kiện đã sắp xếp."
grades: [6]
topic: "Thuật toán và cách biểu diễn"
keywords: ["lớp 6", "dãy tăng", "sắp xếp", "điều kiện", "duyệt dãy"]
---

## Sau bài này

- Phân biệt dãy tăng không giảm với dãy tăng nghiêm ngặt.
- Kiểm tra thứ tự bằng cách so từng cặp phần tử kề nhau.
- Nêu được vì sao dữ liệu cần có thứ tự trước khi dùng tìm kiếm nhị phân.

## Chỉ cần xét hàng xóm

Một dãy **không giảm** nếu phần tử sau luôn lớn hơn hoặc bằng phần tử trước. Ví dụ `[2, 2, 5, 9]` không giảm; các số bằng nhau được phép. Dãy **tăng nghiêm ngặt** đòi hỏi phần tử sau lớn hơn hẳn phần tử trước.

Không cần so mọi cặp. Chỉ cần lần lượt kiểm tra `ds[i]` với `ds[i + 1]`. Nếu gặp cặp sai thứ tự, có thể kết luận ngay.

```python
def khong_giam(ds):
    for i in range(len(ds) - 1):
        if ds[i] > ds[i + 1]:
            return False
    return True


assert khong_giam([2, 2, 5, 9]) is True
assert khong_giam([2, 7, 4, 9]) is False
assert khong_giam([]) is True
```

Dãy rỗng và dãy có một phần tử không có cặp kề nào sai thứ tự, nên hàm trả về `True`. Thuật toán kiểm tra `n - 1` cặp cho dãy dài `n`; nó chạy trong `O(n)` thời gian và dùng `O(1)` bộ nhớ phụ.

## Điều kiện trước của tìm kiếm nhị phân

Tìm kiếm nhị phân loại bỏ một nửa khoảng ở mỗi bước dựa trên việc dãy có thứ tự. Nếu dãy chưa được kiểm tra hoặc sắp xếp, kết luận “không tìm thấy” có thể sai. Hãy xác định rõ đầu vào đã có thứ tự chưa.

## Tự kiểm tra

1. `[1, 3, 3, 8]` có tăng nghiêm ngặt không? Có không giảm không?
2. Với `[1, 5, 4, 9]`, cặp nào làm thuật toán kết luận `False`?
3. Vì sao dãy rỗng được xem là không giảm trong hàm trên?

### Đáp án gợi ý

1. Không tăng nghiêm ngặt vì có hai số 3 bằng nhau; có không giảm.
2. Cặp `5, 4`.
3. Không có cặp nào vi phạm điều kiện.
