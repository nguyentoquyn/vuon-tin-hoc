---
title: "Python – Duyệt danh sách từ cuối về đầu với reversed"
summary: "Duyệt ngược, tạo bản sao theo thứ tự ngược hoặc thay đổi thứ tự danh sách gốc tùy mục đích."
grades: [9]
topic: "Thứ tự duyệt dữ liệu trong Python"
keywords: ["lớp 9", "reversed", "reverse", "danh sách", "iterator"]
---

## Mục tiêu

- Duyệt danh sách theo thứ tự ngược mà vẫn giữ thứ tự lưu ban đầu.
- Tạo danh sách mới từ kết quả `reversed()`.
- Dự đoán giá trị trả về của `list.reverse()` và thứ tự sau lời gọi.

## Giải thích

`reversed(ds)` cho một đối tượng duyệt từ cuối về đầu. Bản thân danh sách `ds` giữ thứ tự cũ. Có thể đưa kết quả thẳng vào `for` hoặc gọi `list(reversed(ds))` nếu cần một danh sách mới.

Phương thức `ds.reverse()` đổi thứ tự phần tử trên chính `ds` và trả về `None`. Khi chọn thao tác, hãy xác định có cần dùng lại thứ tự gốc trong bước tiếp theo hay không.

## Ví dụ

Một danh sách giữ thứ tự lắp ráp. Khi tháo mô hình, nhóm đọc danh sách theo chiều ngược, rồi vẫn in được lịch lắp ban đầu.

```python
lap_rap = ["đế", "trụ", "khay"]
for chi_tiet in reversed(lap_rap):
    print(chi_tiet)
print(lap_rap)
```

Vòng lặp in `khay`, `trụ`, `đế`. Lần in cuối vẫn cho `['đế', 'trụ', 'khay']`.

## Luyện tập

1. Cho `ds = [4, 1, 7]`. `ban_sao = list(reversed(ds))` cho hai danh sách có thứ tự nào?
2. Sau `ket_qua = ds.reverse()` trên danh sách gốc của câu 1, `ket_qua` và `ds` là gì?

## Đáp án gợi ý

1. `ban_sao` là `[7, 1, 4]`. `ds` vẫn là `[4, 1, 7]`.
2. `ket_qua` là `None`. `ds` đã đổi thành `[7, 1, 4]`.

Xem [cheatsheet của bài](/cheatsheet/python-duyet-nguoc-voi-reversed/).
