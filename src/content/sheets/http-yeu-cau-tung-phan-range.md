---
title: "Tra nhanh về HTTP Range"
summary: "Tính số byte cần lấy và đọc phản hồi trước khi nối vào tệp."
grades: [12]
topic: "Tối ưu truyền tải nội dung web"
keywords: ["lớp 12","HTTP","Range","Content-Range","206","416","If-Range"]
lesson: "http-yeu-cau-tung-phan-range"
---

## Đọc phản hồi trước khi nối dữ liệu

- **Range** dùng chỉ số byte bắt đầu từ 0 và tính cả hai đầu mút.
- **Độ dài** của đoạn `a-b` bằng `b - a + 1`.
- **206** cho biết phản hồi là một phần tài nguyên.
- **Content-Range** mô tả biên thực trả và kích thước toàn tài nguyên nếu biết.
- **200** cho biết phản hồi thành công của toàn tài nguyên khi Range bị bỏ qua.
- **416** cho biết khoảng yêu cầu không thỏa mãn trong trường hợp đang xét.
- **If-Range** có thể dùng ETag mạnh để yêu cầu cùng phiên bản trước khi nối đoạn.

Ôn [bài học đầy đủ](/bai-hoc/http-yeu-cau-tung-phan-range/).
