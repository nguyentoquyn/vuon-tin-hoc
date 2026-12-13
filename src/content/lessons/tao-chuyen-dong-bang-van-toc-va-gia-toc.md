---
title: "Làm nhân vật tăng tốc qua từng lượt"
summary: "Dùng hai biến cho vị trí và vận tốc để mô phỏng một vật tăng tốc."
grades: [8]
topic: "Vận tốc và gia tốc trong hoạt cảnh"
keywords: ["lớp 8","vận tốc","gia tốc","cập nhật tọa độ"]
---

## Sau bài này

- Phân biệt giá trị vị trí, vận tốc và lượng tăng vận tốc.
- Lập bảng cập nhật trong vài lượt theo một thứ tự cố định.

## Tăng vận tốc rồi dịch chuyển

Trong mô hình chạy theo lượt, vị trí `x` là tọa độ. Vận tốc `v` là số ô dịch chuyển trong lượt. Gia tốc `a` là lượng thêm vào vận tốc mỗi lượt. Chọn một thứ tự và dùng đều trong tất cả lượt. Ở đây ta cập nhật `v` trước rồi cập nhật `x`.

```text
mỗi lượt
    v ← v + a
    x ← x + v
```

Nếu muốn vận tốc tối đa 5 ô mỗi lượt, giới hạn `v` trước khi cộng vào `x`.

## Ví dụ

Ban đầu `x = 0`, `v = 0`, `a = 1`. Trong ba lượt, vận tốc là 1, 2, 3 và vị trí là 1, 3, 6. Mỗi lượt dịch xa hơn một ô so với lượt trước.

## Luyện tập

1. Ban đầu `x = 5`, `v = 1`, `a = 2`. Sau hai lượt, `x` và `v` bằng bao nhiêu?
2. `v` đang bằng 4, `a = 2` và vận tốc tối đa bằng 5. Lượt tới cộng mấy ô vào vị trí?

### Đáp án gợi ý

1. Lượt một `v = 3`, `x = 8`. Lượt hai `v = 5`, `x = 13`.
2. Giới hạn vận tốc mới ở 5 nên cộng 5 ô.

Xem [cheatsheet Vận tốc và gia tốc trong hoạt cảnh](/cheatsheet/tao-chuyen-dong-bang-van-toc-va-gia-toc/).
