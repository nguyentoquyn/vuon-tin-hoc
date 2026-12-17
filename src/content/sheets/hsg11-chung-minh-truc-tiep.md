---
title: "Tra nhanh – Chứng minh trực tiếp từ giả thiết đến kết luận"
summary: "Tra nhanh: Viết chứng minh trực tiếp bằng cách biến đổi định nghĩa tới kết luận cần có."
grades: [11]
topic: "Lập luận chứng minh HSG"
keywords: ['lớp 11', 'HSG', 'lập luận', 'toán rời rạc']
lesson: "hsg11-chung-minh-truc-tiep"
---

## Tra nhanh
- Mô hình: Chứng minh trực tiếp bắt đầu từ giả thiết và dùng định nghĩa, phép biến đổi hợp lệ hoặc định lý đã biết để đi thẳng tới kết luận. Mỗi đẳng thức cần giữ miền áp dụng.
- Quy tắc: Muốn chứng minh tổng n số lẻ đầu tiên bằng n², viết số hạng thứ i là 2i−1 rồi cộng: Σ(2i−1)=2Σi−n=n(n+1)−n=n². Nêu rõ i chạy từ 1 đến n.
- Trace: Với n=4, tổng là 1+3+5+7. Công thức cho 4²=16; tính từng phần tử cũng được 16. Phần biến đổi tổng quát giải thích vì sao kết quả đúng với mọi n, không chỉ trường hợp này.
- Lập luận: Từ định nghĩa số lẻ thứ i là 2i−1, tổng bằng 2·n(n+1)/2−n=n². Mỗi bước dùng công thức tổng 1+…+n; thay n nguyên dương tùy ý chứng minh mệnh đề.
- Chi phí: Tính công thức và kiểm tra một ví dụ tốn O(1). Tính tổng bằng vòng lặp tốn O(n); với n rất lớn nên dùng kiểu số đủ chứa n².
- Biên cần kiểm: Công thức áp dụng cho n≥0; n=0 cho tổng rỗng 0=0. Với kiểu số cố định, phép nhân n·n có thể tràn trước khi gán vào biến rộng hơn; cần ép kiểu phù hợp.

Ôn [bài học](/bai-hoc/hsg11-chung-minh-truc-tiep/).
