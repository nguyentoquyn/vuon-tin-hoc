---
title: "Chọn vị trí nét viền so với biên hình"
summary: "Dự đoán kích thước ngoài khi đặt nét viền trong, giữa hoặc ngoài biên hình."
grades: [8]
topic: "Vị trí nét viền trong đồ họa"
keywords: ["lớp 8","nét viền","đồ họa","kích thước"]
---

## Sau bài này

- Phân biệt ba cách đặt nét viền quanh một biên hình học.
- Tính độ rộng vùng bị chiếm để tránh cắt nét khi xuất.

## Vị trí của nét quyết định phần vượt ra ngoài

Với một hình chữ nhật và nét viền đều, đặt viền phía trong có nghĩa là toàn bộ bề dày nét nằm bên trong biên hình. Đặt giữa phân nửa bề dày ra hai phía. Đặt ngoài cho cả bề dày nét ở phía ngoài. Các cách này có thể khác tên hoặc khác hỗ trợ tùy công cụ.

Để ước lượng vùng nhìn thấy theo chiều rộng, tính phần vượt ngoài mép trái và mép phải. Viền đặt giữa dày `t` làm rộng thêm `t/2` mỗi đầu, còn viền ngoài làm rộng thêm `t` mỗi đầu. Bài dùng hình chữ nhật với viền song song các cạnh, bỏ qua sai khác do cách làm tròn điểm ảnh.

## Ví dụ

Một khung đồ họa có hình rộng 80 điểm và nét dày 6 điểm. Viền trong giữ bề rộng ngoài 80. Viền giữa có bề rộng ngoài `80 + 3 + 3 = 86`. Viền ngoài có bề rộng ngoài `80 + 6 + 6 = 92`.

## Tự luyện

1. Hình rộng 120 điểm, viền dày 10 điểm đặt giữa. Tính bề rộng bao ngoài.
2. Hình rộng đúng 100 điểm nằm khít trong khung xuất 100 điểm. Muốn giữ toàn bộ nét và cùng bề rộng ngoài, chọn cách đặt nào?

### Đáp án gợi ý

1. Bề rộng bao ngoài là `120 + 5 + 5 = 130` điểm.
2. Đặt viền trong. Phần nét nằm trong biên hình nên bề rộng ngoài vẫn là 100 điểm.
