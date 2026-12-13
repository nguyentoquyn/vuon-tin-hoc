---
title: "Chứng minh cắt nhánh không loại nghiệm tối ưu"
summary: "Chứng minh cắt nhánh an toàn bằng cận lạc quan và mục tiêu tối ưu."
grades: [11]
topic: "Tìm kiếm và tối ưu HSG"
keywords: ['lớp 11', 'HSG', 'tìm kiếm', 'tối ưu']
---

## Mục tiêu
Chứng minh cắt nhánh an toàn bằng cận lạc quan và mục tiêu tối ưu.

## Bài toán và giả định
Trong bài tối đa hóa, nút tìm kiếm chứa quyết định đã chọn và các lựa chọn còn lại. Cận trên U phải không nhỏ hơn kết quả tốt nhất mọi hoàn tất của nút; incumbent B là lời giải khả thi tốt nhất hiện có.

## Thiết kế lập luận
Chỉ cắt khi U≤B nếu chỉ cần một giá trị tối ưu. Nếu phải liệt kê mọi nghiệm tối ưu thì cắt khi U<B để giữ các nghiệm hòa. Bài tối thiểu hóa dùng cận dưới L và đảo chiều so sánh.

## Ví dụ từng bước
Các vật (khối lượng, giá trị) là (3,8),(3,7),(2,4), sức chứa 5. Lời giải lấy vật 1 và 3 cho B=12. Ở nhánh lấy vật 2, cận lạc quan 7+4=11 nếu bỏ qua xung đột sức chứa. Vì U=11≤12, nhánh không thể cải thiện và được cắt.

## Vì sao đúng
Mọi hoàn tất trong nút có giá trị không quá U. Khi U≤B, không hoàn tất nào tốt hơn lời giải khả thi B; cắt không làm đổi giá trị tối ưu. Cận được phép lạc quan nhưng không được thấp hơn khả năng thật.

## Độ phức tạp và biên
Số nút xấu nhất vẫn là O(2^n) với n quyết định nhị phân. Cận rẻ và chặt thường giảm số nút, nhưng không thay đổi yêu cầu cận hợp lệ. Incumbent phải là lời giải khả thi. Khi cần giữ nghiệm hòa dùng U<B. Với bài tối thiểu hóa dùng cận dưới; chỉ cắt nếu cận đã không thể cải thiện incumbent theo đúng mục tiêu.

## Bài tập
1. Tối đa hóa và chỉ cần giá trị lớn nhất. Một nút có U=20, incumbent B=20: có thể cắt không?
2. Bài tối thiểu hóa có incumbent 14 và một nút có cận dưới L=15. Cắt được không?

## Lời giải có giải thích
1. Có. Không lời giải nào ở nút cải thiện 20. Nếu cần liệt kê mọi nghiệm tối ưu thì không cắt nút có U=B.
2. Được nếu chỉ tìm giá trị tối ưu: mọi hoàn tất tốn ít nhất 15, lớn hơn 14. Điều này chỉ đúng khi L thực sự là cận dưới hợp lệ.

Xem [cheatsheet](/cheatsheet/hsg11-chung-minh-dung-cua-cat-nhanh/).
