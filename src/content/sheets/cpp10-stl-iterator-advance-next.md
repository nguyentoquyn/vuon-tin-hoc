---
title: "Tra nhanh – C++17 – Di chuyển iterator bằng advance và next"
summary: "Tiến hoặc lùi iterator theo cách tương thích với loại iterator."
grades: [10]
topic: "C++17 · iterator"
keywords: ["C++17", "STL", "advance", "next", "iterator"]
lesson: "cpp10-stl-iterator-advance-next"
---

## Ghi nhớ
- advance(it, n) sửa iterator it tại chỗ.
- next(it, n) trả iterator mới và giữ it cũ.
- Forward iterator chỉ hỗ trợ tiến.
- Lùi cần loại bidirectional hoặc random access.
- Dịch k bước random access O(1), map O(k).
- Luôn bảo đảm iterator đích nằm trong range hợp lệ.

Ôn [bài di chuyển iterator bằng advance và next](/bai-hoc/cpp10-stl-iterator-advance-next/).
