---
title: "Tạo nhiều vật thể bằng bản sao Scratch"
summary: "Dùng clone để sinh nhiều vật giống nhau mà không phải tạo từng nhân vật riêng."
grades: [5]
topic: "Lập trình trực quan: nhân bản nhân vật"
keywords: ["lớp 5", "Scratch", "clone", "bản sao", "vật thể"]
---

## Sau bài này

- Mô tả được vì sao bản sao hữu ích khi có nhiều vật giống nhau.
- Tách hành động của bản sao vào sự kiện “khi tôi bắt đầu là bản sao”.
- Xóa bản sao khi nhiệm vụ của nó kết thúc.

## Sinh các vật giống nhau

Một trò chơi hứng sao có thể tạo một bản sao của nhân vật Sao ở vị trí ngẫu nhiên. Trong Scratch, các khối **tạo bản sao của [mình]**, **khi tôi bắt đầu là bản sao** và **xóa bản sao này** giúp làm việc đó.

```text
Kịch bản tạo vật:
    khi bấm cờ xanh
        ẩn
        liên tục
            tạo bản sao của [mình]
            đợi 1 giây

Kịch bản của mỗi bản sao:
    khi tôi bắt đầu là bản sao
        đi tới vị trí ngẫu nhiên
        hiện
        đợi đến khi <chạm [Giỏ]?>
        phát tin [bat_duoc_sao]
        xóa bản sao này
```

Mỗi bản sao chạy kịch bản của riêng nó. Bản gốc được ẩn để người chơi chỉ thấy các ngôi sao được tạo ra. Một thông điệp có thể báo cho nhân vật giỏ cộng điểm; hãy đặt đúng tên tin ở cả chỗ phát và nhận.

## Dùng vừa đủ

Mỗi bản sao thêm một nhân vật đang hoạt động. Nếu tạo liên tục mà không xóa các bản sao cũ, trò chơi có thể chậm và khó theo dõi. Hãy xác định khi nào vật thể hết nhiệm vụ, như bị bắt, ra ngoài sân khấu hoặc hết thời gian.

## Thực hành và tự kiểm tra

Hãy phác thảo trò chơi có các quả bóng xuất hiện rồi rơi xuống. Ghi lúc nào tạo bản sao, lúc nào nó xuất hiện và lúc nào cần xóa.

1. Khối nào chạy riêng cho mỗi bản sao mới?
2. Vì sao cần xóa bản sao sau khi bắt được nó?
3. Nếu nhân vật gốc bị ẩn, bản sao có thể dùng lệnh `hiện` để xuất hiện không?

### Đáp án gợi ý

1. `Khi tôi bắt đầu là bản sao`.
2. Để không giữ lại quá nhiều nhân vật đã hết nhiệm vụ.
3. Có; bản sao có thể tự hiện bằng khối `hiện`.
