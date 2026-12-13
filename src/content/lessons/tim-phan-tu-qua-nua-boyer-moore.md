---
title: "Tìm ứng viên xuất hiện quá nửa bằng Boyer–Moore"
summary: "Loại các cặp giá trị khác nhau để tìm ứng viên rồi duyệt lại để xác nhận."
grades: [10]
topic: "Thuật toán trên dãy"
keywords: ["lớp 10","Boyer-Moore","phần tử đa số","ứng viên","bộ đếm","duyệt dãy"]
---

## Mục tiêu

- Phân biệt xuất hiện quá nửa với xuất hiện đúng một nửa.
- Mô phỏng thao tác ghép hai giá trị khác nhau để loại cả hai.
- Kiểm tra ứng viên bằng số lần xuất hiện thật.

## Ghép hai giá trị khác nhau

Một phần tử đa số xuất hiện hơn `n / 2` lần. Nếu nó có thật, ghép và loại hai giá trị khác nhau sẽ bỏ tối đa một lần xuất hiện của nó trong mỗi cặp. Số phiếu đa số còn dư sau khi ghép.

Thuật toán lưu một ứng viên và số phiếu chưa ghép. Khi đếm bằng 0, lấy phần tử hiện tại làm ứng viên. Gặp phần tử giống ứng viên thì tăng một phiếu. Gặp phần tử khác thì giảm một phiếu. Kết thúc lượt này, kiểm tra ứng viên bằng cách đếm lại số lần xuất hiện. Lượt đầu có thể để lại một ứng viên dù dãy không có đa số.

## Ví dụ đếm phiếu cho dãy thẻ

Dãy `A, A, B, C, A, A, B` cho số phiếu lần lượt `1, 2, 1, 0, 1, 2, 1`. Ứng viên cuối là A. Duyệt lại thấy A xuất hiện 4 trong 7 lần nên A là đa số. Hai lượt duyệt mất thời gian `O(n)` và dùng `O(1)` ô nhớ thêm.

## Thực hành

1. Lập dãy số phiếu cho `B, A, B, B, C, B`. Xác nhận ứng viên cuối.
2. Dãy `A, B, C` để lại ứng viên nào? Có đa số thật không?
3. Với dữ liệu rỗng hoặc khi ứng viên xuất hiện đúng nửa số lần, kết luận gì?

### Đáp án gợi ý

1. Số phiếu `1, 0, 1, 2, 1, 2`. Ứng viên B xuất hiện 4 trong 6 lần nên đạt.
2. Ứng viên C có một lần trong ba lần. Dãy không có đa số.
3. Cả hai đều không có giá trị xuất hiện quá nửa.

Xem [cheatsheet của bài](/cheatsheet/tim-phan-tu-qua-nua-boyer-moore/).
