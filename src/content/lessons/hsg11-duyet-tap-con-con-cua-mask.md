---
title: "Duyệt nhanh mọi tập con của một mask"
summary: "Duyệt nhanh mọi tập con của mask và vẫn xử lý tập rỗng đúng một lần."
grades: [11]
topic: "Tìm kiếm cấu hình HSG"
keywords: ['lớp 11', 'HSG', 'tìm kiếm', 'tối ưu']
---

## Mục tiêu
Duyệt nhanh mọi tập con của mask và vẫn xử lý tập rỗng đúng một lần.

## Bài toán và giả định
Mask biểu diễn một tập các bit bật. Cần liệt kê các submask chỉ dùng bit đang bật trong mask, thường để thử lựa chọn con trong DP bitmask.

## Thiết kế
Khởi đầu sub=mask. Sau mỗi lần xử lý, lấy sub=(sub−1)&mask để chuyển tới submask nhỏ hơn kế tiếp. Dùng vòng lặp có điểm dừng sau khi xử lý sub=0: for(int sub=mask;;sub=(sub-1)&mask){ use(sub); if(sub==0) break; }.

## Ví dụ từng bước
Với mask=10110₂, các submask theo thứ tự là 10110,10100,10010,10000,00110,00100,00010,00000. Có 3 bit bật nên có 2³=8 submask; tập rỗng xuất hiện cuối.

## Vì sao đúng
Phép trừ 1 tắt bit 1 thấp nhất và bật các bit thấp hơn; AND với mask loại mọi bit không thuộc tập gốc. Mỗi submask xuất hiện đúng một lần theo thứ tự giảm, kể cả 0 trước khi dừng.

## Độ phức tạp và biên
Có 2^k submask với k=popcount(mask), O(1) thời gian chuyển mỗi submask và O(1) bộ nhớ phụ; tổng duyệt O(2^k). Nếu dùng điều kiện sub>0 thì bỏ mất tập rỗng. Nếu cập nhật sau sub=0 bằng công thức, vòng lặp quay về mask; phải break sau khi xử lý 0. mask=0 vẫn có một submask.

## Bài tập
1. Mask bằng 0 có bao nhiêu submask theo vòng lặp đầy đủ?
2. Mask 101₂ có những submask nào và tổng cộng bao nhiêu?

## Lời giải có giải thích
1. Một: sub=0, được xử lý một lần rồi break; đó là tập rỗng.
2. 101,100,001,000; có 2²=4 submask, trong đó 000 là tập rỗng.

Xem [cheatsheet](/cheatsheet/hsg11-duyet-tap-con-con-cua-mask/).
