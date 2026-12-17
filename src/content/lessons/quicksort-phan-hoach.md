---
title: "Sắp xếp nhanh với phân hoạch 3 vùng (Quick Sort)"
summary: "Chọn chốt, chia phần tử nhỏ hơn và lớn hơn rồi sắp xếp đệ quy hai phía."
grades: [11]
topic: "Cài đặt thuật toán sắp xếp và tìm kiếm"
keywords: ["lớp 11", "quicksort", "sắp xếp nhanh", "phân hoạch", "Python"]
---

## Sau bài này

- Mô tả bước chọn chốt và phân hoạch dãy.
- Giải thích vì sao hai phần nhỏ hơn có thể sắp xếp đệ quy.
- So sánh trường hợp trung bình và xấu nhất của quicksort.

## Chọn chốt để chia dãy

Quicksort chọn một phần tử làm **chốt**. Ta chia thành ba phần: nhỏ hơn, bằng và lớn hơn chốt; sau đó sắp xếp đệ quy hai phần ngoài rồi ghép lại. Giữ riêng mọi giá trị bằng chốt giúp dãy có nhiều giá trị lặp không làm thuật toán co lại từng phần tử một.

```python
def quicksort(ds):
    if len(ds) <= 1:
        return ds
    chot = ds[len(ds) // 2]
    nho_hon = [x for x in ds if x < chot]
    bang_chot = [x for x in ds if x == chot]
    lon_hon = [x for x in ds if x > chot]
    return quicksort(nho_hon) + bang_chot + quicksort(lon_hon)


assert quicksort([5, 2, 5, 1, 9, 2]) == [1, 2, 2, 5, 5, 9]
assert quicksort([]) == []
```

Mỗi lần phân hoạch cần `O(n)` phép so sánh. Khi các phần chia tương đối cân bằng, thời gian kỳ vọng là `O(n log n)`; nếu liên tục chia thành phần rất lệch, trường hợp xấu nhất là `O(n²)`. Cách viết trên tạo danh sách mới nên dùng thêm bộ nhớ; nhiều thư viện cài quicksort theo cách tại chỗ hoặc dùng thuật toán lai.

## Tự kiểm tra

1. Vì sao dãy con có độ dài 0 hoặc 1 là trường hợp dừng?
2. Điều gì có thể khiến các lần chia rất lệch?
3. Nếu có nhiều giá trị bằng chốt, chúng phải được xử lý thế nào để không mất phần tử?

### Đáp án gợi ý

1. Dãy đó đã có thứ tự.
2. Chọn chốt luôn là giá trị cực nhỏ hoặc cực lớn của phần đang xét.
3. Giữ đủ số lần xuất hiện; phần giữa hoặc phía bằng chốt cần chứa mọi bản sao.
