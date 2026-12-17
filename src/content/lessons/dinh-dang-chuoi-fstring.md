---
title: "Định dạng chuỗi bằng f-string"
summary: "Chèn giá trị vào câu chữ và điều khiển cách hiển thị số bằng f-string."
grades: [10]
topic: "Lập trình cơ bản bằng ngôn ngữ bậc cao"
keywords: ["lớp 10", "Python", "chuỗi", "f-string", "định dạng số"]
---

## Sau bài này

- Chèn biểu thức và biến vào chuỗi bằng f-string.
- Định dạng số thập phân, phần trăm và số có độ rộng cố định.
- In dấu ngoặc nhọn khi chúng là nội dung văn bản.

## Chèn giá trị vào câu

Đặt chữ `f` trước dấu nháy. Biểu thức trong cặp ngoặc nhọn được tính rồi chuyển thành chữ:

```python
ten = "Lan"
diem = 8.5
cau = f"{ten} đạt {diem} điểm"
assert cau == "Lan đạt 8.5 điểm"
```

Có thể đặt phép tính trong ngoặc nhọn, nhưng với chương trình lớn nên tính trước để dòng hiển thị dễ đọc.

## Điều khiển cách hiển thị số

Sau dấu hai chấm trong ngoặc nhọn là mã định dạng:

```python
diem = 8.567
print(f"Điểm: {diem:.1f}")       # → Điểm: 8.6
print(f"Mã: {42:04d}")           # → Mã: 0042
ti_le = 0.875
print(f"Hoàn thành: {ti_le:.0%}")  # → Hoàn thành: 88%
```

`.1f` giữ một chữ số sau dấu thập phân. `04d` thêm số 0 ở đầu cho đủ ít nhất bốn chữ số. `.0%` nhân giá trị với 100, làm tròn đến số nguyên rồi thêm dấu phần trăm.

## Ngoặc nhọn là văn bản

Muốn hiện dấu ngoặc nhọn thay vì bắt đầu biểu thức, viết đôi chúng:

```python
print(f"Trong Python, viết {{ten_bien}} để minh họa biến")  # → Trong Python, viết {ten_bien} để minh họa biến
```

F-string rất hữu ích khi trình bày kết quả cho người học. Hãy chọn số chữ số phù hợp với ý nghĩa dữ liệu, không làm tròn quá mức cần thiết.

## Thực hành và tự kiểm tra

In câu báo cáo với tên môn, điểm `7.25` hiển thị một chữ số thập phân và tỉ lệ `0.6` hiển thị phần trăm nguyên.

1. Với `f"{n:.2f}"`, có bao nhiêu chữ số sau dấu thập phân?
2. Muốn in nguyên văn `{x}` thì viết thế nào trong f-string?
3. `:.0%` hiển thị `0.6` thành gì?

### Đáp án gợi ý

```python
mon = "Tin học"
print(f"{mon}: {7.25:.1f} điểm, đạt {0.6:.0%}")  # → Tin học: 7.2 điểm, đạt 60%
```

Vì `7.25` nằm đúng giữa `7.2` và `7.3`, Python chọn kết quả có chữ số cuối chẵn. Tương tự, `87.5%` ở ví dụ trước được làm tròn thành `88%`.

1. Hai chữ số.
2. `{{x}}`.
3. `60%`.

