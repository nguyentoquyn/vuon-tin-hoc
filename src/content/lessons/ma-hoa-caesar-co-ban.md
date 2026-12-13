---
title: "Mã hóa Caesar để học phép chia dư"
summary: "Dịch các chữ cái trong bảng A–Z bằng độ lệch cố định và dùng phép chia dư để quay vòng."
grades: [9]
topic: "Giải bài toán bằng máy tính"
keywords: ["lớp 9", "mã hóa Caesar", "ký tự", "phép chia dư", "Python", "thuật toán"]
---

## Sau bài này

- Mô tả được cách dịch mỗi chữ cái theo một độ lệch.
- Dùng phép chia dư để quay từ Z trở lại A.
- Giải thích vì sao Caesar chỉ phù hợp để học thuật toán, không bảo vệ thông tin thật.

## Dịch vị trí trong bảng chữ cái

Trong bảng A–Z, mỗi chữ có vị trí từ 0 đến 25. Mã hóa dịch vị trí thêm `k`, rồi dùng phần dư khi chia cho 26:

```text
vị_trí_mới = (vị_trí_cũ + k) mod 26
```

Với độ lệch `3`, `A → D`, `B → E`, ..., `X → A`, `Y → B`, `Z → C`. Phép chia dư tạo vòng quay về đầu bảng.

```python
def ma_hoa_caesar(chuoi, do_lech):
    ket_qua = []
    do_lech %= 26
    for ky_tu in chuoi:
        if "A" <= ky_tu <= "Z":
            vi_tri = ord(ky_tu) - ord("A")
            moi = (vi_tri + do_lech) % 26
            ket_qua.append(chr(moi + ord("A")))
        else:
            ket_qua.append(ky_tu)
    return "".join(ket_qua)


assert ma_hoa_caesar("XYZ", 3) == "ABC"
assert ma_hoa_caesar("HELLO!", 3) == "KHOOR!"
assert ma_hoa_caesar("ABC", -1) == "ZAB"
```

Ví dụ chỉ xử lý chữ hoa tiếng Anh A–Z; dấu cách, dấu câu và ký tự ngoài bảng giữ nguyên. Muốn hỗ trợ chữ thường hoặc tiếng Việt phải định nghĩa rõ bảng ký tự và quy tắc dấu.

## Giải mã

Giải mã dùng độ lệch ngược lại. Nếu mã hóa với `3`, giải mã với `-3`:

```python
ma_giai = ma_hoa_caesar("KHOOR!", -3)
assert ma_giai == "HELLO!"
```

## Giới hạn quan trọng

Caesar có rất ít độ lệch có thể thử, nên người khác có thể đoán hoặc kiểm tra hết. Đây là bài học về ký tự, vòng lặp và phép chia dư; không dùng để bảo vệ mật khẩu, tin nhắn riêng tư hay dữ liệu thật.

## Thực hành và tự kiểm tra

Mã hóa `TIN HOC` với độ lệch `2`. Sau đó giải mã kết quả bằng độ lệch `-2`.

1. `Z` được dịch thêm 2 thành gì?
2. Phép `% 26` có tác dụng gì?
3. Caesar có an toàn để gửi dữ liệu bí mật không?

### Đáp án gợi ý

1. `B`.
2. Đưa vị trí trở lại trong phạm vi 0–25 sau khi vượt cuối bảng.
3. Không; chỉ dùng để học khái niệm mã hóa đơn giản.
