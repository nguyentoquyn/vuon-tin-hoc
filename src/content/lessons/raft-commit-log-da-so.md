---
title: "Raft xác nhận mục nhật ký bằng đa số"
summary: "Theo dõi leader, term và bản sao mục nhật ký để xác định khi nào một cập nhật được cam kết."
grades: [12]
topic: "Đồng thuận và sao chép nhật ký"
keywords: ["lớp 12", "Raft", "leader", "log replication", "đa số"]
---

## Mục tiêu

- Đọc term để phân biệt các nhiệm kỳ leader.
- Xác định một mục nhật ký được sao chép tới đủ đa số máy hay chưa.
- Giải thích vì sao một nhóm nhỏ bị tách mạng không thể tự cam kết cập nhật.

## Ghi cùng thứ tự trên nhiều máy

Raft là một giao thức đồng thuận cho một nhóm máy. Trong mỗi term, các máy chọn một leader; leader nhận lệnh và gửi mục nhật ký cho các máy còn lại. Một mục được xem là đã cam kết khi được lưu trên đa số máy theo quy tắc của giao thức. Leader mới trao đổi term và nhật ký để tiếp tục từ lịch sử phù hợp.

Đa số của năm máy là ba. Nếu ba máy có thể trao đổi, một phía có thể đạt đa số; nhóm chỉ có hai máy thì không thể tự cam kết mục mới. Điều này ngăn hai nhóm nhỏ cùng tự tuyên bố lịch sử đã cam kết, nhưng đổi lại hệ thống có thể ngừng ghi khi không đủ đa số.

## Ví dụ

Nhóm có năm máy A, B, C, D, E. Leader A gửi mục x=7. A, B và C lưu mục đó, đạt ba bản sao nên có đa số. Nếu mạng tách thành nhóm {A,B} và {C,D,E}, chỉ nhóm ba máy có thể bầu leader mới và cam kết mục khác; nhóm hai máy thiếu đa số.

## Luyện tập

1. Một cụm có bảy máy. Cần bao nhiêu máy lưu một mục để đạt đa số?
2. Năm máy bị chia thành nhóm hai và ba. Vì sao nhóm hai không nên xác nhận cập nhật như đã cam kết?

## Đáp án gợi ý

1. Bốn máy, vì đa số nghiêm ngặt của bảy là bốn.
2. Hai máy không đạt đa số ba; nếu vẫn cam kết, lịch sử có thể xung đột với phía còn lại.

Xem [cheatsheet của bài](/cheatsheet/raft-commit-log-da-so/).
