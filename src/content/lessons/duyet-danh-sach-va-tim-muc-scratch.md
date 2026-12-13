---
title: "Duyệt danh sách để tìm một mục trong Scratch"
summary: "Kiểm tra lần lượt các mục của danh sách bằng bộ đếm và dừng khi tìm thấy kết quả."
grades: [5]
topic: "Lập trình trực quan: xử lý danh sách"
keywords: ["lớp 5", "Scratch", "danh sách", "duyệt", "tìm kiếm", "bộ đếm"]
---

## Sau bài này

- Duyệt từng vị trí trong danh sách bằng biến chỉ số.
- So sánh mục hiện tại với giá trị cần tìm.
- Tránh đọc vượt quá số mục đang có.

## Tìm từng mục theo thứ tự

Giả sử danh sách `mon_an` chứa nhiều tên món. Ta đặt `vi_tri` bằng 1, rồi lần lượt đọc mục ở vị trí đó. Sau mỗi lần không khớp, tăng `vi_tri` thêm 1. Dừng khi tìm thấy tên hoặc khi đã xem hết danh sách.

```text
đặt vi_tri thành 1
đặt da_tim_thay thành sai
lặp lại cho đến khi <vi_tri > độ dài của mon_an hoặc da_tim_thay = đúng>
    nếu <mục vi_tri của mon_an = "bánh mì">
        đặt da_tim_thay thành đúng
    nếu không
        thay đổi vi_tri một lượng 1
```

Scratch có thể biểu diễn điều kiện kết hợp bằng khối `hoặc`. Vì danh sách bắt đầu ở vị trí 1, điều kiện dừng `vi_tri > độ dài` ngăn chương trình đọc ra ngoài danh sách. Nếu danh sách rỗng, độ dài bằng 0 nên vòng lặp dừng ngay.

## Báo kết quả

Sau vòng lặp, nếu `da_tim_thay` là đúng thì thông báo đã có món cần tìm. Nếu vẫn sai, người dùng đã kiểm tra hết danh sách mà chưa thấy mục tiêu.

## Luyện tập

Tạo danh sách ba con vật và tìm `mèo`. Thử tìm một tên không có trong danh sách, rồi thử danh sách rỗng.

1. Vì sao vị trí ban đầu là 1 trong Scratch?
2. Khi nào tăng `vi_tri`?
3. Điều kiện nào ngăn truy cập vượt độ dài danh sách?

### Đáp án gợi ý

1. Scratch đánh số mục từ 1.
2. Khi mục hiện tại chưa khớp với mục tiêu.
3. Dừng khi `vi_tri` lớn hơn độ dài danh sách.
