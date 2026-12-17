---
title: "Aho–Corasick – Tìm nhiều mẫu trong văn bản"
summary: "Dùng trie và liên kết thất bại để dò nhiều từ khóa trong cùng một văn bản."
grades: [11]
topic: "Thuật toán tìm kiếm nhiều chuỗi"
keywords: ["lớp 11", "Aho–Corasick", "trie", "tìm chuỗi", "liên kết thất bại"]
---

## Mục tiêu

1. Tổ chức nhiều mẫu trong một trie dùng chung các tiền tố.
2. Giải thích liên kết thất bại chuyển trạng thái khi tiền tố hiện tại không khớp.
3. Ghi nhận mọi mẫu kết thúc tại từng vị trí trong văn bản.

## Kiến thức

Nếu dò từng mẫu độc lập, cùng một đoạn văn bản có thể bị quét lặp lại nhiều lần. Aho–Corasick lưu các mẫu trong trie. Liên kết thất bại đưa ta tới tiền tố dài nhất vẫn có ích khi ký tự tiếp theo không khớp; đầu ra của trạng thái còn gồm các mẫu là hậu tố của đường đi hiện tại. Với tổng độ dài mẫu P, văn bản dài N và Z lần xuất hiện, thời gian thường được mô tả là O(P + N + Z), sau khi dựng automaton.

## Ví dụ

Dùng hai mẫu “he” và “she”, văn bản là “she”. Trie đi qua s-h-e. Tại vị trí cuối, máy báo “she”; liên kết thất bại cũng cho biết hậu tố “he” là một mẫu, bắt đầu tại vị trí 1 nếu đếm từ 0. Hai kết quả cùng được ghi trong một lượt quét.

## Luyện tập

1. Với mẫu “to”, “oto” và văn bản “oto”, những kết quả nào xuất hiện?
2. Vì sao không thể chỉ lưu đầu ra của đúng từ đã kết thúc ở trạng thái hiện tại?

### Đáp án gợi ý

1. “oto” bắt đầu ở vị trí 0 và “to” bắt đầu ở vị trí 1.
2. Một mẫu ngắn hơn có thể là hậu tố của mẫu dài vừa khớp; cần kế thừa đầu ra phù hợp qua liên kết thất bại.

Xem [cheatsheet của bài](/cheatsheet/aho-corasick-tim-nhieu-mau/).

