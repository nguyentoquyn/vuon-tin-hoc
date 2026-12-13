---
title: "Biểu diễn số âm bằng một bit dấu"
summary: "Dùng bit đầu để đánh dấu dương hoặc âm trong một quy ước nhị phân minh họa."
grades: [7]
topic: "Biểu diễn số có dấu trong dữ liệu số"
keywords: ["lớp 7", "bit dấu", "số âm", "nhị phân", "biểu diễn"]
---

## Sau bài này

- Đọc được quy ước dùng bit đầu làm dấu cho số có dấu.
- Biểu diễn và giải mã số nhỏ trong dạng dấu và độ lớn.
- Nêu giới hạn của quy ước minh họa khi biểu diễn số 0.

## Một bit cho biết dấu, các bit còn lại ghi độ lớn

Để minh họa cách đưa số âm vào một chuỗi bit, ta dành bit đầu cho dấu: 0 nghĩa là không âm, 1 nghĩa là âm. Các bit còn lại biểu diễn độ lớn của số. Quy ước này gọi là dạng **dấu và độ lớn**.

Trong ví dụ 4 bit, có 1 bit dấu và 3 bit độ lớn. Ta có thể biểu diễn từ −7 đến +7. Các bit độ lớn là dạng nhị phân thông thường: 101 nghĩa là 5. Vì vậy 0101 biểu diễn +5, còn 1101 biểu diễn −5.

Đây là mô hình học tập để hiểu bit dấu, không phải lời khẳng định về cách mọi thiết bị lưu số âm. Quy ước này còn có hai mẫu cho số 0: 0000 và 1000; đó là một hạn chế. Máy tính hiện đại thường dùng một quy ước khác để tránh hai số 0.

## Ví dụ: đọc 1010

Bit dấu là 1 nên số âm. Ba bit còn lại là 010, tức 2. Theo quy ước dấu và độ lớn, 1010 là −2.

## Luyện tập

1. Viết 4 bit biểu diễn +3 và −3 theo quy ước trên.
2. Đọc 1110.
3. Vì sao cần nói rõ quy ước trước khi giải mã một chuỗi bit?

### Đáp án gợi ý

1. +3 là 0011; −3 là 1011.
2. Bit dấu 1, độ lớn 110 = 6, nên là −6.
3. Cùng một chuỗi bit có thể được hiểu theo quy tắc khác nhau; cần biết bit nào là dấu và cách đọc phần còn lại.
