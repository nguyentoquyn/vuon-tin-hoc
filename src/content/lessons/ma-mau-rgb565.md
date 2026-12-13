---
title: "Gói màu vào 16 bit bằng RGB565"
summary: "Ghép ba kênh màu trong một điểm ảnh và quan sát tác động của việc giảm số mức màu."
grades: [9]
topic: "Biểu diễn dữ liệu ảnh số"
keywords: ["lớp 9","RGB565","16 bit","ghép bit","kênh màu"]
---

## Mục tiêu

- Xác định số bit và phạm vi của từng kênh RGB565.
- Ghép ba giá trị kênh thành một từ 16 bit và tách lại.
- Giải thích vì sao các màu gốc gần nhau có thể cùng mã sau chuyển đổi.

## Ba kênh trong một từ

RGB565 đặt 5 bit đỏ, 6 bit lục và 5 bit lam theo thứ tự từ bit cao đến thấp. Đỏ và lam có các mức từ 0 đến 31. Lục có các mức từ 0 đến 63.

Để ghép, đặt đỏ từ bit 11, lục từ bit 5 và lam từ bit 0. Các vị trí không chồng nhau nên có thể nhân lần lượt với 2048, 32 và 1 rồi cộng. Để tách, viết đủ 16 bit rồi chia thành các nhóm 5, 6, 5.

## Ví dụ ghép giá trị từng kênh

Đỏ 27 viết thành `11011`, lục 16 viết thành `010000` và lam 3 viết thành `00011`. Kết quả ghép là `1101101000000011`, tức `0xDA03`. Kiểm tra bằng `27 × 2048 + 16 × 32 + 3 = 55811`.

Với kênh gốc từ 0 đến 255, có thể đổi bằng cách làm tròn `giá_trị × mức_cao_nhất / 255`. Lục 128 đổi thành 32. Nhiều mức gốc có thể cùng cho một mức mới, nên phần sắc độ đã mất không thể khôi phục chính xác.

## Thực hành

1. Ghép đỏ 5, lục 42, lam 17. Ghi theo nhóm bit rồi đổi sang hệ thập lục phân.
2. Tách ba kênh từ `0x07E0`.
3. Đổi các giá trị gốc (255, 128, 0) theo quy tắc làm tròn. Mã ghép là gì?

### Đáp án gợi ý

1. `00101 101010 10001`, viết liền rồi nhóm bốn bit được `0x2D51`.
2. `00000 111111 00000` cho đỏ 0, lục 63, lam 0.
3. Đỏ 31, lục 32, lam 0. Ghép thành `31 × 2048 + 32 × 32 = 64512 = 0xFC00`.

Xem [cheatsheet của bài](/cheatsheet/ma-mau-rgb565/).
