---
title: "Chi phí tích lũy của mảng động"
summary: "Giải thích vì sao thêm phần tử vào mảng động thường nhanh dù đôi lúc phải chép lại toàn bộ dữ liệu."
grades: [11]
topic: "Tổ chức dữ liệu trong chương trình"
keywords: ["lớp 11", "mảng động", "độ phức tạp khấu hao", "append", "Python"]
---

## Sau bài này

- Phân biệt chi phí của một lần thêm riêng lẻ với chi phí trung bình qua nhiều lần thêm.
- Mô tả việc tăng gấp đôi sức chứa và chép dữ liệu.
- Giải thích vì sao tổng chi phí của `n` lần thêm có thể là `O(n)`.

## Khi mảng hết chỗ

Mảng động dùng một vùng nhớ có sức chứa. Khi đầy, nó cấp vùng lớn hơn, chép các phần tử sang rồi thêm giá trị mới. Một lần thêm thông thường chỉ đặt phần tử vào ô kế tiếp (`O(1)`); một lần mở rộng phải chép `n` phần tử (`O(n)`).

Nếu sức chứa được nhân đôi mỗi lần đầy, số phần tử phải chép qua các lần mở rộng gần như:

```text
1 + 2 + 4 + 8 + ... + số nhỏ hơn n  <  2n
```

Vì vậy tổng công việc của `n` lần thêm là `O(n)`, và **chi phí khấu hao** mỗi lần thêm là `O(1)` trung bình qua cả chuỗi thao tác. Từ “khấu hao” không có nghĩa mọi lần thêm đều tốn hằng định; lần mở rộng vẫn có thể chậm.

```python
def them_n_gia_tri(n):
    ds = []
    for i in range(n):
        ds.append(i)
    return ds


assert them_n_gia_tri(4) == [0, 1, 2, 3]
```

Trong Python, `list.append` có chi phí khấu hao hằng định theo thiết kế triển khai phổ biến; cách cấp phát cụ thể là chi tiết của trình thông dịch. Không nên dựa vào kích thước tăng chính xác nào.

## Tự kiểm tra

1. Vì sao có lần `append` phải chép nhiều phần tử?
2. Nếu sức chứa tăng gấp đôi, vì sao tổng số lần chép không phải `n` ở mỗi bước?
3. `O(1)` khấu hao có nghĩa lần thêm nào cũng tốn đúng một thao tác không?

### Đáp án gợi ý

1. Mảng đầy và cần cấp vùng nhớ lớn hơn.
2. Các lần mở rộng xảy ra ở kích thước tăng theo cấp số nhân; tổng các kích thước cũ nhỏ hơn khoảng hai lần kích thước cuối.
3. Không; đó là chi phí trung bình qua chuỗi thao tác, vẫn có lần mở rộng `O(n)`.
