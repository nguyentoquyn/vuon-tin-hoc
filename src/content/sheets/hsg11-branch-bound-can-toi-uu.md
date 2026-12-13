---
title: "Tra nhanh: Cắt nhánh bằng cận lạc quan trong bài toán tối ưu"
summary: "Tra nhanh: Cắt nhánh tối ưu khi cận trên lạc quan không vượt nghiệm tốt nhất."
grades: [11]
topic: "Tìm kiếm và tối ưu HSG"
keywords: ['lớp 11', 'HSG', 'tìm kiếm', 'tối ưu']
lesson: "hsg11-branch-bound-can-toi-uu"
---

## Tra nhanh
- Mô hình: Nút tìm kiếm giữ điểm đã chọn và các lựa chọn còn lại; upper bound phải ít nhất bằng mọi điểm có thể hoàn tất.
- Quy tắc: Nếu upper bound ≤ best hiện tại thì nhánh không thể cải thiện; nếu lớn hơn, khám phá tiếp.
- Trace: Đã có 8 điểm, phần còn lại cộng nhiều nhất 5; best=14. Cận 13 nên cắt.
- Lập luận: Tính cận từ mọi lựa chọn khả thi; cận quá thấp có thể loại nhầm nghiệm tối ưu.
- Chi phí: Quét r lựa chọn còn lại tốn O(r); prefix sums có thể rút gọn ở bài có cấu trúc.
- Biên cần kiểm: Bài tối thiểu hóa cần lower bound và phép so sánh tương ứng.

Ôn [bài học](/bai-hoc/hsg11-branch-bound-can-toi-uu/).