---
title: "Tính nhất quán của bộ nhớ đệm giữa các lõi CPU"
summary: "Theo dõi cách hệ thống phối hợp khi hai lõi giữ bản sao cùng một vùng nhớ."
grades: [11]
topic: "Kiến trúc đa lõi: nhất quán cache"
keywords: ["lớp 11", "cache coherence", "đa lõi", "bộ nhớ", "nhất quán"]
---

## Mục tiêu

1. Giải thích vì sao mỗi lõi có thể giữ bản sao dữ liệu trong cache riêng.
2. Mô tả thông báo vô hiệu hóa hoặc cập nhật sau thao tác ghi.
3. Phân biệt tính nhất quán của một địa chỉ với thứ tự mọi thao tác.

## Kiến thức

Nếu lõi 1 và lõi 2 cùng đọc địa chỉ X, mỗi lõi có thể giữ bản sao trong cache. Khi lõi 1 ghi X, hệ thống cần phối hợp để lõi 2 không tiếp tục dùng bản cũ như thể nó còn hợp lệ. Một giao thức coherence có thể gửi thông báo vô hiệu hóa hoặc cập nhật các bản sao. Điều này duy trì quy tắc nhất quán cho từng vùng; thứ tự giữa nhiều địa chỉ và đồng bộ chương trình vẫn cần cơ chế bộ nhớ khác.

## Ví dụ

Ban đầu cả hai lõi thấy X=4. Lõi 1 ghi X=7. Trước khi lõi 2 đọc X lần nữa, giao thức đánh dấu bản cũ của nó hết hiệu lực; lần đọc sau nhận giá trị đã ghi theo quy tắc hệ thống.

## Luyện tập

1. Nếu lõi 2 đọc lại bản cache X=4 sau khi lõi 1 ghi X=7 mà không biết bản cũ hết hiệu lực, điều gì sai?
2. Coherence tự bảo đảm mọi thao tác trên nhiều biến có thứ tự toàn cục như thế nào không?

### Đáp án gợi ý

1. Lõi 2 có thể dùng dữ liệu cũ và không quan sát được giá trị mới theo quy tắc mong muốn.
2. Không; coherence từng vùng không thay thế các quy tắc đồng bộ và thứ tự bộ nhớ.

Xem [cheatsheet của bài](/cheatsheet/nhat-quan-cache-giua-cac-loi/).

