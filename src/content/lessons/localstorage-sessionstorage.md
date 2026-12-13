---
title: "Lưu lựa chọn trình duyệt với localStorage và sessionStorage"
summary: "Phân biệt nơi lưu dữ liệu nhỏ phía trình duyệt và chọn thông tin phù hợp để lưu."
grades: [12]
topic: "Lưu trữ phía trình duyệt và quyền riêng tư"
keywords: ["lớp 12", "localStorage", "sessionStorage", "trình duyệt"]
---

## Sau bài này

- So sánh thời gian tồn tại của `localStorage` và `sessionStorage`.
- Lưu/đọc một lựa chọn giao diện đơn giản.
- Nêu vì sao không nên lưu mật khẩu hoặc secret trong storage phía trình duyệt.

## Lưu tùy chọn không nhạy cảm

`localStorage` thường giữ dữ liệu qua nhiều lần mở trang; `sessionStorage` gắn với phiên tab. Cả hai lưu chuỗi trong trình duyệt theo origin, và JavaScript của trang cùng origin có thể đọc chúng.

```javascript
localStorage.setItem("theme", "dark");
const theme = localStorage.getItem("theme") ?? "light";

sessionStorage.setItem("buoc-hien-tai", "2");
```

Dữ liệu phía trình duyệt có thể bị người dùng xóa hoặc xem qua công cụ trình duyệt. Nếu trang có lỗ hổng XSS, mã độc trong cùng origin có thể đọc storage. Chỉ lưu tùy chọn không nhạy cảm; không lưu mật khẩu, token dài hạn hoặc thông tin cá nhân cần bảo vệ.

## Tự luyện

Một trang học muốn nhớ người dùng chọn nền sáng hay tối. Vì sao `localStorage` có thể phù hợp hơn lưu mật khẩu ở đó?

### Đáp án gợi ý

Tùy chọn giao diện ít nhạy cảm và có thể lưu lâu; mật khẩu/secret có thể bị đọc bởi mã chạy cùng trang hoặc người dùng thiết bị, nên không lưu ở storage này.
