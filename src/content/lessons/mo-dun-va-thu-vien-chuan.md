---
title: "Mô-đun và thư viện chuẩn Python"
summary: "Tổ chức mã thành mô-đun và tận dụng công cụ có sẵn thay vì tự viết lại mọi thứ."
grades: [10]
topic: "Lập trình cơ bản bằng ngôn ngữ bậc cao"
keywords: ["lớp 10", "Python", "module", "import", "thư viện chuẩn", "math"]
---

## Sau bài này

- Giải thích được mô-đun là gì và cách nhập mô-đun.
- Gọi hàm từ thư viện chuẩn bằng tên mô-đun.
- Phân biệt thư viện chuẩn với gói cần cài thêm.

## Mô-đun giúp chia chương trình

Mô-đun là một tệp Python chứa các hàm, biến hoặc lớp có thể dùng lại. Câu lệnh `import` nạp mô-đun để chương trình gọi những công cụ được cung cấp. Dùng tiền tố tên mô-đun giúp thấy rõ hàm đến từ đâu:

```python
import math

assert math.gcd(18, 24) == 6
assert math.ceil(2.1) == 3
```

Có thể đặt bí danh ngắn nếu tên dài hoặc đó là cách viết phổ biến:

```python
import statistics as stats

diem = [7, 8, 9]
assert stats.mean(diem) == 8
```

Một cách khác là nhập tên cụ thể bằng `from math import sqrt`, sau đó gọi `sqrt(81)`. Khi học, cách `import math` giúp người đọc biết `gcd` hay `ceil` thuộc mô-đun nào.

## Thư viện chuẩn và gói bên ngoài

Thư viện chuẩn đi kèm Python, chẳng hạn `math`, `random`, `statistics`, `csv` và `turtle`. Gói bên ngoài do cộng đồng phát triển có thể cần cài đặt riêng; chương trình học cơ bản nên ưu tiên công cụ đã có trong môi trường.

Tên tệp trong thư mục dự án không nên trùng với mô-đun chuẩn. Ví dụ, đặt tệp là `math.py` có thể khiến `import math` nạp nhầm tệp của dự án.

## Thực hành và tự kiểm tra

Dùng `math.gcd` tìm ước chung lớn nhất của hai số; dùng `statistics.mean` tính điểm trung bình của một danh sách.

1. `import statistics as stats` tạo tên nào để gọi mô-đun?
2. `math.ceil(2.1)` cho kết quả gì?
3. Thư viện chuẩn có cần cài bằng trình quản lý gói riêng không?

### Đáp án gợi ý

1. Tên bí danh `stats`.
2. `3`.
3. Không; thư viện chuẩn đi kèm Python.

