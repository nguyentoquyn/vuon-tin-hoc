---
title: "CSS Cascade Layers – Sắp xếp độ ưu tiên của các lớp kiểu"
summary: "Dùng các lớp cascade để quản lý quy tắc đến từ nền tảng, thành phần và phần ghi đè."
grades: [10]
topic: "Cách trình duyệt chọn kiểu CSS"
keywords: ["lớp 10","CSS","cascade","layer","specificity"]
---

## Sau bài này
- Nêu được vai trò của cascade layer.
- Dự đoán lớp nào thắng giữa các khai báo bình thường.
- Nhận ra quy tắc không nằm trong layer có vị trí ưu tiên đặc biệt.

## Xếp quy tắc thành lớp có chủ đích

CSS chọn giá trị cuối cùng bằng cascade, có xét nguồn, mức `!important`, layer, độ đặc hiệu và thứ tự xuất hiện. Khai báo các layer trước để đặt thứ tự rõ ràng:

~~~css
@layer reset, components, utilities;

@layer components {
  .notice { color: navy; }
}

@layer utilities {
  .text-alert { color: crimson; }
}
~~~

Với các khai báo bình thường trong các layer này, layer khai báo sau có ưu tiên cao hơn layer trước. Vì vậy nếu cả hai lớp cùng áp dụng lên một phần tử và các tiêu chí khác không làm thay đổi kết quả, `utilities` thắng `components`.

Quy tắc bình thường không thuộc layer có ưu tiên cao hơn quy tắc bình thường trong layer. Với khai báo `!important`, thứ tự ưu tiên giữa các layer đảo ngược; đừng suy từ ví dụ bình thường sang trường hợp quan trọng. Layer giúp kiểm soát cấu trúc cascade, còn độ đặc hiệu và các tiêu chí khác vẫn cần được xét khi so sánh khai báo.

## Luyện tập
1. Với thứ tự `reset, components, utilities`, khai báo bình thường nào thắng nếu hai lớp cùng đặt `color` lên một phần tử?
2. Một quy tắc bình thường ngoài mọi layer xung đột với quy tắc bình thường trong `utilities`. Quy tắc nào có ưu tiên layer cao hơn?

### Đáp án gợi ý
1. Quy tắc trong `utilities`, vì đó là layer được khai báo sau.
2. Quy tắc ngoài layer có ưu tiên cao hơn quy tắc bình thường trong layer.

Tham khảo: [MDN về cascade layers](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade_layers).

Xem [cheatsheet của bài](/cheatsheet/css-cascade-layer-thu-tu-lop/).
---