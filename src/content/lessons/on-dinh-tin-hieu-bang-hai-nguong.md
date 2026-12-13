---
title: "Dùng hai ngưỡng để đèn ít nhấp nháy"
summary: "Dùng một ngưỡng bật và một ngưỡng tắt để giữ trạng thái khi số đọc dao động nhẹ."
grades: [8]
topic: "Hai ngưỡng chuyển trạng thái cảm biến"
keywords: ["lớp 8","cảm biến","ngưỡng bật","ngưỡng tắt"]
---

## Sau bài này

- Giải thích vì sao một ngưỡng chung có thể làm đèn đổi trạng thái liên tục.
- Tính trạng thái đầu ra từ số đọc và trạng thái trước.

## Vùng ở giữa giữ trạng thái cũ

Với số đọc càng lớn thì trời càng sáng, đặt đèn bật khi giá trị nhỏ hơn hoặc bằng 25 và tắt khi lớn hơn hoặc bằng 35. Khi số đọc nằm giữa 25 và 35, giữ trạng thái trước đó. Đây là cách dùng hai ngưỡng để giảm việc đổi trạng thái do dao động gần một giá trị.

```text
nếu số_đọc ≤ 25: bật đèn
ngược lại nếu số_đọc ≥ 35: tắt đèn
các trường hợp còn lại: giữ trạng thái
```

Khi mô phỏng, ghi trạng thái ban đầu để người đọc có thể tính kết quả từ cùng một dãy.

## Ví dụ

Ban đầu đèn tắt. Dãy `32, 24, 27, 34, 35` cho trạng thái tắt, bật, bật, bật, tắt. Các số 27 và 34 giữ kết quả từ lần bật trước.

## Luyện tập

1. Ban đầu đèn bật. Dãy `34, 35, 30, 25` cho trạng thái nào?
2. Nếu chỉ biết số đọc 30, vì sao chưa suy ra đèn đang bật hay tắt?

### Đáp án gợi ý

1. Lần lượt bật, tắt, tắt, bật.
2. 30 nằm giữa hai ngưỡng, nên cần biết trạng thái của lượt trước.

Xem [cheatsheet Hai ngưỡng chuyển trạng thái cảm biến](/cheatsheet/on-dinh-tin-hieu-bang-hai-nguong/).
