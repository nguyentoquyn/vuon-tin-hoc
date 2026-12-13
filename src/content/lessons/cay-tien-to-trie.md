---
title: "Cây tiền tố giúp tìm từ theo phần đầu"
summary: "Tổ chức các từ thành cây ký tự để kiểm tra nhanh một từ hoặc phần đầu của từ."
grades: [11]
topic: "Tổ chức dữ liệu trong chương trình"
keywords: ["lớp 11", "trie", "cây tiền tố", "tìm kiếm chuỗi", "cấu trúc dữ liệu"]
---

## Sau bài này

- Mô tả cách mỗi nhánh của cây biểu diễn một ký tự.
- Phân biệt một từ hoàn chỉnh với một tiền tố.
- Cài đặt thao tác thêm từ và kiểm tra tiền tố bằng từ điển lồng nhau.

## Mỗi bước là một ký tự

Một **cây tiền tố** (trie) tổ chức từ bằng các nhánh ký tự. Từ `meo` đi theo các nhánh `m → e → o`; từ `me` dùng chung phần đầu nhưng chưa nhất thiết là một từ hoàn chỉnh. Vì vậy mỗi nút cần thêm dấu hiệu “kết thúc một từ”.

```python
class Nut:
    def __init__(self):
        self.con = {}
        self.ket_thuc_tu = False


class CayTienTo:
    def __init__(self):
        self.goc = Nut()

    def them(self, tu):
        nut = self.goc
        for ky_tu in tu:
            if ky_tu not in nut.con:
                nut.con[ky_tu] = Nut()
            nut = nut.con[ky_tu]
        nut.ket_thuc_tu = True

    def co_tien_to(self, tien_to):
        nut = self.goc
        for ky_tu in tien_to:
            if ky_tu not in nut.con:
                return False
            nut = nut.con[ky_tu]
        return True

    def co_tu(self, tu):
        nut = self.goc
        for ky_tu in tu:
            if ky_tu not in nut.con:
                return False
            nut = nut.con[ky_tu]
        return nut.ket_thuc_tu


cay = CayTienTo()
cay.them("meo")
cay.them("me")
assert cay.co_tien_to("me")
assert cay.co_tu("me") and cay.co_tu("meo")
assert not cay.co_tu("m")
```

Thêm hoặc tìm từ dài `L` cần đi qua tối đa `L` nhánh. Các từ có phần đầu giống nhau dùng chung nhánh; cây cần một nút cho những vị trí ký tự khác nhau trong toàn bộ từ.

## Khi nào nên dùng?

Trie hữu ích khi thường xuyên hỏi “có từ nào bắt đầu bằng phần này không?”, chẳng hạn gợi ý từ khi gõ. Nếu chỉ lưu ít từ và chỉ tra toàn bộ từ, một `set` đơn giản có thể dễ dùng và tốn ít cấu trúc hơn.

## Tự kiểm tra

Đã thêm `meo` và `me`. Nêu kết quả của `co_tien_to("m")`, `co_tu("m")`, `co_tu("me")`.

1. Vì sao nút của `me` phải đánh dấu kết thúc từ?
2. Nếu chỉ thêm `meo`, `co_tien_to("me")` đúng hay sai?

### Đáp án gợi ý

1. Để phân biệt từ hoàn chỉnh `me` với phần đầu của từ dài hơn.
2. Đúng; `me` là phần đầu của `meo`, dù chưa phải một từ được thêm.
