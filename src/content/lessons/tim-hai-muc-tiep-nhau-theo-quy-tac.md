---
title: "Đối chiếu từng cặp liền nhau trong dãy"
summary: "Đánh dấu những vị trí có khoảng cách giữa hai mục liền nhau vượt quá giới hạn."
grades: [6]
topic: "Thuật toán kiểm tra khoảng cách liền kề"
keywords: ["lớp 6","cặp liền nhau","khoảng cách","vị trí"]
---

## Sau bài này

- Chỉ ra các cặp liền nhau trong một danh sách tăng dần.
- Tính khoảng cách cho mỗi cặp và báo đúng vị trí khi vượt ngưỡng.

## Lưu một mục để so với mục kế tiếp

Trong một danh sách các mốc được ghi theo thứ tự tăng dần, khoảng cách giữa hai mục kề nhau bằng mốc sau trừ mốc trước. Lưu mốc đầu vào ô `trước`. Đọc mốc tiếp theo, tính hiệu và ghi cặp nếu hiệu vượt giới hạn. Sau đó gán mốc vừa đọc vào ô `trước` để chuẩn bị cho cặp tiếp theo.

Một danh sách `n` mục có `n − 1` cặp liền nhau nếu `n ≥ 1`. Danh sách rỗng hoặc chỉ có một mốc tạo ra 0 cặp. Viết rõ quy định dùng “vượt” (`>`) hay “từ ngưỡng trở lên” (`≥`) để xử lí chính xác khi hiệu bằng ngưỡng.

## Ví dụ

Bốn bảng chỉ dẫn trong sân mô phỏng đặt ở các mốc `3, 7, 12, 16` mét dọc một vạch. Yêu cầu đánh dấu khoảng nào dài hơn 4 mét. Các hiệu là 4, 5, 4, nên chỉ báo cặp từ mốc 7 tới mốc 12.

## Tự luyện

1. Duyệt dãy `0, 3, 8, 9, 15` với ngưỡng `> 4`. Nêu các cặp được đánh dấu theo thứ tự.
2. Nếu đổi ngưỡng thành `≥ 4`, ví dụ trong bài có bao nhiêu cặp được đánh dấu?

### Đáp án gợi ý

1. `(3, 8)` có hiệu 5 và `(9, 15)` có hiệu 6.
2. Đủ cả 3 cặp vì các hiệu lần lượt là 4, 5, 4.
