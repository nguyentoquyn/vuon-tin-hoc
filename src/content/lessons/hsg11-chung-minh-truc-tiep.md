---
title: "Chứng minh trực tiếp từ giả thiết đến kết luận"
summary: "Viết chứng minh trực tiếp bằng cách biến đổi định nghĩa tới kết luận cần có."
grades: [11]
topic: "Lập luận chứng minh HSG"
keywords: ['lớp 11', 'HSG', 'lập luận', 'toán rời rạc']
---

## Mục tiêu
Viết chứng minh trực tiếp bằng cách biến đổi định nghĩa tới kết luận cần có.

## Bài toán và giả định
Chứng minh trực tiếp bắt đầu từ giả thiết và dùng định nghĩa, phép biến đổi hợp lệ hoặc định lý đã biết để đi thẳng tới kết luận. Mỗi đẳng thức cần giữ miền áp dụng.

## Thiết kế lập luận
Muốn chứng minh tổng n số lẻ đầu tiên bằng n², viết số hạng thứ i là 2i−1 rồi cộng: Σ(2i−1)=2Σi−n=n(n+1)−n=n². Nêu rõ i chạy từ 1 đến n.

## Ví dụ từng bước
Với n=4, tổng là 1+3+5+7. Công thức cho 4²=16; tính từng phần tử cũng được 16. Phần biến đổi tổng quát giải thích vì sao kết quả đúng với mọi n, không chỉ trường hợp này.

## Vì sao đúng
Từ định nghĩa số lẻ thứ i là 2i−1, tổng bằng 2·n(n+1)/2−n=n². Mỗi bước dùng công thức tổng 1+…+n; thay n nguyên dương tùy ý chứng minh mệnh đề.

## Độ phức tạp và biên
Tính công thức và kiểm tra một ví dụ tốn O(1). Tính tổng bằng vòng lặp tốn O(n); với n rất lớn nên dùng kiểu số đủ chứa n². Công thức áp dụng cho n≥0; n=0 cho tổng rỗng 0=0. Với kiểu số cố định, phép nhân n·n có thể tràn trước khi gán vào biến rộng hơn; cần ép kiểu phù hợp.

## Bài tập
1. Chứng minh trực tiếp tổng n số chẵn dương đầu tiên bằng n(n+1).
2. Tính tổng 1+3+5+…+19 bằng công thức số lẻ.

## Lời giải có giải thích
1. Số chẵn thứ i là 2i. Tổng là Σ2i=2·n(n+1)/2=n(n+1), trực tiếp từ công thức tổng 1 đến n.
2. 19 là số lẻ thứ 10 vì 2·10−1=19. Tổng 10 số lẻ đầu là 10²=100.

Xem [cheatsheet](/cheatsheet/hsg11-chung-minh-truc-tiep/).
