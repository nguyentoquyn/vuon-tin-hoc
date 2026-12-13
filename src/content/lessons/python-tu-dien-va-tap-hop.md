---
title: "Từ điển và tập hợp trong Python"
summary: "Tra giá trị theo khóa trong dict và lưu các phần tử không trùng nhau bằng set."
grades: [10]
topic: "Lập trình cơ bản bằng ngôn ngữ bậc cao"
keywords: ["lớp 10", "Python", "dict", "set", "khóa", "tập hợp"]
---

## Sau bài này

- Dùng từ điển để ghép khóa với giá trị.
- Thêm hoặc cập nhật một mục bằng khóa.
- Dùng tập hợp để lưu các giá trị duy nhất và kiểm tra phần tử có thuộc tập hay không.

## Từ điển: tra theo khóa

Danh sách thường lấy phần tử theo vị trí; **từ điển** (`dict`) lấy giá trị qua khóa có tên. Ví dụ, tên thành viên là khóa và điểm là giá trị:

```python
diem = {"An": 8, "Bình": 9}
assert diem["An"] == 8

diem["An"] = 10       # cập nhật khóa đã có
diem["Chi"] = 7        # thêm khóa mới
assert diem.get("Dũng") is None
assert "Chi" in diem
```

Mỗi khóa trong cùng một từ điển là duy nhất; gán lại khóa có sẵn sẽ thay giá trị cũ. `get()` hữu ích khi khóa có thể chưa có, vì `diem["Dũng"]` sẽ báo `KeyError` nếu thiếu.

## Tập hợp: không lưu phần tử lặp

**Tập hợp** (`set`) lưu các giá trị duy nhất. Thứ tự duyệt không được dùng như vị trí cố định:

```python
nhan_tu = {"hình", "văn bản", "hình"}
assert len(nhan_tu) == 2
assert "văn bản" in nhan_tu

nhan_tu.add("âm thanh")
nhan_tu.discard("không có")
```

Tập hợp phù hợp để loại trùng hoặc kiểm tra đã gặp giá trị chưa. Nếu cần giữ thứ tự, hãy dùng danh sách; nếu cần tra thông tin gắn với mã, hãy cân nhắc từ điển.

## Chọn cấu trúc theo câu hỏi

- “Giá trị ở vị trí thứ mấy?” → danh sách.
- “Điểm của An là bao nhiêu?” → từ điển với khóa `"An"`.
- “Nhãn nào đã xuất hiện, bỏ lặp?” → tập hợp.

## Thực hành và tự kiểm tra

Tạo từ điển lưu số sách của ba mã giả `TV01`, `TV02`, `TV03`. Cập nhật số sách của `TV02`, rồi tạo tập hợp các thể loại đã có. Không dùng thông tin cá nhân thật.

1. Từ điển tra giá trị theo gì?
2. Gán giá trị mới vào khóa đã tồn tại làm gì?
3. Có thể dùng chỉ số `0` để lấy phần tử đầu của `set` không?

### Đáp án gợi ý

1. Theo khóa.
2. Cập nhật giá trị của khóa đó.
3. Không; tập hợp không cung cấp thứ tự vị trí cố định như danh sách.
