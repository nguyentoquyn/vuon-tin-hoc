---
title: "Cơ sở dữ liệu tài liệu và NoSQL"
summary: "Tổ chức các bản ghi dạng tài liệu khi cấu trúc thay đổi giữa các đối tượng."
grades: [12]
topic: "Mô hình dữ liệu và cơ sở dữ liệu"
keywords: ["lớp 12", "NoSQL", "cơ sở dữ liệu tài liệu", "JSON"]
---

## Sau bài này

- Nhận biết tài liệu dạng JSON là một cách biểu diễn bản ghi.
- So sánh các tình huống phù hợp với bảng quan hệ và các tình huống phù hợp với kho tài liệu.
- Xem xét tính nhất quán, truy vấn và sao lưu khi chọn hệ quản trị.

## Bản ghi có cấu trúc linh hoạt

Cơ sở dữ liệu tài liệu thường lưu một đối tượng gần với JSON. Hai tài liệu có thể có trường khác nhau, ví dụ một tài liệu bài viết có danh sách thẻ còn tài liệu video có thời lượng. Điều này linh hoạt, nhưng ứng dụng vẫn cần quy tắc để dữ liệu không trở nên lộn xộn.

```json
{
  "loai": "video",
  "tieu_de": "Mạch đèn LED",
  "thoi_luong_giay": 95,
  "the": ["dien-tu", "thuc-hanh"]
}
```

Bảng quan hệ thuận lợi khi cần ràng buộc rõ, kết nối nhiều bảng và bảo đảm quan hệ. Kho tài liệu có thể tiện khi một đối tượng thường được đọc cùng nhau hoặc cấu trúc thay đổi. NoSQL không có nghĩa là “không dùng SQL” theo một quy tắc duy nhất; hãy xem tính năng của sản phẩm cụ thể, nhu cầu truy vấn và cách sao lưu.

## Tự luyện

Một hồ sơ câu lạc bộ có các mục cố định và thường cần nối với bảng học sinh. Em cân nhắc yếu tố nào khi chọn bảng quan hệ?

### Đáp án gợi ý

Các trường cố định, ràng buộc và quan hệ nối tới học sinh là lý do hợp với bảng quan hệ; vẫn cần xem yêu cầu tải và hệ quản trị.
