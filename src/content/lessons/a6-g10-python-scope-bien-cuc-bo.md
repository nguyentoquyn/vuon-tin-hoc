---
title: "Trace: Phân biệt biến cục bộ và biến bên ngoài"
summary: "Tin học 10 · Phạm vi biến: Tên biến được tạo trong thân hàm thường là
  cục bộ cho lời gọi đó. Tên ở ngoài hàm không tự bị thay đổi khi hàm tạo biến
  cùng tên; phạm vi cần được giải thích theo nơi tên xuất hiện."
grades:
  - 10
topic: Tin học 10 · Phạm vi biến
keywords:
  - lớp 10
  - Tin học 10 · Phạm vi biến
  - thực hành
  - bài luyện
  - Kết nối tri thức
---

## Mục tiêu học tập

- Giải thích được trọng tâm của Tin học 10 · Phạm vi biến.
- Áp dụng kiến thức vào tình huống mới bằng lập luận có thể kiểm tra.
- Tạo được bằng chứng học tập và nêu giới hạn của kết luận.

## Kiến thức trọng tâm

Tên biến được tạo trong thân hàm thường là cục bộ cho lời gọi đó. Tên ở ngoài hàm không tự bị thay đổi khi hàm tạo biến cùng tên; phạm vi cần được giải thích theo nơi tên xuất hiện.

## Ví dụ có hướng giải

Nếu ngoài hàm có `muc=10`, trong hàm gán `muc=3` tạo biến cục bộ; sau khi gọi, biến ngoài vẫn 10 nếu không có thao tác rõ ràng khác.

## Nhiệm vụ luyện tập

Đọc hàm đặt `x=4` rồi trả `x+1`; bên ngoài có `x=20`. Nêu giá trị trả về và x bên ngoài sau gọi.

### Gợi ý đáp án

Hàm trả 5; x bên ngoài vẫn 20 vì phép gán trong hàm tạo biến cục bộ trong tình huống này.

## Tự rà soát

- Không giả định biến ngoài đổi chỉ vì hàm dùng cùng tên.
- Sơ đồ phạm vi và bảng giá trị trước/sau gọi.
- Bài luyện giải thích phạm vi cơ bản, tránh hiệu ứng phụ không cần thiết.
