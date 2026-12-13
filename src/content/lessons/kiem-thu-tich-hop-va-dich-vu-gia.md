---
title: "Phân biệt kiểm thử đơn vị và kiểm thử tích hợp"
summary: "Chọn phạm vi kiểm thử phù hợp và dùng đối tượng giả ở ranh giới dịch vụ để kiểm tra hành vi ổn định."
grades: [10]
topic: "Mức kiểm thử và đối tượng giả lập"
keywords: ["lớp 10","kiểm thử đơn vị","kiểm thử tích hợp","fake","stub","Python"]
---

## Mục tiêu

- Phân biệt kiểm thử đơn vị với kiểm thử tích hợp.
- Dùng một đối tượng giả để kiểm tra cách hàm tương tác với phụ thuộc.
- Chọn khi nào cần kiểm tra kết nối thật giữa các thành phần.

## Giải thích

Kiểm thử **đơn vị** cô lập một hàm hoặc một phần nhỏ để kiểm tra quy tắc của nó. **Kiểm thử tích hợp** kiểm tra nhiều thành phần cùng hoạt động, chẳng hạn mã truy cập dữ liệu kết nối với cơ sở dữ liệu thử nghiệm. Kiểm thử đầu-cuối có thể đi qua cả giao diện, máy chủ và dữ liệu, nhưng thường chậm và cần môi trường ổn định hơn.

Một **fake** là đối tượng thay thế có hành vi đơn giản, còn **stub** trả lời đã định trước. Chúng giúp kiểm thử logic mà không phụ thuộc mạng thật hoặc dịch vụ bên ngoài. Nhưng nếu chỉ kiểm tra với fake, ta chưa biết kết nối thật có đúng cấu hình hay không. Hãy giữ một số kiểm thử tích hợp với tài nguyên cục bộ hoặc môi trường thử nghiệm an toàn.

## Ví dụ

~~~python
import unittest


def ten_nguoi_muon(kho, ma):
    ban_ghi = kho.tim_theo_ma(ma)
    if ban_ghi is None:
        return "Không tìm thấy"
    return ban_ghi["ten"]

class KhoGia:
    def tim_theo_ma(self, ma):
        return {"ten": "An"} if ma == "S17" else None

class KiemTraTraCuu(unittest.TestCase):
    def test_tim_ma_co_san(self):
        self.assertEqual(ten_nguoi_muon(KhoGia(), "S17"), "An")
~~~

Kiểm thử với KhoGia nhanh và không gọi mạng. Một kiểm thử tích hợp riêng có thể tạo cơ sở dữ liệu tạm, gọi mã truy cập dữ liệu thật rồi xác nhận bản ghi đọc được.

## Luyện tập

1. Kiểm tra một hàm định dạng tên bằng dữ liệu truyền vào thuộc mức nào?
2. Kiểm tra mã truy cập dữ liệu với cơ sở dữ liệu tạm thuộc mức nào?
3. Vì sao không nên thay toàn bộ kiểm thử tích hợp bằng fake?

## Đáp án gợi ý

1. Kiểm thử đơn vị.
2. Kiểm thử tích hợp.
3. Fake không phát hiện lỗi cấu hình, truy vấn hay kết nối giữa các thành phần thật.

