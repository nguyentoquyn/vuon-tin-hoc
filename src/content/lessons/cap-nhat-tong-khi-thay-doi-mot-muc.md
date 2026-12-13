---
title: "Cập nhật tổng khi một giá trị bị thay"
summary: "Lấy tổng cũ trừ giá trị trước và cộng giá trị mới, rồi giữ dữ liệu nhất quán sau nhiều lượt."
grades: [9]
topic: "Cập nhật tổng qua lượng thay đổi"
keywords: ["lớp 9","tổng chạy","hiệu giá trị","cập nhật dãy","kiểm tra dữ liệu"]
---

## Mục tiêu

- Tính tổng sau một lần sửa bằng chênh lệch giữa giá trị mới và cũ.
- Theo dõi cùng một vị trí qua nhiều lần cập nhật.

## Giải thích

Sau khi tính tổng ban đầu, khi thay giá trị ở vị trí `i`, đọc `cu = day[i]`. Cập nhật tổng bằng `tong += moi - cu`, rồi lưu `day[i] = moi`. Tổng mới đúng vì mục cũ được trừ đi một lần và mục mới được cộng một lần. Dữ liệu đã lưu dùng cho lần sửa sau.

Chỉ số cần còn nằm trong dãy trước khi đọc mục cũ. Có thể thỉnh thoảng tính tổng lại từ đầu để đối chiếu trong lúc học hoặc gỡ lỗi.

## Ví dụ

Bảng số sản phẩm là `[4, 8, 6]`, tổng 18. Sửa vị trí 1 từ 8 thành 5 cho tổng `18 + 5 - 8 = 15`. Sau đó sửa vị trí 1 thành 7. Giá trị trước lần sửa này là 5 nên tổng mới là `15 + 7 - 5 = 17`.

## Luyện tập

1. Bảng `[3, 5, 3]` được sửa mục đầu thành 8. Tổng mới là bao nhiêu?
2. Nếu sau lượt sửa trên, mục đầu đổi từ 8 thành 2, kết quả nào cho thấy bạn đã quên lưu mục mới ở lượt trước?

### Đáp án gợi ý

1. Tổng cũ là 11. Tổng mới là `11 + 8 - 3 = 16`.
2. Dùng nhầm giá trị cũ 3 sẽ cho `16 + 2 - 3 = 15`. Đúng ra dùng 8, được `16 + 2 - 8 = 10`.

Xem [cheatsheet của bài](/cheatsheet/cap-nhat-tong-khi-thay-doi-mot-muc/).
