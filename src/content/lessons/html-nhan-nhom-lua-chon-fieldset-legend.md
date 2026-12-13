---
title: "Đặt tên cho cả nhóm lựa chọn trong biểu mẫu HTML"
summary: "Dùng fieldset và legend để gắn câu hỏi chung với từng lựa chọn có nhãn."
grades: [9]
topic: "Nhóm điều khiển biểu mẫu dễ truy cập"
keywords: ["lớp 9", "HTML", "fieldset", "legend", "radio", "nhãn"]
---

## Mục tiêu

- Dùng `fieldset` và `legend` để xác định một nhóm câu hỏi.
- Gắn nhãn riêng cho từng lựa chọn trong nhóm.
- Giữ các nhóm radio độc lập bằng tên trường khác nhau.

## Giải thích

Các lựa chọn như “Sáng” và “Chiều” cần đi kèm câu hỏi để có nghĩa. `<fieldset>` nhóm các ô lựa chọn, còn `<legend>` đứng đầu nhóm cho biết câu hỏi chung. Mỗi ô vẫn có `<label>` riêng để người dùng nhận ra từng phương án.

Trong một biểu mẫu, các ô radio cùng nhóm lựa chọn dùng chung `name`. Khi chọn một ô, lựa chọn cũ của nhóm bị bỏ. Nhóm câu hỏi khác dùng `name` khác để giữ lựa chọn riêng.

## Ví dụ

Phiếu đăng ký tham quan hỏi người đi muốn chọn buổi nào.

```html
<fieldset>
  <legend>Chọn buổi tham quan</legend>
  <input type="radio" name="buoi" id="buoi-sang" value="sang">
  <label for="buoi-sang">Sáng</label>
  <input type="radio" name="buoi" id="buoi-chieu" value="chieu">
  <label for="buoi-chieu">Chiều</label>
</fieldset>
```

Dòng `legend` giải thích hai nhãn ngắn đang dùng cho câu hỏi nào.

## Luyện tập

1. Nếu thêm nhóm radio hỏi “Chọn điểm tập trung”, nhóm đó nên dùng `name` nào?
2. Một nút radio có `id="cong-b"`. Thuộc tính nào trên nhãn liên kết nó với ô này?

## Đáp án gợi ý

1. Dùng một tên khác, chẳng hạn `name="diem-tap-trung"`, trên mọi radio của nhóm mới.
2. Nhãn dùng `for="cong-b"`.

Xem [cheatsheet của bài](/cheatsheet/html-nhan-nhom-lua-chon-fieldset-legend/).
