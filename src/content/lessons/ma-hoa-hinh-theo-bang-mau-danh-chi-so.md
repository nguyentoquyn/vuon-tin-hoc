---
title: "Lưu màu điểm ảnh bằng chỉ số tra bảng"
summary: "Dùng một bảng màu và lưới chỉ số để biểu diễn ảnh có ít màu."
grades: [6]
topic: "Ảnh có bảng màu"
keywords: ["lớp 6","bảng màu","chỉ số màu","điểm ảnh"]
---

## Sau bài này

- Đọc được màu của một ô từ chỉ số và bảng màu đi kèm.
- Dự đoán những ô đổi màu khi chỉnh một mục của bảng màu.

## Mỗi ô ghi vị trí màu trong bảng

Ta có thể lưu một bảng các màu dùng trong ảnh. Thay vì ghi đầy đủ màu ở từng ô, lưới lưu số chỉ đến một mục trong bảng. Với bốn mục, chỉ số từ 0 đến 3 có thể ghi bằng hai bit cho mỗi ô. Bảng màu được lưu riêng và cũng cần chỗ.

Hai ảnh có lưới chỉ số giống nhau có thể hiện ra với màu khác nhau nếu dùng hai bảng màu. Đổi màu ở một mục sẽ ảnh hưởng đến mọi vị trí mang chỉ số của mục đó.

## Ví dụ

Bảng màu ghi `0 = trắng`, `1 = xanh lá`, `2 = nâu`. Dòng `0 2 1 2` hiện lần lượt trắng, nâu, xanh lá, nâu. Nếu cập nhật mục 2 thành đen, ô 2 và 4 của dòng đó đổi sang đen.

## Luyện tập

1. Với bảng màu trên, đọc dòng `1 0 2 1`.
2. Hãy đổi tất cả ô xanh lá sang xanh dương bằng một thao tác trên bảng màu. Lưới chỉ số có thay đổi không?

### Đáp án gợi ý

1. Dòng có xanh lá, trắng, nâu, xanh lá.
2. Đổi mục 1 từ xanh lá thành xanh dương. Lưới chỉ số giữ nguyên.

Xem [cheatsheet Ảnh có bảng màu](/cheatsheet/ma-hoa-hinh-theo-bang-mau-danh-chi-so/).
