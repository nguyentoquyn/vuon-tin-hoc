---
title: "Lặp lại để khỏi ghép lệnh dài"
summary: "Dùng vòng lặp trong lập trình khối để vẽ hình và nhận ra cách lặp có số lần xác định."
grades: [5]
topic: "Cấu trúc lặp"
keywords: ["lớp 5", "vòng lặp", "lặp lại", "lập trình trực quan"]
---

## Sau bài này

- Giải thích được vòng lặp giúp tránh viết đi viết lại cùng một nhóm lệnh.
- Chọn được số lần lặp và các lệnh nằm bên trong vòng lặp.
- Dự đoán được kết quả của hình đơn giản trước khi chạy.

## Lặp lại một nhóm lệnh

Khi vẽ hình vuông, nhân vật cần đi thẳng rồi quay ở mỗi cạnh. Vì có bốn cạnh, ta cần thực hiện cùng một cặp hành động bốn lần:

```text
lặp lại 4 lần
    đi thẳng 60 bước
    quay phải 90 độ
```

Hai lệnh thụt vào bên dưới là **thân vòng lặp**. Máy thực hiện cả hai trong mỗi lượt. Vòng lặp kết thúc sau lượt thứ tư rồi chương trình chuyển đến khối tiếp theo.

Nếu không có vòng lặp, phải ghép “đi thẳng” và “quay phải” bốn lần. Viết dài như vậy dễ quên một cạnh hoặc sửa độ dài không đều. Với vòng lặp, chỉ cần thay đổi hai con số để thử hình khác.

## Số lần lặp và góc quay

Để vẽ đa giác đều bằng cách đi quanh các cạnh, mỗi lần quay thường bằng `360° / số cạnh`. Ta quay theo góc ngoài của hình, không phải góc bên trong:

- Hình vuông có 4 cạnh: quay `360° / 4 = 90°` mỗi lần.
- Hình tam giác đều có 3 cạnh: quay `360° / 3 = 120°` mỗi lần.
- Hình sáu cạnh có 6 cạnh: quay `360° / 6 = 60°` mỗi lần.

Độ dài bước quyết định kích thước hình; số lần và góc quay quyết định hình có khép kín hay không. Nếu đổi một con số, hãy dự đoán trước rồi mới chạy để kiểm tra.

## Đếm lượt trong mô phỏng

Mô phỏng dùng vòng lặp để cộng các số theo thứ tự. Chọn **Tính tổng**, giữ `range(1, 5, 1)` và quan sát tổng sau mỗi lần cộng: `1 → 3 → 6 → 10`. Theo dõi biến tổng trước và sau mỗi phép cộng.

Đổi **Dừng trước** thành `1` rồi bấm **Áp dụng** để thấy máy đi thẳng từ bước khởi tạo qua bước kết thúc vòng lặp. Thân vòng lặp không chạy và kết quả vẫn là `0`.

## Thực hành: thay vòng lặp, thay hình

1. Ghép vòng lặp bốn lần với lệnh đi 60 bước và quay 90°.
2. Chạy thử, đếm số cạnh và kiểm tra hình có khép kín không.
3. Đổi thành sáu lần và quay 60°.
4. Thử ba lần và quay 120°. Ghi lại vì sao mỗi hình cần góc quay khác nhau.

Một vòng lặp đời sống có thể là “kiểm tra từng quyển sách trong chồng”. Hãy xác định rõ việc nào lặp lại và khi nào dừng.

## Tự kiểm tra

1. Trong ví dụ hình vuông, mỗi lệnh đi thẳng được thực hiện bao nhiêu lần?
2. Muốn vẽ tam giác đều theo cách đi quanh cạnh, đặt vòng lặp bao nhiêu lần và góc quay bao nhiêu độ?
3. Nếu đặt vòng lặp 4 lần nhưng quên lệnh quay, nhân vật sẽ tạo ra hình gì?

### Đáp án gợi ý

1. Bốn lần, vì cả hai khối trong thân được chạy ở mỗi lượt.
2. Ba lần, mỗi lần quay 120°.
3. Nhân vật đi thẳng bốn đoạn cùng hướng, nên không tạo thành hình vuông.
