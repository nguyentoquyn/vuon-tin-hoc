---
title: "Tham chiếu và sao chép danh sách"
summary: "Phân biệt hai tên cùng trỏ đến một danh sách với một bản sao độc lập."
grades: [10]
topic: "Lập trình cơ bản bằng ngôn ngữ bậc cao"
keywords: ["lớp 10", "Python", "danh sách", "tham chiếu", "sao chép", "shallow copy"]
---

## Sau bài này

- Giải thích được vì sao thay đổi qua một tên có thể ảnh hưởng tên khác.
- Tạo bản sao nông của danh sách một chiều bằng `.copy()`.
- Nhận ra giới hạn của bản sao nông khi danh sách chứa danh sách con.

## Hai tên, một danh sách

Phép gán không tự tạo bản sao cho danh sách. Nếu gán một danh sách sang tên khác, cả hai tên cùng tham chiếu đến một đối tượng:

```python
diem_a = [7, 8]
diem_b = diem_a
diem_b[0] = 10
assert diem_a == [10, 8]
```

Ta sửa phần tử qua `diem_b`, nhưng nhìn qua `diem_a` cũng thấy thay đổi vì đó vẫn là cùng danh sách.

## Tạo bản sao nông

Dùng `.copy()`, `list(ds)` hoặc lát cắt `ds[:]` để tạo một danh sách ngoài mới. Với danh sách chỉ chứa số hoặc chuỗi bất biến, việc sửa phần tử của bản sao không sửa danh sách gốc:

```python
diem_goc = [7, 8]
ban_sao = diem_goc.copy()
ban_sao[0] = 10
assert diem_goc == [7, 8]
assert ban_sao == [10, 8]
```

Đây là **bản sao nông**: các phần tử cấp ngoài được sao chép tham chiếu. Nếu phần tử là một danh sách con, hai danh sách ngoài vẫn cùng trỏ đến danh sách con đó:

```python
lop = [["An", 8], ["Bình", 9]]
ban_sao = lop.copy()
ban_sao[0][1] = 10
assert lop[0][1] == 10
```

Vì vậy, hãy cân nhắc cấu trúc dữ liệu trước khi sao chép. Nếu cần bản sao tách biệt cả các danh sách lồng bên trong, có thể dùng `copy.deepcopy` sau khi tìm hiểu rõ chi phí và dữ liệu cần sao chép.

## Thực hành và tự kiểm tra

Tạo danh sách ba môn học. Gán nó sang tên thứ hai rồi thêm một môn qua tên thứ hai. Sau đó thử lại với `.copy()`.

1. Vì sao danh sách ban đầu đổi sau phép gán `b = a`?
2. `.copy()` tạo bản sao sâu hay nông?
3. Nếu sửa một danh sách con bên trong bản sao nông thì danh sách gốc có thể đổi không?

### Đáp án gợi ý

1. Hai tên cùng tham chiếu một danh sách.
2. Bản sao nông; danh sách ngoài mới nhưng phần tử lồng nhau chưa được sao chép đệ quy.
3. Có, nếu hai danh sách ngoài cùng tham chiếu một danh sách con.

