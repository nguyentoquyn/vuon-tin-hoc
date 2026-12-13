---
title: "Kiểm tra khả năng dùng web bằng bàn phím"
summary: "Thử luồng thao tác không dùng chuột để phát hiện phần tử khó tiếp cận."
grades: [12]
topic: "Kiểm thử khả năng tiếp cận web"
keywords: ["lớp 12", "accessibility", "bàn phím", "focus", "web"]
---

## Sau bài này

- Dùng `Tab` và `Shift+Tab` để đi qua điều khiển tương tác.
- Kiểm tra nút/link có thể kích hoạt bằng bàn phím.
- Nhận ra focus bị ẩn hoặc bị kẹt là vấn đề sử dụng.

## Thử luồng không cần chuột

Một trang có thể trông đẹp nhưng người dùng bàn phím không tới được nút gửi hoặc không biết phần tử nào đang được chọn. Hãy thử từ đầu trang: nhấn `Tab` để đi tới, `Shift+Tab` để lùi; dùng `Enter` để mở link/nút và phím cách để kích hoạt một số điều khiển như checkbox.

Kiểm tra focus có nhìn thấy rõ, thứ tự có hợp lý và không bị kẹt trong một vùng. Dùng phần tử HTML đúng nghĩa, chẳng hạn `<button>` cho hành động và `<a>` cho điều hướng; đừng biến chữ trang trí thành nút chỉ bằng CSS.

```text
Tab → tìm kiếm → nút Gửi → liên kết kế tiếp
Shift+Tab → quay lại nút Gửi
```

Kiểm tra bàn phím là một phần của khả năng tiếp cận, không thay thế kiểm tra với người dùng và công cụ khác. Màu focus cần đủ tương phản với nền.

## Tự luyện

Em nhấn Tab nhưng con trỏ biến mất sau khi tới menu. Nêu một nguyên nhân cần kiểm tra.

### Đáp án gợi ý

CSS có thể đã xóa outline/focus indicator, hoặc thứ tự focus bị chuyển vào vùng không nhìn thấy. Cần kiểm tra kiểu focus và thứ tự DOM/điều khiển.
