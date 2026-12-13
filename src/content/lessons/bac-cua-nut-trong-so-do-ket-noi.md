---
title: "Đếm số láng giềng trực tiếp trong một đồ thị"
summary: "Tính bậc của một nút từ các mối liên hệ trực tiếp trong sơ đồ nhỏ."
grades: [8]
topic: "Phân tích quan hệ trực tiếp trong dữ liệu đồ thị"
keywords: ["lớp 8", "đồ thị", "láng giềng", "bậc nút", "quan hệ"]
---

## Sau bài này

- Đếm số đường nối trực tiếp với một nút trong sơ đồ.
- Giải thích bậc của nút trong một đồ thị không có mũi tên.
- Phân biệt số kết nối trực tiếp với số thiết bị có thể đến được qua nhiều bước.

## Bậc đếm những kết nối chạm ngay vào nút

Trong một sơ đồ quan hệ, mỗi nút có thể đại diện cho một người hư cấu hoặc một nhóm; đường nối cho biết hai nút có liên hệ trực tiếp. **Láng giềng** của một nút là các nút nối trực tiếp với nó. **Bậc** của nút là số láng giềng đó.

Bậc không bằng tổng số nút trong toàn sơ đồ. Một nút có ít láng giềng trực tiếp vẫn có thể tới được nhiều nút khác qua trung gian. Bậc cao chỉ cho biết có nhiều liên hệ trực tiếp trong mô hình; nó không đo mức độ thân thiết, uy tín hay ảnh hưởng của một người thật. Khi học, hãy dùng nhãn giả và không thu thập danh sách quan hệ riêng của bạn bè.

## Ví dụ: nhóm dự án hư cấu

Nhóm dùng các mã giả A, B, C, D, E để mô tả ai đã cùng làm việc trực tiếp với ai. Các cặp là A–B, A–C, B–C, C–D và C–E. A có hai láng giềng (B, C), nên bậc là 2. C có bốn láng giềng, nên bậc là 4. D và E mỗi người chỉ có một láng giềng. Cách đếm nói về sơ đồ giả định này, không phải nhận xét hay xếp hạng người thật.

## Luyện tập

Các cặp cùng làm việc trực tiếp là P–Q, P–R, Q–R và R–S. Tính bậc của mỗi nút. Nút nào có nhiều láng giềng nhất? S có quan hệ trực tiếp với Q không? Nêu một lý do nên dùng mã giả thay tên thật trong bài tập.

### Đáp án gợi ý

P có bậc 2; Q có bậc 2; R có bậc 3; S có bậc 1. R có nhiều láng giềng nhất. S không nối trực tiếp với Q, dù có thể tới Q qua R. Mã giả tránh biến mô hình thành danh sách quan hệ của bạn bè thật.
