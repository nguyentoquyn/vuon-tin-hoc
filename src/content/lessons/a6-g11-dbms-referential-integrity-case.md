---
title: "Bảo toàn dữ liệu liên kết khi xóa hoặc sửa khóa"
summary: "Tin học 11 ICT · Dữ liệu tham chiếu: Thay khóa hoặc xóa bản ghi cha có
  thể tác động các hàng phụ thuộc. Cần hiểu quy tắc FK và chính sách lưu lịch sử
  trước khi thực hiện, không dùng cách tắt ràng buộc để né lỗi."
grades:
  - 11
topic: Tin học 11 ICT · Dữ liệu tham chiếu
keywords:
  - lớp 11
  - Tin học 11 ICT · Dữ liệu tham chiếu
  - thực hành
  - bài luyện
  - Kết nối tri thức
---

## Nhiệm vụ của bạn

Một thành viên chuyển lớp nhưng lịch sử mượn thiết bị cần giữ. Nên đổi giá trị nào và bảo toàn quan hệ ra sao?

**Tiêu chí hoàn thành**

Lịch sử không bị gán nhầm cho đối tượng khác.

## Kiến thức trọng tâm

Thay khóa hoặc xóa bản ghi cha có thể tác động các hàng phụ thuộc. Cần hiểu quy tắc FK và chính sách lưu lịch sử trước khi thực hiện, không dùng cách tắt ràng buộc để né lỗi.

## Ví dụ có hướng giải

Đổi mã câu lạc bộ có 18 lượt đăng ký: cập nhật dây chuyền có thể giữ liên kết, còn xóa rồi tạo mới có thể làm lịch sử mất ý nghĩa.

## Gợi ý đáp án

Giữ khóa định danh thành viên ổn định; cập nhật thuộc tính lớp nếu đó là thông tin hiện thời; bảng mượn vẫn tham chiếu mã thành viên. Nếu cần lưu lớp tại thời điểm mượn, lưu ảnh chụp nghiệp vụ riêng.

## Sản phẩm và lưu ý

- Sơ đồ tác động và kết quả thử bản sao.
- Tình huống giả lập; thao tác thật cần quy trình quản trị.
