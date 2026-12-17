---
title: "Tra nhanh – C++17 – Chèn có điều kiện bằng try_emplace"
summary: "Thêm cặp vào map mà không thay thế giá trị đã có."
grades: [10]
topic: "C++17 · map và chèn dữ liệu"
keywords: ["C++17", "STL", "try_emplace", "map"]
lesson: "cpp10-stl-map-try-emplace"
---

## Ghi nhớ
- try_emplace chèn khi khóa chưa tồn tại.
- Kết quả gồm iterator và bool báo có chèn hay không.
- Khóa đã có thì mapped value không bị thay thế.
- Mapped object không dựng từ đối số khi khóa đã có.
- Biểu thức đối số vẫn được đánh giá trước lời gọi.
- Chèn vào map tốn O(log n), chưa kể chi phí constructor.

Ôn [bài chèn có điều kiện bằng try_emplace](/bai-hoc/cpp10-stl-map-try-emplace/).
