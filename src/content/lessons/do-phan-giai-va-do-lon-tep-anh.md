---
title: "Độ phân giải, độ sâu màu và kích thước ảnh"
summary: "Ước lượng dung lượng ảnh từ số điểm ảnh và số bit dùng cho mỗi điểm."
grades: [9]
topic: "Dữ liệu ảnh số và dung lượng"
keywords: ["lớp 9", "độ phân giải", "bit màu", "dung lượng ảnh", "pixel"]
---

## Sau bài này

- Giải thích số bit dùng cho mỗi điểm ảnh tác động đến dữ liệu ảnh ra sao.
- Ước lượng dung lượng thô từ độ phân giải và độ sâu màu.
- Phân biệt dung lượng thô với dung lượng tệp sau khi nén.

## Từ độ sâu màu tới số byte

Ảnh raster là lưới điểm ảnh. Khi đã biết số điểm ảnh, **độ sâu màu** cho biết mỗi điểm dùng bao nhiêu bit để lưu màu. Ví dụ, ảnh `1200 × 800` có `960 000` điểm. Với 24 bit mỗi điểm, dữ liệu màu thô là `960 000 × 24 = 23 040 000` bit, tức `2 880 000` byte hay khoảng `2,88 MB` (1 MB = 1 000 000 byte).

Đây là ước lượng dữ liệu màu chưa nén, bỏ qua phần tiêu đề và dữ liệu phụ. Tệp thực tế có thể nhỏ hơn nhờ nén; định dạng còn có phần tiêu đề và đôi khi có kênh trong suốt. Tăng độ sâu màu có thể lưu nhiều sắc thái hơn nhưng cũng làm tăng dữ liệu. Bài lớp 6 đã giới thiệu cách nhân chiều rộng với chiều cao; ở đây ta dùng số điểm đó để tính dung lượng thô.

## Ví dụ

Ảnh `100 × 100` có 10 000 điểm ảnh. Với 24 bit mỗi điểm, dữ liệu thô là 240 000 bit, tức 30 000 byte. Tệp PNG hoặc JPEG thường có kích thước khác vì cách nén và nội dung ảnh khác nhau.

## Thực hành: so sánh hai ảnh

Ảnh A có kích thước `800 × 600`, ảnh B là `1600 × 1200`; cả hai dùng 24 bit mỗi điểm và chưa nén.

1. Mỗi ảnh có bao nhiêu điểm ảnh?
2. Dữ liệu màu thô của B gấp mấy lần A?
3. Có thể khẳng định tệp JPEG của B luôn đúng gấp bốn lần A không?

### Đáp án gợi ý

1. A có 480 000 điểm; B có 1 920 000 điểm.
2. B có gấp 4 lần điểm ảnh nên dữ liệu thô cũng gấp 4 lần.
3. Không. Nén JPEG phụ thuộc nội dung và mức nén nên kích thước tệp không nhất thiết theo đúng tỉ lệ đó.
