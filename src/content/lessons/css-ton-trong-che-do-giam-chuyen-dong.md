---
title: "Giữ trang web dễ dùng khi người đọc yêu cầu giảm chuyển động"
summary: "Dùng prefers-reduced-motion để điều chỉnh hiệu ứng và giữ trạng thái giao diện rõ ràng."
grades: [11]
topic: "Khả năng tiếp cận nội dung web"
keywords: ["lớp 11","CSS","prefers-reduced-motion","chuyển động","focus","trạng thái"]
---

## Mục tiêu

- Đọc hai giá trị `reduce` và `no-preference`.
- Đặt hiệu ứng vị trí vào truy vấn phương tiện.
- Kiểm tra phản hồi khi dùng bàn phím có và không có chuyển động.

## Phản hồi luôn cần nhìn thấy

Một giao diện có thể dùng nền hoặc đường viền để phản hồi khi liên kết được trỏ chuột hoặc nhận tiêu điểm. Nếu muốn thêm chuyển động vị trí chỉ để trang trí, đặt phần đó trong truy vấn `prefers-reduced-motion: no-preference`. Người đã chọn giảm chuyển động vẫn thấy phản hồi cơ bản. Có thể dùng tùy chọn hệ điều hành hoặc trình mô phỏng trên công cụ phát triển để xem cả hai chế độ. [W3C WAI về giảm chuyển động bằng CSS](https://www.w3.org/WAI/WCAG22/Techniques/css/C39)

## Ví dụ phản hồi trên một liên kết

Áp dụng lớp `tai-lieu` lên một liên kết có chữ mô tả đích.

```css
.tai-lieu {
  display: inline-block;
  padding: 0.3rem 0.6rem;
}

.tai-lieu:is(:hover, :focus-visible) {
  background: #e0f2fe;
  color: #12324a;
  outline: 2px solid currentColor;
}

@media (prefers-reduced-motion: no-preference) {
  .tai-lieu {
    transition: transform 150ms;
  }
  .tai-lieu:is(:hover, :focus-visible) {
    transform: translateY(-2px);
  }
}
```

Khi người đọc yêu cầu giảm chuyển động, liên kết vẫn đổi nền và có đường viền, đồng thời giữ nguyên vị trí.

## Thực hành

1. Với cài đặt `reduce`, khi Tab tới liên kết thì còn thấy phản hồi nào?
2. Nếu chuyển toàn bộ khối `:focus-visible` vào truy vấn `no-preference`, phản hồi tùy chỉnh nào sẽ mất ở chế độ `reduce`?
3. Hãy mô tả hai lần thử để kiểm tra cả hai chế độ.

### Đáp án gợi ý

1. Vẫn có nền, màu chữ và đường viền do quy tắc cơ bản đặt bên ngoài truy vấn.
2. Mất nền, màu chữ và đường viền tùy chỉnh cho tiêu điểm. Kiểu mặc định của trình duyệt có thể vẫn còn.
3. Chọn `reduce` và dùng Tab để xác nhận thấy tiêu điểm với vị trí ổn định. Chọn `no-preference` rồi lặp lại để thấy thêm dịch chuyển nhẹ.

Xem [cheatsheet của bài](/cheatsheet/css-ton-trong-che-do-giam-chuyen-dong/).
