---
title: "Chọn composition hay kế thừa trong Python"
summary: "Dùng quan hệ có-một hoặc là-một để tổ chức lớp dễ mở rộng."
grades: [10]
topic: "Thiết kế lớp và quan hệ giữa đối tượng"
keywords: ["lớp 10", "Python", "composition", "kế thừa", "lập trình hướng đối tượng"]
---

## Sau bài này

- Phân biệt quan hệ “có một” với “là một”.
- Dùng composition khi một đối tượng chứa hoặc sử dụng đối tượng khác.
- Chỉ dùng kế thừa khi lớp con thật sự là một dạng của lớp cha.

## Chọn quan hệ phù hợp với ý nghĩa

**Composition** mô tả một đối tượng có hoặc dùng đối tượng khác. Ví dụ, đơn hàng có các mục hàng. **Kế thừa** mô tả quan hệ “là một”: sách điện tử là một loại sách và có thể dùng thuộc tính/chức năng chung của sách.

Trong Python, composition có thể biểu diễn bằng một thuộc tính chứa đối tượng khác:

```python
class MucHang:
    def __init__(self, ten, gia):
        self.ten = ten
        self.gia = gia


class DonHang:
    def __init__(self, cac_muc):
        self.cac_muc = cac_muc

    def tong_tien(self):
        return sum(muc.gia for muc in self.cac_muc)


don = DonHang([MucHang("Vở", 12), MucHang("Bút", 8)])
assert don.tong_tien() == 20
```

Kế thừa trong Python dùng cú pháp `class LopCon(LopCha):`. Đừng kế thừa chỉ để tránh viết vài dòng lặp; lớp con cần tuân theo ý nghĩa và hành vi của lớp cha. Khi không chắc, composition thường dễ hiểu và thay đổi hơn.

## Ví dụ

`DonHang` không phải là một `MucHang`; nó có nhiều mục hàng, nên dùng composition. `SachDienTu` có thể là một loại `Sach` nếu cả hai đều chia sẻ ý nghĩa của một cuốn sách.

## Thực hành: chọn mối quan hệ

Một `LopHoc` lưu danh sách `HocSinh`. `HocSinhTruongChuyen` dùng chung hành vi của `HocSinh` và bổ sung thông tin chuyên biệt.

1. `LopHoc` với `HocSinh`: composition hay kế thừa?
2. `HocSinhTruongChuyen` với `HocSinh`: lựa chọn nào có thể phù hợp, nếu các em đều thực sự là học sinh?

### Đáp án gợi ý

1. Composition: lớp học có danh sách học sinh.
2. Kế thừa có thể phù hợp nếu lớp con giữ được hành vi của `HocSinh` và thêm thuộc tính cần thiết. Nếu chỉ có một vài khác biệt dữ liệu, composition cũng có thể đơn giản hơn.
