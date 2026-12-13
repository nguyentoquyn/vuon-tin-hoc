---
title: "Tra nhanh: Duyệt nhanh mọi tập con của một mask"
summary: "Tra nhanh: Duyệt nhanh mọi tập con của mask và vẫn xử lý tập rỗng đúng một lần."
grades: [11]
topic: "Tìm kiếm cấu hình HSG"
keywords: ['lớp 11', 'HSG', 'tìm kiếm', 'tối ưu']
lesson: "hsg11-duyet-tap-con-con-cua-mask"
---

## Tra nhanh
- Mô hình: Mask biểu diễn một tập các bit bật. Cần liệt kê các submask chỉ dùng bit đang bật trong mask, thường để thử lựa chọn con trong DP bitmask.
- Quy tắc: Khởi đầu sub=mask. Sau mỗi lần xử lý, lấy sub=(sub−1)&mask để chuyển tới submask nhỏ hơn kế tiếp. Dùng vòng lặp có điểm dừng sau khi xử lý sub=0: for(int sub=mask;;sub=(sub-1)&mask){ use(sub); if(sub==0) break; }.
- Trace: Với mask=10110₂, các submask theo thứ tự là 10110,10100,10010,10000,00110,00100,00010,00000. Có 3 bit bật nên có 2³=8 submask; tập rỗng xuất hiện cuối.
- Lập luận: Phép trừ 1 tắt bit 1 thấp nhất và bật các bit thấp hơn; AND với mask loại mọi bit không thuộc tập gốc. Mỗi submask xuất hiện đúng một lần theo thứ tự giảm, kể cả 0 trước khi dừng.
- Chi phí: Có 2^k submask với k=popcount(mask), O(1) thời gian chuyển mỗi submask và O(1) bộ nhớ phụ; tổng duyệt O(2^k).
- Biên cần kiểm: Nếu dùng điều kiện sub>0 thì bỏ mất tập rỗng. Nếu cập nhật sau sub=0 bằng công thức, vòng lặp quay về mask; phải break sau khi xử lý 0. mask=0 vẫn có một submask.

Ôn [bài học](/bai-hoc/hsg11-duyet-tap-con-con-cua-mask/).
