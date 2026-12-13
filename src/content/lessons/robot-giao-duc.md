---
title: "Lập trình robot giáo dục theo cảm biến"
summary: "Thiết kế quy tắc điều khiển robot bằng cảm biến, điều kiện và lặp trong chuyên đề Khoa học máy tính."
grades: [10]
topic: "Chuyên đề lựa chọn Khoa học máy tính: robot giáo dục"
keywords: ["lớp 10", "robot", "cảm biến", "điều khiển", "chuyên đề tự chọn"]
---

## Sau bài này

- Mô tả được luồng cảm biến → quyết định → hành động của robot.
- Đọc được vòng lặp và điều kiện trong một kịch bản điều khiển.
- Thiết kế được cách thử trong mô phỏng trước khi chạy trên thiết bị thật.

## Robot nhận biết và hành động

Một hệ thống robot giáo dục thường có:

- **Bộ điều khiển** chạy chương trình.
- **Cảm biến** nhận thông tin từ môi trường, chẳng hạn khoảng cách hoặc ánh sáng.
- **Cơ cấu chấp hành** tạo hành động, như động cơ làm bánh xe quay.

Luồng cơ bản là đọc cảm biến, so sánh với điều kiện, rồi gửi lệnh cho động cơ hoặc bộ phận khác. Số đo không phải lúc nào cũng hoàn hảo; mặt sàn, ánh sáng và cách đặt cảm biến có thể làm kết quả đổi.

## Ví dụ: dừng trước vật cản

Đoạn dưới đây là **mã giả**. Tên lệnh cảm biến và động cơ thay đổi theo từng bộ robot:

```text
lặp lại liên tục
    khoảng_cách = đọc cảm biến phía trước
    nếu khoảng_cách < ngưỡng thì
        dừng động cơ
        bật đèn cảnh báo
    ngược lại
        cho động cơ tiến chậm
```

Điều kiện `khoảng_cách < ngưỡng` chia tình huống thành gần và chưa gần. Ngưỡng có thể là 10 cm trong mô phỏng, nhưng không phải con số phù hợp với mọi cảm biến hoặc robot. Nếu chương trình chỉ đọc cảm biến một lần, nó sẽ không nhận ra vật cản xuất hiện sau đó; vì vậy việc đọc được đặt trong vòng lặp.

## Thử từ mô phỏng tới thiết bị

Hãy thử ít nhất hai tình huống trong mô phỏng: không có vật cản và có vật cản gần. Ghi lại số đo, điều kiện được chọn và hành động mong đợi.

Khi dùng robot thật, làm theo hướng dẫn của giáo viên và bộ thiết bị. Bắt đầu ở tốc độ thấp, trong khu vực trống, đặt vật cản mềm và dễ nhìn. Không thử trên cầu thang, gần mép bàn hay nơi có người đi qua. Nếu hành động khác dự đoán, dừng robot rồi kiểm tra từng phần của luồng cảm biến–điều kiện–động cơ.

## Thực hành: phát hiện vạch

Trong mô phỏng hoặc bộ robot được cung cấp, viết mã giả để robot chạy chậm cho tới khi cảm biến nhận ra vạch màu rồi dừng. Lập bảng ghi hai trường hợp “chưa gặp vạch” và “đã gặp vạch”, giá trị cảm biến, nhánh được chọn và hành động. Chưa cần dựa vào tên lệnh riêng của nhà sản xuất.

## Tự kiểm tra

1. Cảm biến cung cấp đầu vào hay tạo đầu ra?
2. Động cơ là cảm biến hay cơ cấu chấp hành?
3. Vì sao nên lặp việc đọc cảm biến?

### Đáp án gợi ý

1. Đầu vào.
2. Cơ cấu chấp hành, tức bộ phận tạo hành động.
3. Để chương trình nhận ra khi môi trường thay đổi và cập nhật quyết định.
