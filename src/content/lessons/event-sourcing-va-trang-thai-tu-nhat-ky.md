---
title: "Dựng trạng thái hiện tại từ các sự kiện đã ghi"
summary: "Lưu sự kiện thay đổi thay vì chỉ ghi đè trạng thái cuối cùng."
grades: [11]
topic: "Mô hình dữ liệu: event sourcing"
keywords: ["lớp 11", "event sourcing", "sự kiện", "trạng thái", "nhật ký"]
---

## Mục tiêu

1. Phân biệt sự kiện đã xảy ra với giá trị trạng thái hiện tại.
2. Dựng trạng thái bằng cách áp dụng tuần tự các sự kiện.
3. Giải thích snapshot có thể rút ngắn phát lại nhưng không thay thế nhật ký.

## Kiến thức

Trong mô hình event sourcing, hệ thống lưu các sự kiện bất biến như TaoBaiNop, SuaTieuDe, GuiBai thay vì chỉ ghi một hàng trạng thái mới nhất. Trạng thái hiện tại được dựng bằng cách áp dụng sự kiện theo thứ tự. Cách này giữ lịch sử và hỗ trợ tái tạo, nhưng nhật ký có thể dài và thay đổi schema cần quy tắc nâng phiên bản sự kiện. Snapshot lưu một trạng thái trung gian để phát lại nhanh hơn; sự kiện sau snapshot vẫn cần được áp dụng.

## Ví dụ

Sự kiện [Tao(nháp), Sua('Bài 1'), Gui] dựng trạng thái cuối là Đã gửi với tiêu đề “Bài 1”. Nếu chụp snapshot sau sự kiện thứ hai, khi mở lại chỉ cần nạp snapshot rồi áp dụng sự kiện Gui.

## Luyện tập

1. Nếu nhật ký chỉ có Tao và Sua, trạng thái có thể đã gửi chưa?
2. Snapshot có nghĩa là có thể xóa toàn bộ sự kiện cũ trong mọi hệ thống không?

### Đáp án gợi ý

1. Chưa; chưa có sự kiện Gui.
2. Không; chính sách lưu trữ và nhu cầu kiểm toán quyết định sự kiện nào được giữ.

Xem [cheatsheet của bài](/cheatsheet/event-sourcing-va-trang-thai-tu-nhat-ky/).

