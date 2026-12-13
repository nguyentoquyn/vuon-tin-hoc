---
title: "Duyệt lựa chọn và quay lui"
summary: "Liệt kê các lựa chọn bằng tìm kiếm có hệ thống, loại nhánh không thể đạt mục tiêu và hoàn tác khi thử xong."
grades: [11]
topic: "Chuyên đề lựa chọn Khoa học máy tính: duyệt và quay lui"
keywords: ["lớp 11", "duyệt", "quay lui", "đệ quy", "tìm kiếm có hệ thống"]
---

## Sau bài này

- Diễn tả được cách duyệt từng lựa chọn có hệ thống.
- Xác định trường hợp dừng và điều kiện loại nhánh.
- Giải thích vì sao trạng thái cần được hoàn tác khi quay lui.

## Thử lựa chọn rồi quay lại

Một cách giải bài toán tổ hợp là xây lời giải từng bước. Khi có nhiều lựa chọn, chương trình thử một lựa chọn, tiếp tục từ trạng thái mới, rồi quay lại để thử lựa chọn khác. Việc khôi phục trạng thái sau một nhánh gọi là **quay lui**.

Ví dụ: chọn một số các thẻ `[1, 2, 3, 4]` sao cho tổng bằng 5. Với mỗi thẻ, ta có hai lựa chọn: lấy hoặc bỏ. Vì mọi thẻ đều dương, có thể loại một nhánh khi tổng đã lớn hơn 5.

```python
def tim_cach(cac_the, muc_tieu):
    ket_qua = []

    def thu(i, tong, dang_chon):
        if tong == muc_tieu:
            ket_qua.append(dang_chon.copy())
            return
        if tong > muc_tieu or i == len(cac_the):
            return

        dang_chon.append(cac_the[i])
        thu(i + 1, tong + cac_the[i], dang_chon)
        dang_chon.pop()  # hoàn tác để thử nhánh bỏ thẻ
        thu(i + 1, tong, dang_chon)

    thu(0, 0, [])
    return ket_qua


assert tim_cach([1, 2, 3, 4], 5) == [[1, 4], [2, 3]]
```

Tham số `i` cho biết thẻ đang xét, `tong` là tổng hiện tại. Trường hợp `tong == muc_tieu` ghi một lời giải. Khi đã lấy thẻ, lời gọi tiếp theo xét thẻ kế tiếp. Lệnh `pop()` gỡ thẻ vừa thử trước khi xét nhánh không lấy nó; nếu quên bước hoàn tác, nhánh sau có thể dùng nhầm trạng thái của nhánh trước.

## Điều kiện loại nhánh phải có căn cứ

Điều kiện `tong > muc_tieu` chỉ an toàn vì ví dụ dùng các số dương và không được lấy lại thẻ đã xét. Nếu có số âm, tổng hiện tại lớn hơn mục tiêu chưa có nghĩa là không thể giảm xuống sau đó; khi ấy điều kiện loại nhánh này có thể làm mất lời giải.

Duyệt có thể cần xét rất nhiều tổ hợp. Điều kiện dừng, loại nhánh hợp lệ và tránh tạo cùng một lựa chọn nhiều lần giúp chương trình làm việc có kiểm soát.

## Thực hành và tự kiểm tra

Đổi mục tiêu thành 6 và dự đoán những cách chọn trước khi chạy. Sau đó thử bỏ `dang_chon.pop()` để xem kết quả có còn đúng không.

1. Hàm dừng khi nào?
2. Vì sao cần xét cả nhánh lấy và không lấy mỗi thẻ?
3. Có thể dùng điều kiện `tong > muc_tieu` nếu danh sách có số âm không?

### Đáp án gợi ý

1. Khi đã đạt mục tiêu, tổng vượt mục tiêu, hoặc đã xét hết thẻ.
2. Vì mỗi thẻ có thể thuộc hoặc không thuộc một tập con; cần xét đủ các khả năng.
3. Không thể dùng điều kiện đó một cách an toàn: số âm phía sau có thể làm tổng giảm.
