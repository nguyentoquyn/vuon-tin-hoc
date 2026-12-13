---
title: "Mã QR: dữ liệu nằm trong ô vuông"
summary: "Tìm hiểu lưới ô của mã QR mang thông tin ra sao và vì sao máy quét cần nhận ra mẫu định vị."
grades: [5]
topic: "Biểu diễn thông tin bằng mã hai chiều"
keywords: ["lớp 5", "mã QR", "mã hai chiều", "dữ liệu", "mẫu ô vuông", "máy quét"]
---

## Sau bài này

- Nêu được mã QR là một cách biểu diễn dữ liệu bằng một lưới ô vuông.
- Nhận ra các mẫu định vị giúp máy quét xác định vị trí và hướng của mã.
- Mô tả được các bước từ chụp mã đến khi đọc ra nội dung.

## Một tấm lưới có thể mang thông tin

Mã QR là một loại **mã vạch hai chiều**. Các ô sáng và tối được sắp xếp theo quy tắc để lưu dữ liệu, chẳng hạn một đoạn chữ ngắn. Ở lớp 3, em tra từng ký hiệu trong một bảng mã. QR cũng dùng quy tắc chung, nhưng máy quét đọc cả mẫu hai chiều; mỗi ô không tương ứng với một chữ cái riêng. Hình ảnh ô màu dùng để nhìn một bức tranh, còn QR là mẫu mà thiết bị đọc để lấy dữ liệu.

Ba mẫu vuông lớn ở ba góc thường giúp máy quét tìm vị trí, kích thước và hướng của mã. Các ô khác chứa dữ liệu cùng thông tin hỗ trợ việc đọc. Mã thường cần vùng trống quanh viền để máy quét phân biệt nó với hình bên cạnh. Một số mã có thể vẫn đọc được khi bị hỏng một phần nhờ thông tin dự phòng, nhưng không phải lúc nào cũng vậy.

## Ví dụ: thẻ sách giả định

Một thẻ trong hoạt động lớp có mã QR chứa dòng chữ `Ke sach A3`. Khi quét, thiết bị chụp hình mã, tìm các mẫu định vị, đọc lưới ô theo quy tắc QR rồi hiện dòng chữ đó. Ứng dụng có thể dùng nội dung vừa đọc để hiện sơ đồ kệ sách.

> Sơ đồ trong bài là mô tả ý tưởng, không phải mã QR thật để quét.

```text
+---------------------------------------------------+
| [MẪU ĐỊNH VỊ]   ... vùng chứa dữ liệu ... [MẪU ĐỊNH VỊ] |
|                                                   |
|        ... dữ liệu và thông tin hỗ trợ ...        |
|                                                   |
| [MẪU ĐỊNH VỊ]   ... vùng chứa dữ liệu ...         |
+---------------------------------------------------+
```

## Thực hành

Một bản in có mã QR bị nhòe và mất một mảng ô ở giữa. Hãy trả lời:

1. Ba mẫu định vị giúp máy quét làm việc gì?
2. Mã có chắc chắn đọc được nếu mất một mảng ô không? Giải thích.
3. QR khác bảng mã ký hiệu ở lớp 3 ở điểm nào?
4. Sắp xếp các bước theo thứ tự hợp lí: **hiện nội dung đã đọc**, **chụp hình mã**, **tìm mẫu định vị**, **đọc lưới theo quy tắc QR**.

### Đáp án gợi ý

1. Chúng giúp thiết bị tìm vị trí, kích thước và hướng của mã.
2. Không chắc. Một số mã có thông tin dự phòng để đọc khi hỏng nhẹ, nhưng mảng mất có thể quá lớn hoặc phần còn lại quá mờ.
3. Bảng mã lớp 3 tra từng ký hiệu theo bảng; QR đọc toàn bộ mẫu ô hai chiều theo quy tắc chung.
4. Chụp hình mã → tìm mẫu định vị → đọc lưới theo quy tắc QR → hiện nội dung đã đọc.
