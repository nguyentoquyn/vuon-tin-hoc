---
title: "Tra nhanh – Mã Huffman"
summary: "Ghép hai tần suất nhỏ nhất để tạo bộ mã tiền tố ngắn cho ký hiệu thường gặp."
grades: [11]
topic: "Mã hoá và nén dữ liệu"
keywords: ["lớp 11", "Huffman", "mã tiền tố", "nén"]
lesson: "nen-du-lieu-huffman"
---

## Quy trình

1. Tạo một lá cho mỗi ký hiệu, gắn tần suất.
2. Lấy hai nút tần suất nhỏ nhất, ghép thành cha có tổng tần suất.
3. Lặp đến khi còn một gốc.
4. Gán cạnh `0` và `1`, đọc đường từ gốc tới lá để lấy mã.

Mã tiền tố không là tiền tố của mã khác nên giải mã từ trái sang phải không mơ hồ. Tần suất bằng nhau có thể sinh các bộ mã khác nhau nhưng cùng chi phí.
Nếu chỉ có một ký hiệu, dùng mã `0` để ký hiệu đó vẫn có mã không rỗng.

Ôn [bài Nén dữ liệu bằng mã Huffman](/bai-hoc/nen-du-lieu-huffman/).
