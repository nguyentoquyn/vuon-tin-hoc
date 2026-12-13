---
title: "Tạo khối lệnh để dùng lại"
summary: "Gom các bước thường lặp thành một khối có tên rõ ràng và đầu vào khi cần."
grades: [8]
topic: "Lập trình trực quan"
keywords: ["lớp 8", "khối lệnh tự tạo", "thủ tục", "tham số", "tái sử dụng"]
---

## Sau bài này

- Nhận ra các nhóm lệnh giống nhau có thể gom thành khối dùng lại.
- Đặt tên khối thể hiện việc khối thực hiện.
- Dùng đầu vào để khối làm việc với nhiều giá trị khác nhau.

## Gom việc lặp thành một khối

Trong chương trình trực quan, các khối do người học tạo thường được gọi là **khối của tôi**, **thủ tục** hoặc **khối tùy chỉnh**. Tên gọi và chức năng cụ thể tùy phần mềm. Ý tưởng chung: đặt một nhóm lệnh sau một cái tên, rồi gọi tên ấy ở nơi cần dùng.

Giả sử trò chơi cần nhân vật nói “Xin chào, An!” rồi “Xin chào, Bình!”. Nếu sao chép nguyên nhóm lệnh, ta phải sửa nhiều nơi khi muốn đổi cách chào. Thay vào đó, tạo khối `chao(ten)`:

```text
định nghĩa chao(ten):
    nói "Xin chào, " + ten

chao("An")
chao("Bình")
```

`ten` là đầu vào (tham số). Mỗi lần gọi khối, ta đưa vào một giá trị khác nhau. Khối chứa cách thực hiện chung; lời gọi cho biết dữ liệu cụ thể.

## Khi nào nên tạo khối?

Hãy tạo khối khi một nhóm lệnh có ý nghĩa riêng, được dùng lặp lại hoặc cần được kiểm tra như một phần độc lập. Đặt tên như `ve_hinh_vuong` hoặc `cap_nhat_diem` giúp người đọc đoán được nhiệm vụ. Không cần gom mọi lệnh nhỏ thành một khối riêng nếu việc đó khiến chương trình khó lần theo.

Một số khối chỉ thực hiện hành động, một số nhận đầu vào; cách trả về kết quả cũng tùy công cụ. Với Scratch, chẳng hạn, khối tùy chỉnh có thể nhận tham số nhưng cơ chế trả về giá trị khác với hàm Python. Hãy dùng đúng khả năng của môi trường đang học.

## Thực hành và tự kiểm tra

Thiết kế khối `ve_doan(do_dai)` để nhân vật đặt bút xuống, đi về phía trước `do_dai` bước rồi nhấc bút lên; sau đó gọi khối với hai độ dài khác nhau.

1. Những lệnh nào trong hai lần vẽ là công việc chung?
2. Vì sao `do_dai` nên là đầu vào thay vì viết cứng một con số?
3. Nêu một khối có thể hữu ích trong trò chơi tính điểm.

### Đáp án gợi ý

1. Nhóm lệnh đặt bút xuống, đi về phía trước rồi nhấc bút lên.
2. Đầu vào cho phép dùng lại khối với độ dài khác nhau mà không phải sao chép và sửa các lệnh bên trong.
3. Ví dụ `cong_diem(so_diem)` hoặc `cap_nhat_thanh_mau(mau_moi)`.
