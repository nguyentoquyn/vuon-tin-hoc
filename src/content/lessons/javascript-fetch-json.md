---
title: "Lấy dữ liệu JSON từ API bằng Fetch"
summary: "Gửi yêu cầu bất đồng bộ từ trình duyệt, kiểm tra phản hồi rồi hiển thị dữ liệu."
grades: [12]
topic: "Lập trình tương tác phía trình duyệt"
keywords: ["lớp 12", "JavaScript", "Fetch", "JSON", "API"]
---

## Sau bài này

- Gọi API cùng nguồn bằng `fetch`.
- Kiểm tra mã trạng thái trước khi đọc JSON.
- Xử lý lỗi mạng hoặc phản hồi không thành công.

## Chờ dữ liệu rồi cập nhật trang

`fetch` gửi yêu cầu mạng và trả về một Promise. Phản hồi HTTP 404/500 vẫn thường tạo được Response; do đó cần kiểm tra `response.ok` trước khi dùng dữ liệu. Đọc phần thân JSON cũng là thao tác bất đồng bộ.

```javascript
async function napSach() {
  const ketQua = document.querySelector("#ket-qua");
  try {
    const response = await fetch("/api/books");
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const data = await response.json();
    ketQua.textContent = `Có ${data.items.length} sách`;
  } catch (error) {
    ketQua.textContent = "Chưa tải được dữ liệu";
  }
}
```

Ví dụ giả định API cùng nguồn trả JSON có trường `items`. Nếu API ở miền khác, chính sách CORS có thể giới hạn trình duyệt. Không đưa khóa bí mật vào JavaScript gửi cho mọi khách truy cập.

## Tự luyện

Vì sao `fetch` cần kiểm tra `response.ok` thay vì chỉ dựa vào `catch`?

### Đáp án gợi ý

Mã HTTP lỗi như 404 vẫn là một phản hồi hợp lệ ở mức mạng và không nhất thiết làm Promise bị từ chối; cần kiểm tra `ok` để phát hiện lỗi HTTP.
