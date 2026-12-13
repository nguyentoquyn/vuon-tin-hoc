---
title: "Bảng băm và cách xử lý va chạm"
summary: "Ánh xạ khóa vào các ngăn và tìm đúng khóa khi nhiều giá trị rơi vào cùng một ngăn."
grades: [11]
topic: "Chuyên đề lựa chọn Khoa học máy tính: cấu trúc dữ liệu"
keywords: ["lớp 11", "bảng băm", "hash table", "va chạm", "từ điển"]
---

## Sau bài này

- Giải thích cách hàm băm chọn vị trí lưu.
- Mô tả va chạm khi hai khóa cùng ánh xạ vào một ngăn.
- Dùng danh sách tại mỗi ngăn để lưu các cặp khóa–giá trị.

## Hàm băm chọn ngăn

Bảng băm biến khóa thành một chỉ số trong mảng ngăn. Để minh họa, có thể cộng mã ký tự rồi lấy phần dư cho số ngăn. Đây chỉ là hàm đơn giản để học cách hoạt động, không phải hàm băm an toàn.

```python
def chi_so_bam(khoa, so_ngan):
    return sum(ord(ch) for ch in khoa) % so_ngan


def chen(bang, khoa, gia_tri):
    ngan = bang[chi_so_bam(khoa, len(bang))]
    for i, (khoa_cu, _) in enumerate(ngan):
        if khoa_cu == khoa:
            ngan[i] = (khoa, gia_tri)
            return
    ngan.append((khoa, gia_tri))


def lay(bang, khoa):
    ngan = bang[chi_so_bam(khoa, len(bang))]
    for khoa_cu, gia_tri in ngan:
        if khoa_cu == khoa:
            return gia_tri
    return None


bang = [[] for _ in range(5)]
chen(bang, "an", 12)
chen(bang, "na", 18)  # Cùng tổng mã ký tự nên va chạm.
assert lay(bang, "an") == 12
assert lay(bang, "na") == 18
```

Hai khóa có thể vào cùng một ngăn. Với cách **nối chuỗi**, ngăn lưu một danh sách các cặp. Khi tìm, ta phải so sánh lại khóa thật; không được cho rằng cùng ngăn nghĩa là cùng khóa.

## Đổi lấy tra cứu nhanh

Bảng băm thường hỗ trợ tra cứu nhanh khi hàm phân bố khóa hợp lý. Nếu nhiều khóa dồn vào một ngăn, việc tìm trong danh sách dài sẽ chậm hơn. Khi số mục tăng, bảng có thể cần mở rộng và phân bố lại các ngăn.

Python có `dict` và `set` để dùng bảng băm ở mức trừu tượng; chương trình thông thường nên dùng các cấu trúc sẵn có thay vì tự cài. Hàm `hash()` của Python có thể được ngẫu nhiên hóa giữa các lần chạy, nên không dùng giá trị đó làm mã lưu trữ cố định.

## Tự kiểm tra

1. Va chạm xảy ra khi nào?
2. Sau khi lấy ngăn từ hàm băm, vì sao còn cần so sánh khóa?
3. Hàm minh họa trong bài có phù hợp để bảo vệ mật khẩu không?

### Đáp án gợi ý

1. Khi hai khóa khác nhau cho cùng chỉ số ngăn.
2. Vì nhiều khóa có thể ở cùng một ngăn.
3. Không; đây chỉ là hàm minh họa, không phải hàm bảo mật.
