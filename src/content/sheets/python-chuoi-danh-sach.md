---
title: "Tra nhanh – Chuỗi và danh sách Python"
summary: "Nhớ chỉ số, lát cắt, phần tử cuối và cách duyệt chuỗi hoặc danh sách."
grades: [10]
topic: "Lập trình cơ bản bằng ngôn ngữ bậc cao"
keywords: ["lớp 10", "Python", "chuỗi", "list", "chỉ số", "lát cắt"]
lesson: "python-chuoi-va-danh-sach"
---

## Chỉ số và lát cắt

```python
ten = "Lan"
diem = [7, 9, 8]

ten[0]       # "L"
ten[1:3]     # "an"; vị trí 3 không lấy
diem[0]      # 7
diem[-1]     # 8, phần tử cuối
```

Chỉ số bắt đầu từ `0`. Truy cập chỉ số không tồn tại gây `IndexError`.

## Thêm và duyệt

```python
diem.append(10)
for gia_tri in diem:
    print(gia_tri)
```

- Chuỗi (`str`) lưu văn bản và không đổi tại chỗ.
- Danh sách (`list`) lưu dãy có thứ tự và có thể thay đổi.
- Dùng `enumerate(diem)` nếu cần cả chỉ số lẫn giá trị.

Ôn [bài Chuỗi và danh sách trong Python](/bai-hoc/python-chuoi-va-danh-sach/).
