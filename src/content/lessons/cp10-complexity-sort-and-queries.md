---
title: "Khi nào nên sắp xếp trước khi tìm kiếm nhiều lần?"
summary: "So sánh sắp xếp một lần rồi tìm nhiều lần với việc lặp lại bước sắp xếp."
grades: [10]
topic: "Độ phức tạp · Sắp xếp và truy vấn"
keywords: ["C++17", "độ phức tạp", "std::sort", "lower_bound", "truy vấn"]
---

## Mục tiêu

- Cộng thời gian tiền xử lý với thời gian của q truy vấn.
- Tránh sắp xếp lại cùng dữ liệu trước từng truy vấn.

## Giải thích

Sắp xếp n phần tử một lần tốn O(n log n). Sau đó, mỗi `lower_bound` trên vector tăng tốn O(log n), nên q truy vấn tốn O(q log n). Tổng là O(n log n + q log n), cộng cả đọc đầu vào O(n+q) nếu cần ghi chi tiết.

Nếu sắp xếp lại vector trước từng truy vấn, phần sắp xếp thành O(q n log n), thường lãng phí. Với n = 0, không có phần tử để tìm; khi n > 0, cách viết log n phù hợp, còn mô tả tổng quát có thể dùng log(n+1).

## Ví dụ minh họa

Với n = 100000 và q = 100000, sắp xếp một lần rồi nhị phân hóa truy vấn cần cỡ n log n + q log n thao tác, thay vì sắp xếp toàn dãy cho từng truy vấn.

~~~cpp
std::sort(a.begin(), a.end());
for (int i = 0; i < q; ++i) {
    int x;
    std::cin >> x;
    auto it = std::lower_bound(a.begin(), a.end(), x);
}
~~~

## Luyện tập

1. Nếu sắp xếp một lần rồi trả lời q truy vấn nhị phân, thời gian chính là biểu thức nào?
2. Nếu đặt `sort` bên trong vòng lặp q truy vấn, riêng phần sắp xếp tốn cỡ nào?

### Đáp án có giải thích

1. O(n log n + q log n), chưa kể O(n+q) để đọc dữ liệu nếu muốn ghi đầy đủ.
2. O(q n log n), vì mỗi truy vấn lại sắp xếp n phần tử. Nên tiền xử lý một lần trước vòng truy vấn.

[Mở cheatsheet của bài](/cheatsheet/cp10-complexity-sort-and-queries/)