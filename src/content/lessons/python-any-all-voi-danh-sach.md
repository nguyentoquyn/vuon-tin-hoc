---
title: "Python – Hỏi có mục nào hoặc mọi mục đều đạt bằng any và all"
summary: "Đọc biểu thức kiểm tra trên danh sách và xử lý trường hợp danh sách không có mục."
grades: [9]
topic: "Lập trình cơ bản bằng ngôn ngữ bậc cao"
keywords: ["lớp 9","Python","any","all","điều kiện","danh sách rỗng"]
---

## Mục tiêu

- Chuyển câu hỏi “có ít nhất một” và “mọi mục” sang mã Python.
- Dự đoán điểm dừng khi phép kiểm tra gặp câu trả lời quyết định.
- Xử lý danh sách rỗng theo yêu cầu bài toán.

## Hai câu hỏi cho một dãy

`any` trả `True` khi có ít nhất một phần tử đúng. `all` trả `True` khi mọi phần tử đều đúng. Có thể đưa trực tiếp một biểu thức sinh vào hai hàm. Với cách viết đó, `any` dừng khi gặp giá trị đúng và `all` dừng khi gặp giá trị sai.

Danh sách rỗng cho `any([]) == False` vì không tồn tại phần tử đúng. `all([]) == True` vì không có phần tử sai. Một quy tắc như “đã có mẫu đo và mọi mẫu đều hợp lệ” cần kiểm tra thêm rằng danh sách có phần tử.

## Ví dụ kiểm tra các mẫu nhiệt độ

```python
nhiet_do = [22, 28, 37]
co_canh_bao = any(t > 35 for t in nhiet_do)
lo_hop_le = bool(nhiet_do) and all(15 <= t <= 35 for t in nhiet_do)

print(co_canh_bao, lo_hop_le)
```

Kết quả là `True False`. Mẫu 37 làm bật cảnh báo và đồng thời làm lô không hợp lệ. Khi không có mẫu, cả hai biến trên đều nhận `False`.

## Thực hành

1. Với `[19, 24, 35]`, hai biến trong ví dụ có giá trị gì?
2. Viết phép kiểm tra “có số âm” trong danh sách `day`.
3. `any(x == 0 for x in [0, 7, 9])` cần kiểm tra bao nhiêu phần tử?

### Đáp án gợi ý

1. `co_canh_bao` là `False` vì 35 không lớn hơn 35. `lo_hop_le` là `True`.
2. `any(x < 0 for x in day)`.
3. Một phần tử. Kết quả đúng ngay từ giá trị 0.

Xem [cheatsheet của bài](/cheatsheet/python-any-all-voi-danh-sach/).
