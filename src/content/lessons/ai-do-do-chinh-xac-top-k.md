---
title: "Đánh giá nhãn đúng có nằm trong k gợi ý đầu"
summary: "Tính độ chính xác top-k khi hệ thống trả về một danh sách ứng viên đã xếp hạng."
grades: [12]
topic: "Đánh giá dự đoán phân loại có xếp hạng"
keywords: ["lớp 12", "top-k", "độ chính xác", "xếp hạng", "phân loại"]
---

## Mục tiêu

- Xác định lần đúng top-k từ thứ hạng của nhãn thật.
- Tính điểm top-1, top-2 và top-3 trên cùng tập mẫu.
- Giữ số k và quy tắc xử lý đồng điểm giống nhau khi so mô hình.

## Giải thích

Với mỗi mẫu có đúng một nhãn thật, mô hình xếp các nhãn ứng viên theo điểm dự đoán. Ca đó đúng ở top-k nếu nhãn thật xuất hiện trong `k` vị trí đầu. Độ chính xác top-k bằng số ca đúng theo quy tắc này chia số ca được đánh giá.

Vì danh sách top-3 chứa danh sách top-1, điểm top-3 của cùng bảng xếp hạng luôn lớn hơn hoặc bằng top-1. Khi hai nhãn đồng điểm đúng ở ranh giới, dùng một quy tắc thứ tự cố định để kết quả tái lập được.

## Ví dụ

Bốn đồ vật có thứ hạng của nhãn thật lần lượt là `2`, `1`, `5`, `3`. Top-1 đúng ở một mẫu, tức `25%`. Top-2 đúng ở hai mẫu, tức `50%`. Top-3 đúng ở ba mẫu, tức `75%`. Mẫu có nhãn thật hạng 5 chưa xuất hiện trong ba gợi ý đầu.

## Luyện tập

1. Top-4 của bốn mẫu trên bằng bao nhiêu?
2. Hai hệ thống cùng đạt top-3 là 75%, nhưng A đạt top-1 là 50%, B đạt 25%. Chỉ số nào phân biệt được số gợi ý đầu tiên đúng?

## Đáp án gợi ý

1. Vẫn là `75%` vì thêm vị trí thứ 4 chưa chứa nhãn thật của mẫu hạng 5.
2. `Top-1`. A có hai đề xuất đứng đầu đúng và B có một trên bốn mẫu.

Xem [cheatsheet của bài](/cheatsheet/ai-do-do-chinh-xac-top-k/).
