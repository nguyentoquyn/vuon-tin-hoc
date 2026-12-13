---
title: "Tạo khối lệnh riêng để dùng lại"
summary: "Gom một thao tác nhiều bước vào khối do mình đặt tên rồi gọi lại khi cần."
grades: [5]
topic: "Tuần tự, lặp và rẽ nhánh"
keywords: ["lớp 5", "Scratch", "khối của tôi", "lệnh riêng", "tái sử dụng"]
---

## Sau bài này

- Chọn được nhóm lệnh thường dùng để tạo thành một khối riêng.
- Đặt tên khối theo hành động mà nó thực hiện.
- Phân biệt định nghĩa khối với việc gọi khối để chương trình chạy.

## Gom thao tác thành một khối có tên

Giả sử một trò chơi nhiều lần cần cho nhân vật nháy sáng rồi trở lại bình thường. Thay vì chép lại các bước ở mọi nơi, tạo khối riêng tên `nhay_sang`:

```text
định nghĩa khối nhay_sang
    đổi hiệu ứng sáng thêm 25
    đợi 0,2 giây
    đặt hiệu ứng sáng về 0
```

Khi muốn dùng thao tác đó, gọi `nhay_sang`. Phần định nghĩa mô tả các bước; bản thân việc định nghĩa không tự chạy chúng. Khối chỉ chạy khi một kịch bản gọi đến.

## Chọn tên và phạm vi phù hợp

Một khối nên gom thao tác có mục đích rõ. Tên `lam_viec` quá chung; `dat_nhan_vat_ve_diem_xuat_phat` cho biết tác dụng. Nếu khối nhận thông tin đầu vào, có thể thêm ô tham số, chẳng hạn `di_chuyen(so_buoc)`, rồi dùng giá trị đó trong lệnh di chuyển.

Khối riêng giúp sửa một lần thay vì sửa nhiều bản sao. Nhưng đừng gom quá nhiều việc không liên quan vào cùng một khối, vì khi đó khó biết nó sẽ làm gì.

## Thực hành: bắt đầu lượt mới

Trong một trò chơi, tạo khối `bat_dau_luot` để đặt nhân vật về vị trí xuất phát và xóa hiệu ứng cũ. Gọi khối này khi bấm cờ xanh và khi chơi lại. Kiểm tra cả hai lần cho kết quả khởi đầu giống nhau.

## Tự kiểm tra

1. Khối định nghĩa có tự chạy ngay khi tạo không?
2. Tên nào rõ hơn: `viec_1` hay `dat_lai_diem`?
3. Lợi ích của việc sửa thao tác trong một khối dùng chung là gì?

### Đáp án gợi ý

1. Không; một kịch bản cần gọi khối.
2. `dat_lai_diem` mô tả nhiệm vụ.
3. Chỉ cần sửa một nơi, mọi chỗ gọi khối cùng nhận thay đổi.
