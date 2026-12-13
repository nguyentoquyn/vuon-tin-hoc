---
title: "Sự kiện điều khiển câu chuyện tương tác"
summary: "Dùng sự kiện nhấn phím và thông điệp để người xem chủ động điều khiển một câu chuyện trực quan."
grades: [4]
topic: "Làm quen lập trình trực quan"
keywords: ["lớp 4", "lập trình trực quan", "sự kiện", "nhấn phím", "thông điệp"]
---

## Sau bài này

- Phân biệt lệnh chạy khi bắt đầu với lệnh chạy khi có sự kiện.
- Tạo được kịch bản phản hồi khi người dùng nhấn phím.
- Mô tả được cách gửi thông điệp để kích hoạt một phần khác của câu chuyện.

## Sự kiện là tín hiệu bắt đầu một kịch bản

Một nhân vật không nhất thiết phải tự chạy hết chương trình từ trên xuống. **Sự kiện** là tín hiệu khiến một cụm lệnh bắt đầu: bấm cờ xanh, nhấn phím hoặc nhận một thông điệp. Nhờ vậy, người xem có thể chọn lúc câu chuyện tiếp tục.

Hãy tưởng tượng câu chuyện có một nhân vật đang ngủ và một con mèo đi ngang. Ta có thể thiết kế:

```text
khi bấm cờ xanh:
    đặt nhân vật ở vị trí ban đầu
    nói "Nhấn phím cách để đánh thức mình!"

khi nhấn phím cách:
    gửi thông điệp "thuc_day"

khi nhận thông điệp "thuc_day":
    đổi sang hình đang thức
    nói "Chào bạn!"
```

Kịch bản thứ hai và thứ ba được kích hoạt bởi hành động, không phải vì chúng đứng liền ngay dưới kịch bản đầu. Tên thông điệp cần được viết giống nhau ở nơi gửi và nơi nhận.

## Thứ tự và sự kiện phối hợp

Các lệnh bên trong một kịch bản vẫn chạy theo thứ tự từ trên xuống. Sự kiện chỉ quyết định **khi nào** kịch bản đó bắt đầu. Nếu nhấn phím nhiều lần, kịch bản có thể được kích hoạt nhiều lần; hãy thử và quan sát xem nhân vật có nói chồng lên nhau hay không.

Thông điệp hữu ích khi một hành động cần làm nhiều nhân vật phản hồi: ví dụ người chơi nhấn “Bắt đầu”, nhân vật dẫn đường nói câu đầu, rồi nhân vật khác xuất hiện. Hãy dùng tên thông điệp mô tả điều vừa xảy ra, như `bat_dau` hoặc `tim_thay_chia_khoa`.

## Thực hành: câu chuyện có hai lựa chọn

Tạo cảnh có nhân vật đứng trước cửa. Nhấn phím mũi tên trái để gửi thông điệp `chon_trai`, nhấn phím mũi tên phải để gửi `chon_phai`. Mỗi thông điệp khiến nhân vật nói một câu khác nhau. Thử cả hai lựa chọn và nhấn lặp để kiểm tra trạng thái.

## Tự kiểm tra

1. Điều gì làm kịch bản “khi nhấn phím cách” bắt đầu?
2. Một thông điệp gửi tên `mo_cua` có kích hoạt kịch bản đang chờ `dong_cua` không?
3. Các lệnh bên trong cùng một kịch bản chạy theo thứ tự nào?

### Đáp án gợi ý

1. Người dùng nhấn phím cách.
2. Không; tên thông điệp gửi và nhận cần khớp.
3. Theo thứ tự từ trên xuống trong cụm lệnh đó.
