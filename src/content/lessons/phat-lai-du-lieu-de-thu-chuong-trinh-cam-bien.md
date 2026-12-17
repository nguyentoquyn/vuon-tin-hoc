---
title: "Kiểm thử chương trình bằng dữ liệu cảm biến đã ghi"
summary: "Thay số đọc trực tiếp bằng một dãy biết trước để so kết quả giữa các lần thử."
grades: [8]
topic: "Phát lại dữ liệu cảm biến để kiểm thử"
keywords: ["lớp 8","cảm biến","dãy đầu vào","phát lại"]
---

## Sau bài này

- Dựng đầu vào phát lại có thứ tự và khoảng thời gian xác định.
- Tính kết quả chờ đợi và so hai phiên bản với cùng dãy đo.

## Giữ đầu vào giống nhau giữa hai lần chạy

Khi thử với cảm biến thật, các số đọc giữa hai lần khó giống hệt. Có thể lưu một dãy nhỏ gồm thời điểm và giá trị rồi cho chương trình lấy từng mục từ dãy theo thứ tự. Nếu chương trình dùng thời gian, phát cùng khoảng cách giữa các lần đọc hoặc mô phỏng đồng hồ.

Đặt lại trạng thái chương trình trước mỗi lần. Ghi sẵn kết quả mong đợi để phát hiện chỗ sai. Sau đó thử thêm với thiết bị thật để kiểm kết nối và hành vi ngoài dãy mẫu.

## Ví dụ

Quy tắc bật đèn nếu số đọc dưới 30. Phát dãy `35, 28, 30, 22` ở các giây liên tiếp. Kết quả chờ đợi là tắt, bật, tắt, bật.

## Luyện tập

1. Với cùng quy tắc, dãy `29, 30, 31` cho trạng thái nào?
2. Hai phiên bản cho kết quả khác nhau ở số 30. Em nên ghi điều gì để nhóm dễ kiểm?

### Đáp án gợi ý

1. Kết quả là bật, tắt, tắt.
2. Ghi dãy, thời điểm nếu có, số đọc 30, quy tắc “dưới 30” và kết quả của hai phiên bản.

Xem [cheatsheet Phát lại dữ liệu cảm biến để kiểm thử](/cheatsheet/phat-lai-du-lieu-de-thu-chuong-trinh-cam-bien/).
