---
title: "Tra nhanh – C++17 – Loại phần tử trùng liền kề với unique"
summary: "Kết hợp sort, unique và erase để giữ một bản của mỗi giá trị."
grades: [10]
topic: "C++17 · thuật toán unique"
keywords: ["C++17", "STL", "unique", "erase", "sort"]
lesson: "cpp10-stl-unique-erase-loai-lap-lien-ke"
---

## Ghi nhớ
- unique chỉ gộp phần tử tương đương liền kề.
- unique không sắp xếp trước.
- Muốn khử mọi bản lặp thường sort trước.
- unique trả iterator kết thúc mới nhưng không giảm size.
- erase(newEnd, end()) xóa phần đuôi.
- unique O(n); sort trước O(n log n).

Ôn [bài loại phần tử trùng liền kề với unique](/bai-hoc/cpp10-stl-unique-erase-loai-lap-lien-ke/).
