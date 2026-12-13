---
title: "Cắt nhánh bằng cận lạc quan trong bài toán tối ưu"
summary: "Cắt nhánh tối ưu khi cận trên lạc quan không vượt nghiệm tốt nhất."
grades: [11]
topic: "Tìm kiếm và tối ưu HSG"
keywords: ['lớp 11', 'HSG', 'tìm kiếm', 'tối ưu']
---

## Mục tiêu
Cắt nhánh tối ưu khi cận trên lạc quan không vượt nghiệm tốt nhất.

## Mô hình
Nút tìm kiếm giữ điểm đã chọn và các lựa chọn còn lại; upper bound phải ít nhất bằng mọi điểm có thể hoàn tất.

## Cách làm
Nếu upper bound ≤ best hiện tại thì nhánh không thể cải thiện; nếu lớn hơn, khám phá tiếp.

## Theo dấu
Đã có 8 điểm, phần còn lại cộng nhiều nhất 5; best=14. Cận 13 nên cắt.

## Vì sao đúng
Tính cận từ mọi lựa chọn khả thi; cận quá thấp có thể loại nhầm nghiệm tối ưu.

## Độ phức tạp và điều kiện
Quét r lựa chọn còn lại tốn O(r); prefix sums có thể rút gọn ở bài có cấu trúc. Bài tối thiểu hóa cần lower bound và phép so sánh tương ứng.

## Luyện tập
1. Best=19, upper bound=18. Có cần khám phá nhánh không?
2. Best=19, upper bound=22. Có thể cắt không?

## Đáp án có giải thích
1. Không; mọi hoàn tất nhiều nhất 18.
2. Không; nhánh còn khả năng cải thiện.

Xem [cheatsheet](/cheatsheet/hsg11-branch-bound-can-toi-uu/).