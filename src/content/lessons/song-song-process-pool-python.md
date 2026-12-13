---
title: "Chạy tác vụ CPU song song bằng ProcessPoolExecutor"
summary: "Chia các phép tính độc lập cho nhiều tiến trình và thu kết quả theo đúng thứ tự đầu vào."
grades: [11]
topic: "Lập trình đồng thời và xử lý dữ liệu"
keywords: ["lớp 11", "Python", "concurrent.futures", "tiến trình"]
---

## Sau bài này

- Phân biệt xử lý tuần tự với gửi nhiều công việc độc lập cho tiến trình.
- Dùng `ProcessPoolExecutor.map` cho một hàm và nhiều đầu vào.
- Nhận ra chi phí khởi động khiến song song không phải lúc nào cũng nhanh hơn.

## Chia việc độc lập

Tiến trình có không gian bộ nhớ riêng. Với tác vụ tính toán nặng và độc lập, `ProcessPoolExecutor` có thể chạy công việc trên nhiều lõi. Trên một số hệ thống, trong đó có Windows, phần khởi chạy phải nằm trong `if __name__ == "__main__":`. Ví dụ phù hợp chạy từ tệp `.py`; môi trường tương tác có thể cần cách cấu hình khác.

```python
from concurrent.futures import ProcessPoolExecutor


def binh_phuong(n):
    return n * n


if __name__ == "__main__":
    with ProcessPoolExecutor() as pool:
        ket_qua = list(pool.map(binh_phuong, [2, 3, 4, 5]))
    print(ket_qua)  # [4, 9, 16, 25]
```

`map` giữ thứ tự kết quả như thứ tự đầu vào. Tiến trình có chi phí tạo và truyền dữ liệu; tác vụ quá nhỏ có thể chậm hơn chạy tuần tự. Hàm gửi đi cần có thể được Python tuần tự hóa và nên được định nghĩa ở mức mô-đun.

## Tự luyện

Vì sao không nên tạo một tiến trình riêng cho mỗi phép cộng hai số nhỏ?

### Đáp án gợi ý

Chi phí tạo tiến trình và gửi nhận dữ liệu lớn hơn công việc cần tính; chia việc chỉ hữu ích khi lượng tính toán đủ đáng kể.
