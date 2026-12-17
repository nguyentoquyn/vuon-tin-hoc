---
title: "Python – Tạo danh sách bằng list comprehension"
summary: "Viết gọn phép biến đổi và lọc dữ liệu thành danh sách mới mà vẫn đọc được luồng xử lý."
grades: [10]
topic: "Lập trình cơ bản bằng ngôn ngữ bậc cao"
keywords: ["lớp 10", "Python", "list comprehension", "danh sách", "lọc dữ liệu"]
---

## Sau bài này

- Đọc được cấu trúc cơ bản của list comprehension.
- Chuyển một vòng lặp tạo danh sách đơn giản thành comprehension.
- Biết khi nào nên quay lại dùng vòng lặp nhiều dòng.

## Biến đổi từng phần tử

List comprehension tạo danh sách mới từ một iterable như danh sách hoặc `range`. Cấu trúc cơ bản là:

```text
[biểu_thức_mới for biến in dữ_liệu]
```

Ví dụ, bình phương từng số từ 1 đến 4:

```python
binh_phuong = [n * n for n in range(1, 5)]
assert binh_phuong == [1, 4, 9, 16]
```

Đọc từ trái sang phải: lấy từng `n`, tính `n * n`, rồi đưa kết quả vào danh sách mới. Cách viết tương đương bằng vòng lặp thường là:

```python
binh_phuong = []
for n in range(1, 5):
    binh_phuong.append(n * n)
```

## Lọc trước khi thêm

Có thể đặt điều kiện ở cuối để chỉ nhận những phần tử phù hợp:

```python
binh_phuong_chan = [n * n for n in range(1, 8) if n % 2 == 0]
assert binh_phuong_chan == [4, 16, 36]
```

Mỗi số được kiểm tra; chỉ số chẵn mới được bình phương và thêm vào kết quả. Cấu trúc là `[biểu_thức for biến in dữ_liệu if điều_kiện]`.

## Giữ mã dễ đọc

Comprehension phù hợp khi phép biến đổi ngắn, điều kiện rõ và kết quả là một danh sách. Nếu cần nhiều nhánh, nhiều bước cập nhật hoặc tên tạm, vòng lặp thường dễ hiểu hơn. Tránh lồng nhiều comprehension chỉ để tiết kiệm dòng.

## Thực hành và tự kiểm tra

Dùng comprehension để tạo danh sách các số lẻ từ 1 đến 9, rồi tạo danh sách bình phương của chúng.

1. Phần `if` trong comprehension có tác dụng gì?
2. Với `range(1, 5)`, số 5 có được xét không?
3. Nêu một trường hợp nên dùng vòng lặp nhiều dòng.

### Đáp án gợi ý

1. Lọc phần tử; chỉ phần tử thỏa điều kiện mới được thêm.
2. Không; điểm dừng của `range` không nằm trong dãy.
3. Khi cần nhiều bước, nhiều nhánh hoặc mã ngắn gọn trở nên khó đọc.

