---
title: "Nén tọa độ để thay giá trị bằng thứ hạng"
summary: "Ánh xạ các giá trị cách xa nhau về dãy chỉ số ngắn mà vẫn giữ quan hệ thứ tự."
grades: [10]
topic: "Thuật toán trên dãy đã sắp xếp"
keywords: ["lớp 10","nén tọa độ","thứ hạng","sắp xếp","giá trị trùng"]
---

## Mục tiêu

- Tạo thứ hạng liên tiếp từ tập giá trị phân biệt.
- Nén và khôi phục từng giá trị qua bảng ánh xạ.
- Nhận biết thông tin về khoảng cách mà thứ hạng đã bỏ qua.

## Mỗi giá trị phân biệt có một hạng

Sắp xếp các giá trị phân biệt theo thứ tự tăng dần. Gán mỗi giá trị chỉ số của nó, bắt đầu từ 0. Khi cần mã của một giá trị, tra bảng ánh xạ. Khi cần lấy giá trị gốc từ mã, đọc phần tử ở chỉ số đó trong dãy đã sắp.

Với `x < y`, hạng của `x` nhỏ hơn hạng của `y`. Những giá trị bằng nhau có cùng hạng. Khoảng cách giữa hai hạng chỉ cho biết chênh lệch vị trí trong tập giá trị đã quan sát.

## Ví dụ theo dõi vị trí cảm biến

```python
vi_tri = [5000, -4, 12, 5000, 0]
gia_tri = sorted(set(vi_tri))
hang = {x: i for i, x in enumerate(gia_tri)}
nen = [hang[x] for x in vi_tri]
print(nen)  # → [3, 0, 2, 3, 1]
assert [gia_tri[i] for i in nen] == vi_tri
```

Dãy giải mã là `[-4, 0, 12, 5000]` và dãy nén là `[3, 0, 2, 3, 1]`. Muốn tra bằng mảng, bốn vị trí là đủ cho bốn giá trị khác nhau. Hạng 3 và 2 chỉ chênh một, còn giá trị gốc cách nhau 4988.

## Thực hành

1. Nén dãy `[90, 10, 90, 40]` theo quy ước của bài.
2. Giải mã `[0, 2, 2]` bằng bảng giá trị của câu 1.
3. Nếu thêm giá trị 5 rồi nén lại toàn bộ, hạng cũ của 40 có giữ nguyên không?

### Đáp án gợi ý

1. Bảng giải mã là `[10, 40, 90]`, kết quả `[2, 0, 2, 1]`.
2. `[10, 90, 90]`.
3. Hạng của 40 tăng từ 1 thành 2 vì 5 xuất hiện trước mọi giá trị cũ.

Xem [cheatsheet của bài](/cheatsheet/nen-toa-do-thu-hang-gia-tri/).
