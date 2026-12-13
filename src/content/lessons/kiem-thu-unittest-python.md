---
title: "Tổ chức ca kiểm thử bằng unittest"
summary: "Gom kiểm tra hàm vào TestCase để ca thử có tên và chỉ rõ kết quả mong đợi."
grades: [10]
topic: "Chương trình con"
keywords: ["lớp 10", "Python", "unittest", "TestCase", "kiểm thử hàm"]
---

## Sau bài này

- Tạo lớp kiểm thử kế thừa unittest.TestCase.
- Dùng các phép khẳng định phù hợp để kiểm tra kết quả hàm.
- Bổ sung ca biên và ca lỗi vào bộ kiểm thử.

## Từ kiểm tra rời tới bộ kiểm thử

Một vài câu lệnh assert tiện khi thử nhanh. Khi hàm có nhiều trường hợp, unittest giúp đặt tên cho từng ca và chạy chúng cùng nhau:

~~~python
import unittest


def la_so_chan(n):
    return n % 2 == 0


class KiemTraSoChan(unittest.TestCase):
    def test_so_chan(self):
        self.assertTrue(la_so_chan(8))

    def test_so_le(self):
        self.assertFalse(la_so_chan(7))

    def test_so_am(self):
        self.assertTrue(la_so_chan(-4))


if __name__ == "__main__":
    unittest.main()
~~~

Mỗi phương thức kiểm thử bắt đầu bằng test_. assertTrue và assertFalse phù hợp với kết quả luận lý; assertEqual(actual, expected) phù hợp khi so sánh hai giá trị. Khi cần chắc chắn hàm báo lỗi, dùng assertRaises.

## Thiết kế ca thử

Với hàm la_so_chan, ta thử số chẵn dương, số lẻ, số âm chẵn và có thể thêm 0. Mỗi ca kiểm tra một kỳ vọng rõ ràng. Kiểm thử chỉ chứng minh hàm đúng với các trường hợp đã thử; vẫn cần chọn ca đại diện cho quy tắc bài toán.

Chạy tệp kiểm thử bằng lệnh python -m unittest ten_tep.py. Trong bài này, hãy tập trung đọc cấu trúc kiểm thử và dự đoán từng khẳng định, thay vì chỉ nhìn thông báo cuối.

## Thực hành và tự kiểm tra

Viết hai kiểm thử cho hàm binh_phuong(n) — một ca với n = 3, một ca với n = 0.

1. Tên phương thức kiểm thử cần bắt đầu bằng gì?
2. Nên dùng phép khẳng định nào để so sánh kết quả bằng 9?
3. Một bộ kiểm thử qua có chứng minh hàm đúng với mọi số nguyên không?

### Đáp án gợi ý

1. test_.
2. self.assertEqual(binh_phuong(3), 9).
3. Không. Nó chỉ kiểm tra các đầu vào đã chọn; cần bao phủ quy tắc và biên quan trọng.
