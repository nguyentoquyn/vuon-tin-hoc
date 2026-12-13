---
title: "Ghép một sự kiện với mốc giải quyết sau đó"
summary: "Dùng mã vụ việc và thứ tự thời gian để nối yêu cầu với lần đóng phù hợp."
grades: [7]
topic: "Ghép cặp mở và đóng trong nhật ký"
keywords: ["lớp 7","nhật ký","mở việc","đóng việc"]
---

## Sau bài này

- Dùng mã vụ việc để ghép mốc mở với đúng mốc đóng.
- Nhận ra một dòng đóng có thể thiếu dòng mở trong phần nhật ký đã xuất.

## Kiến thức

Mỗi vụ việc trong bài thực hành có một mã và tối đa một cặp mở, đóng. Đọc theo thời gian. Khi mở, đưa mã vào danh sách đang chờ. Khi gặp đóng với đúng mã, bỏ mã khỏi danh sách và tính thời gian đã mở nếu biết hai mốc. Dòng đóng đến khi mã chưa mở cần được kiểm với phần nhật ký trước đó.

## Ví dụ

Dòng 8:00 mở A, 8:05 mở B, 8:08 đóng B, 8:10 đóng A. B đã mở 3 phút, A mở 10 phút. Hai vụ đóng theo thứ tự khác lúc mở.

## Tự luyện

1. Nếu cuối phần trích còn A đã mở mà chưa có dòng đóng, em kết luận gì?
2. Dòng 9:00 đóng C xuất hiện trước mọi dòng mở C trong phần dữ liệu. Có thể tính thời lượng C không?

### Đáp án gợi ý

1. A chưa có mốc đóng trong phần trích. Có thể còn đang mở hoặc mốc đóng nằm sau phần đã xuất.
2. Chưa đủ mốc. Kiểm nhật ký trước 9:00 để tìm mốc mở.
