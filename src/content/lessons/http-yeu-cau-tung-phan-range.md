---
title: "Yêu cầu một phần tệp bằng HTTP Range"
summary: "Đọc chỉ số byte, mã phản hồi và phiên bản tài nguyên trước khi ghép các phần đã tải."
grades: [12]
topic: "Tối ưu truyền tải nội dung web"
keywords: ["lớp 12","HTTP","Range","Content-Range","206","416","If-Range"]
---

## Mục tiêu

- Tính độ dài của khoảng byte có tính cả hai đầu mút.
- Phân biệt phản hồi cả tài nguyên, từng phần và khoảng không thỏa mãn.
- Giải thích vì sao cần đối chiếu phiên bản tài nguyên khi tải tiếp.

## Chỉ số byte và cách đọc phản hồi

`Range: bytes=a-b` yêu cầu các byte từ vị trí `a` đến `b`, tính từ 0 và gồm cả hai đầu. Máy chủ hỗ trợ có thể trả `206 Partial Content` với `Content-Range` mô tả phần thực trả. Máy chủ cũng có thể bỏ qua Range và trả toàn bộ bằng `200 OK`. Với khoảng hợp lệ về cú pháp nhưng nằm ngoài tài nguyên, máy chủ xử lý Range có thể trả `416 Range Not Satisfiable`. [RFC 9110 về yêu cầu Range](https://www.rfc-editor.org/rfc/rfc9110.html#section-14)

Khi tải tiếp, phần đã có và phần mới phải thuộc cùng một phiên bản. `If-Range` với ETag mạnh phù hợp cho phép nhận từng phần. Khi ETag không khớp, máy chủ bỏ qua Range, nên bên nhận cần xử lý phản hồi như một bản đầy đủ. [RFC 9110 về If-Range](https://www.rfc-editor.org/rfc/rfc9110.html#section-13.1.5)

## Ví dụ lấy byte giữa tệp

Tệp âm thanh mẫu dài 2000 byte. Yêu cầu `Range: bytes=400-799` có thể nhận:

```http
HTTP/1.1 206 Partial Content
Content-Range: bytes 400-799/2000
Content-Length: 400
```

Phần này dài `799 - 400 + 1 = 400` byte. Tổng kích thước tài nguyên được báo sau dấu `/`.

## Thực hành

1. Viết Range lấy 300 byte đầu.
2. Với tệp 2000 byte và yêu cầu `bytes=2100-2200`, mã nào cho biết khoảng không thỏa mãn?
3. Đang có 400 byte đầu. Nếu máy chủ phản hồi 200 khi yêu cầu phần tiếp theo, nên xử lý dữ liệu ra sao?

### Đáp án gợi ý

1. `Range: bytes=0-299`.
2. `416` nếu máy chủ xử lý Range và từ chối khoảng chưa chạm byte nào của tệp.
3. Xem đó là toàn bộ phiên bản được trả. Thay bản tải dở bằng bản đầy đủ sau khi xác nhận tải xong.

Xem [cheatsheet của bài](/cheatsheet/http-yeu-cau-tung-phan-range/).
