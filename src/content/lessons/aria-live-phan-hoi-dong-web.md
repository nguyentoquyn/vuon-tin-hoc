---
title: "Thông báo thay đổi nội dung web cho trình đọc màn hình"
summary: "Dùng vùng trạng thái để thông báo kết quả động mà không chuyển tiêu điểm của người dùng."
grades: [12]
topic: "Khả năng tiếp cận nội dung web động"
keywords: ["lớp 12", "ARIA", "aria-live", "trình đọc màn hình", "accessibility"]
---

## Sau bài này

- Nhận ra nội dung thay đổi động có thể không được đọc tự động.
- Dùng vùng trạng thái để thông báo cập nhật vừa phải.
- Phân biệt thông báo nhẹ với cảnh báo khẩn cấp.

## Nội dung đổi nhưng tiêu điểm đứng yên

Khi người dùng tìm kiếm, trang có thể cập nhật “5 kết quả”. Mắt nhìn thấy dòng mới, nhưng trình đọc màn hình không phải lúc nào cũng biết cần đọc lại. `aria-live` cho biết khu vực có thể được thông báo khi nội dung thay đổi:

```html
<label for="tu-khoa">Chủ đề</label>
<input id="tu-khoa" type="search">
<p id="trang-thai" role="status" aria-live="polite">
  Nhập từ khóa để tìm.
</p>
```

Sau khi cập nhật, vùng trạng thái có thể đọc thông báo ở thời điểm phù hợp mà không buộc tiêu điểm rời ô nhập. Dùng `polite` cho cập nhật thông thường; `assertive` có thể ngắt nội dung đang đọc nên chỉ dành cho trường hợp thực sự khẩn. Tránh cập nhật liên tục mỗi ký tự nếu gây quá nhiều thông báo. Không dùng ARIA để thay phần tử HTML có ý nghĩa sẵn; kiểm tra bằng bàn phím và trình đọc màn hình thực tế.

## Tự luyện

Kết quả tìm kiếm đổi sau khi nhập. Vì sao vùng trạng thái hữu ích hơn việc chuyển focus sang dòng kết quả?

### Đáp án gợi ý

Nó có thể thông báo số kết quả mà vẫn giữ người dùng ở ô nhập để tiếp tục thao tác.
