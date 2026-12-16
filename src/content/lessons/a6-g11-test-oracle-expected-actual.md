---
title: "Kiểm thử: Viết kết quả mong đợi trước khi chạy"
summary: "Tin học 11 CS · Kiểm thử chương trình: Một ca kiểm thử cần đầu vào,
  kết quả mong đợi và kết quả thực tế. Oracle là căn cứ xác định đúng sai; nếu
  không biết kỳ vọng trước, người học dễ chấp nhận đầu ra sai."
grades:
  - 11
topic: Tin học 11 CS · Kiểm thử chương trình
keywords:
  - lớp 11
  - Tin học 11 CS · Kiểm thử chương trình
  - thực hành
  - bài luyện
  - Kết nối tri thức
---

## Mục tiêu học tập

- Giải thích được trọng tâm của Tin học 11 CS · Kiểm thử chương trình.
- Áp dụng kiến thức vào tình huống mới bằng lập luận có thể kiểm tra.
- Tạo được bằng chứng học tập và nêu giới hạn của kết luận.

## Kiến thức trọng tâm

Một ca kiểm thử cần đầu vào, kết quả mong đợi và kết quả thực tế. Oracle là căn cứ xác định đúng sai; nếu không biết kỳ vọng trước, người học dễ chấp nhận đầu ra sai.

## Ví dụ có hướng giải

Hàm tìm phần tử trong dãy rỗng nên trả quy ước “không tìm thấy”. Ghi kỳ vọng trước khi chạy ngăn việc coi lỗi truy cập là kết quả chấp nhận.

## Nhiệm vụ luyện tập

Tạo 4 ca cho hàm trả số lớn nhất của danh sách, gồm danh sách có âm và danh sách rỗng.

### Gợi ý đáp án

Ví dụ: `[3,8,2]→8`, `[-5,-2]→-2`, `[7]→7`, `[]` theo hợp đồng đã chọn (báo lỗi/None). Cần nêu hợp đồng cho rỗng.

## Tự rà soát

- Kết quả mong đợi không được suy ra từ chương trình đang kiểm tra.
- Bảng input–expected–actual–status.
- Ví dụ giả lập; hợp đồng rỗng tùy yêu cầu bài.
