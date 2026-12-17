---
title: "Tính số Fibonacci bằng quy hoạch động"
summary: "Nhận ra bài toán con lặp lại và lưu kết quả Fibonacci để không tính đi tính lại."
grades: [11]
topic: "Chuyên đề lựa chọn Khoa học máy tính: đệ quy và quy hoạch động"
keywords: ["lớp 11", "quy hoạch động", "Fibonacci", "ghi nhớ", "đệ quy"]
---

## Sau bài này

- Nhận ra khi nhiều lời gọi cần cùng một kết quả con.
- Dùng bộ nhớ đệm để tính mỗi giá trị Fibonacci một lần.
- Phân biệt lời gọi đệ quy lặp lại với lời giải có ghi nhớ.

## Cùng một bài toán con xuất hiện nhiều lần

Dãy Fibonacci được định nghĩa bởi `F(0)=0`, `F(1)=1` và `F(n)=F(n-1)+F(n-2)`. Cách viết đệ quy trực tiếp rất dễ hiểu, nhưng khi tính `F(5)`, nó lại tính `F(3)` và `F(2)` nhiều lần ở các nhánh khác nhau.

**Quy hoạch động** lưu kết quả bài toán con để lần sau dùng lại. Bản đệ quy có ghi nhớ:

```python
from functools import lru_cache

@lru_cache(maxsize=None)
def fibonacci(n):
    if n < 0:
        raise ValueError("n phải không âm")
    if n < 2:
        return n
    return fibonacci(n - 1) + fibonacci(n - 2)


assert [fibonacci(i) for i in range(8)] == [0, 1, 1, 2, 3, 5, 8, 13]
```

`lru_cache` lưu kết quả theo đối số. Sau khi `fibonacci(3)` được tính lần đầu, lời gọi sau lấy lại kết quả thay vì mở rộng cả cây gọi lần nữa. Với hàm này, mỗi `n` được tính một lần nên thời gian tăng tuyến tính theo `n`, cùng bộ nhớ để lưu các kết quả.

## Cách lặp từ nhỏ lên lớn

Nếu không muốn dùng đệ quy, có thể giữ hai giá trị gần nhất:

```python
def fibonacci_lap(n):
    if n < 0:
        raise ValueError("n phải không âm")
    truoc, hien_tai = 0, 1
    for _ in range(n):
        truoc, hien_tai = hien_tai, truoc + hien_tai
    return truoc


assert fibonacci_lap(7) == 13
```

Cách lặp cũng dùng thời gian tuyến tính nhưng chỉ giữ một số hằng các giá trị. Dù dùng cách nào, hãy xác định bài toán con, trường hợp đầu và thứ tự ghép kết quả.

## Thực hành và tự kiểm tra

Vẽ cây lời gọi trực tiếp để tính `F(5)` và khoanh các giá trị bị tính lặp. Viết bảng từ `F(0)` tới `F(8)` để kiểm tra phiên bản lặp.

1. Trường hợp đầu của dãy là gì?
2. Bộ nhớ đệm lưu theo thông tin nào?
3. Vì sao cách lặp chỉ cần nhớ hai giá trị gần nhất?

### Đáp án gợi ý

1. `F(0)=0` và `F(1)=1`.
2. Theo đối số `n` của mỗi lời gọi.
3. Mỗi giá trị mới chỉ cần tổng hai giá trị đứng ngay trước.
