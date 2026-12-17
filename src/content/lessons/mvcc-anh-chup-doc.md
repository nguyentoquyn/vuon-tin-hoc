---
title: "MVCC – Giao dịch nhìn thấy phiên bản dữ liệu nào?"
summary: "Theo dõi phiên bản dữ liệu mà một giao dịch nhìn thấy khi giao dịch khác đang cập nhật."
grades: [12]
topic: "Đọc nhiều phiên bản trong cơ sở dữ liệu"
keywords: ["lớp 12", "MVCC", "snapshot", "giao dịch", "phiên bản"]
---

## Mục tiêu

- Mô tả mỗi lần cập nhật tạo một phiên bản có thứ tự.
- Xác định phiên bản mà giao dịch đọc theo thời điểm bắt đầu ảnh chụp.
- Phân biệt ảnh chụp đọc nhất quán với quy tắc xử lý hai lượt ghi xung đột.

## Mỗi giao dịch đọc một tầm nhìn

MVCC là cách quản lý đồng thời bằng nhiều phiên bản của một hàng dữ liệu. Thay vì ghi đè ngay giá trị mà mọi giao dịch đang đọc, hệ quản trị lưu phiên bản mới và thông tin thời điểm tạo hoặc hoàn tất. Một giao dịch đọc theo ảnh chụp có thể tiếp tục thấy phiên bản phù hợp với thời điểm tầm nhìn của nó.

Ảnh chụp giúp các lượt đọc liên tiếp trong cùng giao dịch không tự nhiên đổi giữa chừng khi giao dịch khác vừa ghi. Cơ chế này không tự giải quyết mọi xung đột ghi; hệ quản trị vẫn cần quy tắc cô lập, kiểm tra xung đột hoặc khóa.

## Ví dụ

Ban đầu số ghế còn là 8 ở phiên bản v4. Giao dịch A bắt đầu đọc và nhận ảnh chụp v4. Giao dịch B cập nhật còn 7, tạo v5, rồi hoàn tất. A đọc lần nữa vẫn thấy 8 theo ảnh chụp của A; giao dịch C bắt đầu sau đó thấy 7.

## Luyện tập

1. A bắt đầu ảnh chụp khi số dư là 120. B ghi số dư mới 95 và hoàn tất. A đọc lại theo cùng ảnh chụp thấy bao nhiêu?
2. Ảnh chụp đọc có tự bảo đảm hai giao dịch ghi cùng một giá trị sẽ không làm mất cập nhật không?

## Đáp án gợi ý

1. A vẫn thấy 120; giao dịch mới bắt đầu sau khi B hoàn tất có thể thấy 95.
2. Không. Ảnh chụp kiểm soát tầm nhìn khi đọc; xử lý xung đột ghi cần quy tắc khác của hệ quản trị.

Xem [cheatsheet của bài](/cheatsheet/mvcc-anh-chup-doc/).
