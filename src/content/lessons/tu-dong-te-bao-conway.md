---
title: "Mô phỏng tự động tế bào Conway"
summary: "Cập nhật lưới theo trạng thái hàng xóm và quy tắc sống/chết đồng thời."
grades: [12]
topic: "Chuyên đề lựa chọn Khoa học máy tính: mô phỏng"
keywords: ["lớp 12", "tự động tế bào", "Conway", "lưới", "mô phỏng"]
---

## Sau bài này

- Mô tả trạng thái ô và vùng lân cận trên lưới.
- Áp dụng quy tắc để tính thế hệ tiếp theo.
- Giải thích vì sao cần tạo lưới mới thay vì cập nhật từng ô tại chỗ.

## Quy tắc sống và chết

Trong **Game of Life** của Conway, mỗi ô sống hoặc chết. Một thế hệ mới được tính từ lưới cũ:

- Ô sống còn sống nếu có 2 hoặc 3 hàng xóm sống.
- Ô chết sống lại nếu có đúng 3 hàng xóm sống.
- Các trường hợp khác dẫn tới chết hoặc tiếp tục chết.

```python
def buoc_ke_tiep(luoi):
    if not luoi or not luoi[0]:
        return []
    cao, rong = len(luoi), len(luoi[0])
    moi = [["0"] * rong for _ in range(cao)]

    for r in range(cao):
        for c in range(rong):
            hang_xom = 0
            for dr in (-1, 0, 1):
                for dc in (-1, 0, 1):
                    if dr == 0 and dc == 0:
                        continue
                    rr, cc = r + dr, c + dc
                    if 0 <= rr < cao and 0 <= cc < rong:
                        hang_xom += luoi[rr][cc] == "1"

            song = (luoi[r][c] == "1" and hang_xom in (2, 3)) or (
                luoi[r][c] == "0" and hang_xom == 3
            )
            moi[r][c] = "1" if song else "0"
    return ["".join(hang) for hang in moi]


assert buoc_ke_tiep(["000", "111", "000"]) == ["010", "010", "010"]
```

Trong ví dụ, ba ô sống nằm ngang chuyển thành ba ô đứng. Mỗi ô mới phải được tính từ **cùng một thế hệ cũ**; nếu sửa lưới ngay khi đang duyệt, kết quả sẽ phụ thuộc thứ tự vòng lặp. Với lưới `h × w`, bước này tốn `O(h × w)` vì mỗi ô chỉ kiểm tra tối đa tám hàng xóm.

Ở rìa, đoạn mã xem ngoài lưới là ô chết. Một mô phỏng khác có thể dùng lưới quấn vòng; cần chọn và nêu rõ quy ước biên.

## Tự kiểm tra

1. Ô sống có 1 hàng xóm sống sẽ ra sao?
2. Vì sao không cập nhật trực tiếp vào lưới cũ?
3. Kết quả ở biên phụ thuộc giả định nào?

### Đáp án gợi ý

1. Chết ở thế hệ tiếp theo.
2. Vì những ô chưa tính sẽ đọc nhầm trạng thái vừa đổi, khiến thứ tự duyệt làm thay đổi kết quả.
3. Quy tắc cho các ô ngoài lưới, chẳng hạn xem là chết hay quấn vòng.
