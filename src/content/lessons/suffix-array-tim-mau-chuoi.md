---
title: "Tìm mẫu bằng mảng hậu tố (Suffix Array)"
summary: "Sắp xếp vị trí bắt đầu của mọi hậu tố để tìm mẫu bằng tìm kiếm nhị phân."
grades: [12]
topic: "Cấu trúc chỉ mục cho tìm kiếm chuỗi"
keywords: ["lớp 12", "suffix array", "hậu tố", "tìm kiếm chuỗi", "chỉ mục"]
---

## Mục tiêu

- Tạo danh sách vị trí bắt đầu của các hậu tố trong một chuỗi.
- Sắp xếp các vị trí theo thứ tự từ điển của phần đuôi tương ứng.
- Dùng tìm kiếm nhị phân để tìm vị trí có hậu tố bắt đầu bằng mẫu.

## Chỉ mục các đuôi của văn bản

Hậu tố tại vị trí i là phần chuỗi từ i tới cuối. Suffix array lưu các chỉ số bắt đầu của hậu tố theo thứ tự từ điển, thay vì phải sao chép toàn bộ các chuỗi. Vì thứ tự đã sắp xếp, ta so mẫu với hậu tố giữa để thu hẹp vùng tìm kiếm.

Để tìm mọi lần xuất hiện của mẫu, có thể tìm cận trái và cận phải của các hậu tố bắt đầu bằng mẫu. So sánh chỉ cần dừng khi đã hết ký tự mẫu; hậu tố dài hơn vẫn có thể khớp phần đầu. Tạo suffix array tốn công tiền xử lý, nên nó hữu ích khi tra nhiều mẫu trên cùng văn bản.

## Ví dụ

Văn bản banana có các hậu tố: banana, anana, nana, ana, na, a. Mảng vị trí theo thứ tự là [5, 3, 1, 0, 4, 2]. Mẫu ana khớp hậu tố ở vị trí 1 và 3, nên xuất hiện tại hai vị trí đó trong văn bản gốc.

## Luyện tập

1. Với chuỗi aba, liệt kê vị trí của các hậu tố theo thứ tự từ điển.
2. Tại sao sau khi sắp xếp suffix array, tìm mẫu có thể dùng tìm kiếm nhị phân?

## Đáp án gợi ý

1. Hậu tố là aba, ba, a; thứ tự là a (vị trí 2), aba (0), ba (1), nên mảng là [2, 0, 1].
2. Các hậu tố có thứ tự từ điển; so mẫu với hậu tố giữa cho biết cần tìm ở nửa trái hay nửa phải.

Xem [cheatsheet của bài](/cheatsheet/suffix-array-tim-mau-chuoi/).
