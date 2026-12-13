---
title: "Chuỗi và danh sách trong Python"
summary: "Truy cập phần tử theo chỉ số, cắt chuỗi và duyệt danh sách mà không vượt phạm vi."
grades: [10]
topic: "Lập trình cơ bản bằng ngôn ngữ bậc cao"
keywords: ["lớp 10", "Python", "chuỗi", "list", "chỉ số", "vòng lặp"]
---

## Sau bài này

- Lấy một ký tự hoặc phần tử danh sách bằng chỉ số bắt đầu từ 0.
- Dùng lát cắt để lấy một đoạn chuỗi.
- Duyệt các giá trị mà không tự tạo chỉ số ngoài phạm vi.

## Chuỗi là dãy ký tự

Chuỗi (`str`) lưu văn bản. Chỉ số của phần tử đầu tiên là `0`; chỉ số `-1` chỉ phần tử cuối. Lát cắt `bat_dau:ket_thuc` lấy từ vị trí bắt đầu tới ngay trước vị trí kết thúc.

```python
ten = "Lan"
assert ten[0] == "L"
assert ten[1:3] == "an"
assert ten[-1] == "n"
```

Chuỗi trong Python không đổi tại chỗ. Muốn tạo nội dung khác, ta gán kết quả mới:

```python
loi_chao = "Xin chào, " + ten
assert loi_chao == "Xin chào, Lan"
```

## Danh sách chứa nhiều phần tử

Danh sách (`list`) giữ một dãy giá trị có thứ tự và có thể thay đổi. Dùng `append` để thêm phần tử cuối; có thể duyệt trực tiếp từng giá trị:

```python
diem = [7, 9, 8]
diem.append(10)
assert diem[-1] == 10

tong = 0
for gia_tri in diem:
    tong += gia_tri
assert tong == 34
```

Nếu cần cả chỉ số lẫn giá trị, dùng `enumerate(diem)`. Truy cập `diem[4]` khi danh sách chỉ có bốn phần tử sẽ gây `IndexError`; hãy kiểm tra độ dài hoặc duyệt trực tiếp thay vì đoán chỉ số.

## Chọn cách truy cập

- Dùng `ds[i]` khi cần phần tử ở một vị trí đã biết.
- Dùng `for gia_tri in ds` khi cần xử lý lần lượt từng giá trị.
- Dùng `ds[a:b]` khi cần một đoạn; chỉ số `b` không thuộc kết quả.

## Thực hành và tự kiểm tra

Với `mon = ["Toán", "Tin", "Văn"]`, lấy môn đầu, môn cuối và hai môn đầu bằng lát cắt. Sau đó duyệt danh sách, in mỗi môn một dòng.

1. `"Máy tính"[0]` là ký tự nào?
2. `"abcdef"[1:4]` cho kết quả gì?
3. Vì sao `for mon_hoc in mon` an toàn hơn tự đoán chỉ số cuối?

### Đáp án gợi ý

1. `"M"`.
2. `"bcd"`; vị trí `4` bị loại khỏi lát cắt.
3. Vòng lặp dừng theo số phần tử thật trong danh sách, không truy cập vượt phạm vi.
