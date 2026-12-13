---
title: "Tạo bản dựng có thể tái lập từ cùng nguồn"
summary: "Kiểm tra liệu cùng mã nguồn, phụ thuộc và công cụ có tạo đúng một gói đầu ra hay không."
grades: [11]
topic: "Kỹ thuật phần mềm: bản dựng tái lập"
keywords: ["lớp 11", "reproducible builds", "bản dựng", "phụ thuộc", "mã băm"]
---

## Mục tiêu

1. Nêu những đầu vào cần cố định khi tái tạo một bản dựng.
2. So mã băm đầu ra từ hai môi trường độc lập.
3. Giải thích mã băm trùng hỗ trợ kiểm chứng nhưng cần bảo vệ nguồn và quy trình.

## Kiến thức

Bản dựng tái lập hướng tới việc cùng mã nguồn, phụ thuộc, phiên bản công cụ và cấu hình tạo ra cùng một artifact byte-for-byte. Nếu hai môi trường độc lập cho cùng mã băm, điều đó hỗ trợ kiểm tra rằng gói phát hành tương ứng với quy trình đã mô tả. Để đạt được cần loại thời gian hoặc đường dẫn thay đổi ngẫu nhiên, cố định phụ thuộc và ghi lại công cụ. Mã băm không chứng minh mã nguồn an toàn; nó chỉ so sánh nội dung đầu ra.

## Ví dụ

Hai máy CI dựng cùng commit với cùng phiên bản compiler và lockfile. Mã băm SHA-256 của gói giống nhau; nếu khác, nhóm so thời gian nhúng, thứ tự tệp hoặc công cụ chưa được cố định.

## Luyện tập

1. Nếu hai gói có mã băm khác nhau, có thể kết luận mã nguồn chắc chắn khác không?
2. Ngoài mã nguồn, nêu hai đầu vào cần cố định để dễ tái lập bản dựng.

### Đáp án gợi ý

1. Không; công cụ, cấu hình, thứ tự tệp hoặc metadata thời gian cũng có thể làm gói khác.
2. Phiên bản compiler/build tool, phụ thuộc hoặc cấu hình môi trường.

Xem [cheatsheet của bài](/cheatsheet/ban-dung-lap-lai-tu-ma-nguon/).

