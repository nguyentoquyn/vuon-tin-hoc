---
title: "Nén dữ liệu bằng mã Huffman"
summary: "Gán mã ngắn cho ký hiệu thường gặp và tạo một bộ mã tiền tố có thể giải mã."
grades: [11]
topic: "Mã hoá và nén dữ liệu"
keywords: ["lớp 11", "Huffman", "nén không mất dữ liệu", "mã tiền tố", "heap"]
---

## Sau bài này

- Giải thích vì sao mã độ dài biến thiên có thể giảm số bit lưu trữ.
- Mô phỏng cách ghép hai tần suất nhỏ nhất.
- Nhận biết tính chất tiền tố giúp giải mã không mơ hồ.

## Ghép các ký hiệu ít gặp

Nếu mọi ký hiệu đều dùng mã dài bằng nhau, dữ liệu lệch tần suất có thể tốn bit. Huffman lặp lại việc lấy hai nút có tần suất nhỏ nhất, ghép thành nút cha có tổng tần suất đó rồi đưa lại vào hàng đợi ưu tiên. Khi còn một gốc, nhánh trái và phải lần lượt được gán `0` và `1`.

Với `A:5, B:2, C:1`, ghép `C:1` và `B:2` thành nút `3`; sau đó ghép nút `3` với `A:5`. Một bộ mã hợp lệ là `A:1`, `C:00`, `B:01`. Chuỗi `ABAC` dùng `1 01 1 00`, tổng cộng 6 bit thay vì 8 bit nếu mỗi ký hiệu dùng 2 bit. Khi tần suất bằng nhau, mã cụ thể có thể khác mà vẫn tối ưu.

```python
from heapq import heappush, heappop
from itertools import count


def ma_huffman(tan_suat):
    if not tan_suat:
        return {}
    serial = count()
    heap = []
    for ky_hieu, tan in tan_suat.items():
        if tan <= 0:
            raise ValueError("tần suất phải dương")
        heappush(heap, (tan, next(serial), ky_hieu))
    if len(heap) == 1:
        return {heap[0][2]: "0"}

    while len(heap) > 1:
        f1, _, trai = heappop(heap)
        f2, _, phai = heappop(heap)
        heappush(heap, (f1 + f2, next(serial), (trai, phai)))

    ma = {}

    def duyet(nut, tien_to):
        if isinstance(nut, str):
            ma[nut] = tien_to
            return
        duyet(nut[0], tien_to + "0")
        duyet(nut[1], tien_to + "1")

    duyet(heap[0][2], "")
    return ma


ma = ma_huffman({"A": 5, "B": 2, "C": 1})
assert len(ma["A"]) == 1
assert len(ma["B"]) == len(ma["C"]) == 2
```

Không mã nào là phần đầu của mã khác nên đọc bit từ trái sang phải luôn biết khi nào một ký hiệu kết thúc. Đây là nén không mất dữ liệu: phải lưu hoặc biết bảng mã khi giải nén; nếu không có tần suất phù hợp, Huffman không bảo đảm tệp luôn nhỏ hơn.

## Tự luyện

Với tần suất `X:6, Y:3, Z:1`, hai nút nào được ghép đầu tiên? Vì sao mã của ký hiệu thường gặp thường ngắn hơn?

### Đáp án gợi ý

Ghép `Z:1` với `Y:3` trước. Ký hiệu thường gặp được ưu tiên ở gần gốc hơn nên đường mã thường ngắn, giảm tổng số bit có trọng số theo tần suất.
