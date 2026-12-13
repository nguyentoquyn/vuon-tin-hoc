---
title: "Cho nhân vật phối hợp bằng thông điệp Scratch"
summary: "Dùng phát tin và nhận tin để đồng bộ cảnh chơi giữa nhiều nhân vật."
grades: [4]
topic: "Lập trình trực quan: phát thông điệp giữa nhân vật"
keywords: ["lớp 4", "Scratch", "phát thông điệp", "nhận thông điệp", "đồng bộ"]
---

## Sau bài này

- Giải thích vai trò của khối phát thông điệp và khối khi nhận tin.
- Tách hành động của từng nhân vật thành script riêng.
- Dùng `phát tin và đợi` khi cần chờ các script nhận tin hoàn tất.

## Người đưa tin giữa các nhân vật

Một sân khấu có thể có nhiều nhân vật. Ta dùng tên thông điệp để báo cho các script biết lúc nào bắt đầu.

```text
Nhân vật Nút:
    khi nhấn vào nhân vật này
        phát tin [bat_dau]

Nhân vật Thỏ:
    khi nhận tin [bat_dau]
        nói [Bắt đầu tìm cà rốt!]

Sân khấu:
    khi nhận tin [bat_dau]
        chuyển phông nền sang [Khu vườn]
```

Khi phát `bat_dau`, mọi script có sự kiện “khi nhận tin [bat_dau]” đều có thể chạy. Nếu đổi tên tin ở nơi phát mà quên đổi ở nơi nhận, nhân vật sẽ không phản ứng.

## Phát tin hay phát tin và đợi?

- **Phát tin:** gửi thông báo rồi script phát tin tiếp tục ngay.
- **Phát tin và đợi:** đợi các script nhận tin kết thúc rồi mới chạy khối kế tiếp.

Dùng tên ngắn, dễ hiểu như `bat_dau`, `ket_thuc`, `doi_canh`. Mỗi lần bấm thử, kiểm tra xem các nhân vật có phản hồi đúng một lần.

## Tự kiểm tra

Một nhân vật phát `doi_canh`, còn sân khấu nhận `doi-canh`.

1. Hai tên này có khớp nhau không?
2. Nên dùng khối nào nếu người phát cần chờ nhân vật hoàn tất hoạt ảnh?
3. Nêu hai script có thể cùng nhận một tin.

### Đáp án gợi ý

1. Không; dấu gạch dưới và gạch nối khác nhau.
2. `phát tin và đợi`.
3. Nhân vật đổi tư thế và sân khấu đổi phông nền.
