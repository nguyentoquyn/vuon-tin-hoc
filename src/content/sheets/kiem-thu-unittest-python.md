---
title: "Tra nhanh – unittest"
summary: "Đặt các ca kiểm thử có tên trong TestCase và khẳng định kết quả mong đợi."
grades: [10]
topic: "Chương trình con"
keywords: ["lớp 10", "unittest", "TestCase", "assertEqual", "Python"]
lesson: "kiem-thu-unittest-python"
---

## Khung cơ bản

~~~python
import unittest

class TestHinh(unittest.TestCase):
    def test_dien_tich(self):
        self.assertEqual(dien_tich(3, 4), 12)

if __name__ == "__main__":
    unittest.main()
~~~

- Tên phương thức bắt đầu với test_.
- assertEqual(a, b): hai kết quả bằng nhau.
- assertTrue(x) / assertFalse(x): kiểm tra điều kiện.
- assertRaises(ValueError): kiểm tra lỗi dự kiến.
- Thêm ca thường, ca biên và đầu vào lỗi theo quy tắc hàm.

Ôn [bài Kiểm thử với unittest](/bai-hoc/kiem-thu-unittest-python/).
