---
title: "Duyệt cây nhị phân theo ba thứ tự"
summary: "So sánh tiền thứ tự, trung thứ tự và hậu thứ tự để biến cấu trúc cây thành một dãy."
grades: [12]
topic: "Chuyên đề lựa chọn Khoa học máy tính: cây tìm kiếm nhị phân"
keywords: ["lớp 12", "cây nhị phân", "duyệt cây", "tiền thứ tự", "trung thứ tự", "hậu thứ tự"]
---

## Sau bài này

- Mô tả được ba thứ tự duyệt cây nhị phân.
- Tự ghi thứ tự các nút trên một cây nhỏ.
- Giải thích vì sao trung thứ tự trên cây tìm kiếm nhị phân cho dãy đã sắp xếp.

## Cùng một cây, ba cách thăm

Xét cây:

```text
        8
      /   \
     4     12
    / \    / \
   2   6  10  14
```

Ba quy tắc khác nhau:

- **Tiền thứ tự (preorder):** nút, cây trái, cây phải → `8, 4, 2, 6, 12, 10, 14`.
- **Trung thứ tự (inorder):** cây trái, nút, cây phải → `2, 4, 6, 8, 10, 12, 14`.
- **Hậu thứ tự (postorder):** cây trái, cây phải, nút → `2, 6, 4, 10, 14, 12, 8`.

Trong cây tìm kiếm nhị phân, mọi giá trị ở trái nhỏ hơn nút và mọi giá trị ở phải lớn hơn nút. Vì thế trung thứ tự ghi ra các giá trị tăng dần.

## Cài đặt bằng đệ quy

```python
def nut(gia_tri, trai=None, phai=None):
    return {"gia_tri": gia_tri, "trai": trai, "phai": phai}


cay = nut(8, nut(4, nut(2), nut(6)), nut(12, nut(10), nut(14)))

def trung_thu_tu(n):
    if n is None:
        return []
    return trung_thu_tu(n["trai"]) + [n["gia_tri"]] + trung_thu_tu(n["phai"])


def tien_thu_tu(n):
    if n is None:
        return []
    return [n["gia_tri"]] + tien_thu_tu(n["trai"]) + tien_thu_tu(n["phai"])


def hau_thu_tu(n):
    if n is None:
        return []
    return hau_thu_tu(n["trai"]) + hau_thu_tu(n["phai"]) + [n["gia_tri"]]


assert trung_thu_tu(cay) == [2, 4, 6, 8, 10, 12, 14]
assert tien_thu_tu(cay)[0] == 8
assert hau_thu_tu(cay)[-1] == 8
```

Trường hợp dừng là nhánh rỗng (`None`), trả về dãy rỗng. Mỗi lời gọi xử lý một nút rồi gọi nhỏ hơn trên các con.

## Chọn thứ tự phù hợp

Tiền thứ tự hữu ích khi muốn ghi lại cấu trúc từ gốc đi xuống. Trung thứ tự đọc giá trị có thứ tự trong cây tìm kiếm. Hậu thứ tự xử lý các cây con trước nút gốc, phù hợp với các việc cần hoàn thành nhánh dưới trước.

## Thực hành và tự kiểm tra

Vẽ cây `5` làm gốc, `3` ở trái, `7` ở phải; thêm `2` làm con trái của `3`. Viết kết quả theo cả ba quy tắc.

1. Thứ tự nào bắt đầu bằng nút gốc?
2. Thứ tự nào kết thúc bằng nút gốc?
3. Vì sao trung thứ tự của cây tìm kiếm cho giá trị đã xếp?

### Đáp án gợi ý

1. Tiền thứ tự.
2. Hậu thứ tự.
3. Vì mỗi cây trái chứa giá trị nhỏ hơn nút, còn cây phải chứa giá trị lớn hơn.
