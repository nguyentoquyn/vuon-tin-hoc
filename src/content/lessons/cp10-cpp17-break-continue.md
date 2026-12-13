---
title: "Điều khiển vòng lặp bằng break và continue"
summary: "Thoát vòng lặp sớm với break hoặc bỏ phần còn lại của lượt bằng continue."
grades: [10]
topic: "C++17 · Điều khiển vòng lặp"
keywords: ["C++17", "break", "continue", "vòng lặp", "điều kiện"]
---

## Mục tiêu

- Phân biệt thoát vòng lặp với bỏ qua một lượt.
- Dùng break và continue mà vẫn bảo đảm biến lặp được cập nhật.

## Giải thích

`break` kết thúc ngay vòng lặp hoặc switch gần nhất đang chứa nó; chương trình tiếp tục sau cấu trúc đó. `continue` bỏ phần còn lại của lượt hiện tại rồi chuyển sang lượt kế. Trong vòng for, phần cập nhật vẫn được thực hiện sau continue; trong vòng while, nếu cập nhật nằm ở cuối thân thì continue có thể bỏ qua cập nhật đó và tạo vòng lặp vô hạn.

Trong vòng lặp lồng nhau, break chỉ thoát vòng gần nhất, không tự thoát mọi vòng. Nếu break nằm trong switch bên trong vòng lặp, nó chỉ thoát switch; vòng lặp tiếp tục. Dùng các lệnh này khi chúng làm ý định rõ hơn; nếu nhiều nhánh thoát phức tạp, điều kiện vòng lặp tường minh có thể dễ đọc hơn.

## Ví dụ minh họa

Duyệt dãy đến khi gặp số âm: break dừng toàn bộ vòng for. Số 0 bị bỏ qua bằng continue, còn số dương được cộng.

~~~cpp
long long sum = 0;
for (int x : a) {
    if (x < 0) break;
    if (x == 0) continue;
    sum += x;
}
~~~

## Luyện tập

1. Trong ví dụ, dãy `[2, 0, 3, -1, 8]` cho sum bằng bao nhiêu?
2. Trong `while (i < n) { if (a[i] == 0) continue; ++i; }`, có rủi ro gì khi a[i] bằng 0?

### Đáp án có giải thích

1. sum bằng 5. Hai số 2 và 3 được cộng, 0 bị bỏ qua, còn −1 làm break nên 8 không được xét.
2. continue bỏ qua `++i`; nếu a[i] bằng 0, i không đổi nên điều kiện vẫn giữ và vòng lặp có thể chạy mãi.

[Mở cheatsheet của bài](/cheatsheet/cp10-cpp17-break-continue/)