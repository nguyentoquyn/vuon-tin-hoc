---
title: "Tra nhanh – Khi nào nên sắp xếp trước khi tìm kiếm nhiều lần?"
summary: "So sánh sắp xếp một lần rồi tìm nhiều lần với việc lặp lại bước sắp xếp."
grades: [10]
topic: "Độ phức tạp · Sắp xếp và truy vấn"
keywords: ["C++17", "độ phức tạp", "std::sort", "lower_bound", "truy vấn"]
lesson: "cp10-complexity-sort-and-queries"
---

## Tra nhanh

- Sắp xếp n phần tử một lần: O(n log n).
- Một tìm kiếm nhị phân: O(log n).
- q truy vấn tốn O(q log n) sau tiền xử lý.
- Cộng các giai đoạn để ra tổng thời gian.
- Không lặp lại sort trong vòng truy vấn nếu không cần.
- Vector chứa n phần tử cần O(n) bộ nhớ.

[Ôn bài học Tính chi phí sắp xếp và nhiều truy vấn](/bai-hoc/cp10-complexity-sort-and-queries/)