---
title: "Đổi chỗ hai giá trị qua một biến tạm"
summary: "Theo dõi giá trị cũ và mới qua từng phép gán để đổi chỗ hai biến."
grades: [6]
topic: "Hoán đổi bằng biến tạm"
keywords: ["lớp 6","biến tạm","phép gán","hoán đổi"]
---

## Sau bài này

- Giải thích vì sao gán đè có thể làm mất một giá trị.
- Sắp xếp đúng ba bước đổi chỗ bằng biến tạm.

## Cất một giá trị trước khi ghi đè

Trong giả mã, `A ← B` nghĩa là đọc giá trị hiện tại của B và chép vào A. Sau đó A mang giá trị mới còn B giữ nguyên. Muốn đổi chỗ hai giá trị, lưu A vào biến tạm trước, chép B vào A rồi lấy giá trị tạm chép vào B.

Có thể diễn bằng hai thẻ đặt ở hai ô và một ô trống. Mỗi bước chỉ lấy giá trị đang có ở nguồn.

## Ví dụ

Ban đầu A giữ màu đỏ và B giữ màu vàng. Sau `tạm ← A`, ô tạm giữ đỏ. Sau `A ← B`, cả A và B cùng giữ vàng. Sau `B ← tạm`, A giữ vàng còn B giữ đỏ.

## Luyện tập

1. Ban đầu A = 6 và B = 9. Báo giá trị của A và B sau hai lệnh `A ← B` rồi `B ← A`.
2. Viết ba lệnh bắt đầu bằng `tạm ← B` để đổi chỗ thành công.

### Đáp án gợi ý

1. A và B đều bằng 9. Giá trị 6 bị ghi đè ngay ở lệnh đầu.
2. Thực hiện `tạm ← B`, `B ← A`, `A ← tạm`. Kết quả A bằng 9 và B bằng 6.

Xem [cheatsheet Hoán đổi bằng biến tạm](/cheatsheet/doi-cho-hai-gia-tri-voi-bien-tam/).
