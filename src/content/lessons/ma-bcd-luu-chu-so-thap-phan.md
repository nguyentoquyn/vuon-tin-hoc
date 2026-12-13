---
title: "Lưu từng chữ số thập phân bằng mã BCD"
summary: "Ghép nhóm bốn bit theo từng chữ số và đọc các nhóm hợp lệ trong mã BCD 8421."
grades: [9]
topic: "Biểu diễn chữ số bằng bit"
keywords: ["lớp 9", "BCD", "8421", "chữ số thập phân", "nibble"]
---

## Mục tiêu

- Mã hóa từng chữ số từ 0 đến 9 trong một nhóm bốn bit.
- Đọc một dãy BCD theo thứ tự nhóm.
- Phát hiện nhóm bit nằm ngoài miền 0 đến 9.

## Giải thích

Trong mã BCD 8421, mỗi chữ số thập phân chiếm bốn bit. Bốn bit có trọng số `8, 4, 2, 1`, nên các mẫu hợp lệ chạy từ `0000` cho 0 tới `1001` cho 9. Sáu mẫu từ `1010` tới `1111` nằm ngoài bảng chữ số.

Thiết bị hiển thị số có thể dùng một nhóm riêng cho từng vị trí. Nếu bản ghi quy định luôn có ba chữ số, mã cho `007` giữ đủ hai nhóm `0000` ở đầu. Phải biết định dạng trước khi đọc vì cùng một dãy bit có thể được giải nghĩa theo các quy tắc khác nhau.

## Ví dụ

Bộ đếm đang hiển thị `59`. Hai nhóm BCD là `0101 1001`, vì nhóm đầu mã hóa 5 và nhóm sau mã hóa 9. Nếu đọc cả tám bit như một số nhị phân không dấu, ta được `64 + 16 + 8 + 1 = 89`. Bảng mô tả dữ liệu cho biết cách đọc đúng là BCD.

## Luyện tập

1. Viết ba nhóm BCD cho bộ đếm hiển thị `206`.
2. Giải mã `1000 0011`. Nhóm cuối trong `0011 1011` có hợp lệ không?

## Đáp án gợi ý

1. `0010 0000 0110`.
2. `1000 0011` cho `83`. Nhóm `1011` có giá trị 11 và nằm ngoài bảng chữ số BCD.

Xem [cheatsheet của bài](/cheatsheet/ma-bcd-luu-chu-so-thap-phan/).
