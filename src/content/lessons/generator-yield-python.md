---
title: "Tạo dãy dữ liệu từng phần bằng generator"
summary: "Dùng yield để cung cấp từng giá trị khi cần thay vì lưu toàn bộ dãy trong bộ nhớ."
grades: [10]
topic: "Lập trình cơ bản"
keywords: ["lớp 10", "Python", "generator", "yield", "iterator"]
---

## Sau bài này

- Phân biệt danh sách đã tạo sẵn với dãy sinh từng phần.
- Viết hàm generator dùng `yield`.
- Nhận biết generator thường chỉ được duyệt một lần.

## Trả từng giá trị khi được hỏi

Một danh sách giữ sẵn mọi giá trị. **Generator** tạo và trả từng giá trị khi vòng lặp cần đến nó; từ khóa `yield` tạm dừng hàm và giữ trạng thái để tiếp tục ở lần yêu cầu sau.

```python
def cac_so_chan(n):
    for so in range(0, n + 1, 2):
        yield so


assert list(cac_so_chan(6)) == [0, 2, 4, 6]

gen = cac_so_chan(4)
assert next(gen) == 0
assert next(gen) == 2
```

`list(...)` duyệt hết generator và lưu kết quả thành danh sách. `next(gen)` yêu cầu giá trị kế tiếp. Sau khi generator kết thúc, không còn giá trị để đọc; muốn duyệt lại, hãy gọi hàm để tạo generator mới.

## Khi nào dùng?

- Dãy lớn hoặc được tạo theo yêu cầu: generator tránh giữ tất cả giá trị cùng lúc.
- Cần nhiều lần duyệt hoặc lấy phần tử theo chỉ số: danh sách có thể tiện hơn.
- Generator vẫn cần bộ nhớ cho biến và trạng thái hiện tại; nó không làm thuật toán tự động nhanh hơn.

## Tự kiểm tra

1. Lệnh `yield so` làm gì?
2. Vì sao `next(gen)` gọi lần nữa sau khi generator cạn sẽ không trả phần tử đầu lại?
3. Muốn duyệt lại dãy, cần làm gì?

### Đáp án gợi ý

1. Tạm trả giá trị hiện tại rồi giữ trạng thái hàm để tiếp tục sau.
2. Generator là một lượt duyệt đang tiến dần và đã ở trạng thái kết thúc.
3. Gọi lại hàm generator để tạo một generator mới.
