---
title: "Kiểm tra hai từ có cùng chữ bằng bảng tần suất"
summary: "Chuẩn hóa chuỗi rồi so sánh số lần xuất hiện của từng ký tự."
grades: [9]
topic: "Giải bài toán bằng máy tính"
keywords: ["lớp 9", "chuỗi", "tần suất ký tự", "anagram", "Python"]
---

## Sau bài này

- Định nghĩa hai từ là hoán vị chữ cái của nhau theo một quy ước rõ ràng.
- Dùng bảng tần suất để so sánh hai chuỗi.
- Xử lý chữ hoa, dấu cách và ký tự Unicode bằng chuẩn hóa.

## Cùng ký tự, cùng số lần

Hai chuỗi là **anagram** nếu chúng chứa cùng các ký tự với cùng tần suất, có thể khác thứ tự. Ta cần nêu rõ quy ước. Trong ví dụ này, bỏ khoảng trắng và dấu câu, không phân biệt hoa/thường, nhưng vẫn phân biệt dấu tiếng Việt.

Ví dụ `"listen"` và `"silent"` có cùng số lần từng chữ. Với tiếng Việt, `unicodedata.normalize("NFC", ...)` giúp các dạng ký tự tương đương được đưa về cùng dạng chuẩn.

```python
from collections import Counter
import unicodedata

def chuan_hoa(cau):
    s = unicodedata.normalize("NFC", cau).casefold()
    return [ch for ch in s if ch.isalnum()]


def la_anagram(a, b):
    return Counter(chuan_hoa(a)) == Counter(chuan_hoa(b))


assert la_anagram("Listen", "Silent!")
assert la_anagram("Mưa", "ưa M")
assert not la_anagram("mưa", "mua")
```

`Counter` ghi số lần mỗi ký tự xuất hiện. Nếu chuỗi dài `n`, việc chuẩn hóa và đếm cần thời gian trung bình `O(n)` và bộ nhớ phụ theo số ký tự khác nhau.

## Tự kiểm tra

1. Với quy ước này, dấu câu có ảnh hưởng tới kết quả không?
2. Vì sao `"mưa"` và `"mua"` không được xem là cùng ký tự?
3. Một bảng tần suất lưu thông tin nào?

### Đáp án gợi ý

1. Không; dấu câu bị loại trước khi đếm.
2. Quy ước giữ dấu tiếng Việt, nên `ư` và `u` là hai ký tự khác nhau.
3. Số lần xuất hiện của từng ký tự.
