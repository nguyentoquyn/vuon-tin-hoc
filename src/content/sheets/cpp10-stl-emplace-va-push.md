---
title: "Tra nhanh – C++17 – Chọn emplace_back hay push_back"
summary: "Thêm phần tử vào cuối vector và hiểu chính xác khác biệt giữa hai API."
grades: [10]
topic: "C++17 · vector và tạo đối tượng"
keywords: ["C++17", "STL", "vector", "emplace_back", "push_back"]
lesson: "cpp10-stl-emplace-va-push"
---

## Ghi nhớ
- push_back nhận một đối tượng đã được tạo.
- emplace_back chuyển đối số cho constructor của phần tử.
- emplace_back(4, 9) tạo pair gồm 4 và 9.
- Cả hai có chi phí khấu hao O(1) ở cuối vector.
- Một lần thêm vẫn có thể cấp phát lại và tốn O(n).
- Chọn API cho cú pháp rõ nghĩa; emplace không phải lúc nào cũng nhanh hơn.

Ôn [bài chọn emplace_back hay push_back](/bai-hoc/cpp10-stl-emplace-va-push/).
