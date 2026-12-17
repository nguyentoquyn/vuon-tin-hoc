---
title: "Tra nhanh – Sắp xếp nhanh với phân hoạch 3 vùng (Quick Sort)"
summary: "Chọn chốt, phân hoạch, sắp xếp đệ quy hai phần và ghi nhớ trường hợp xấu."
grades: [11]
topic: "Cài đặt thuật toán sắp xếp và tìm kiếm"
keywords: ["lớp 11", "quicksort", "pivot", "phân hoạch"]
lesson: "quicksort-phan-hoach"
---

## Quy trình

1. Dãy dài không quá 1: trả về.
2. Chọn chốt.
3. Chia thành phần nhỏ hơn, bằng chốt và lớn hơn.
4. Sắp xếp đệ quy các phần chưa có thứ tự.
5. Ghép kết quả; giữ nguyên số lần xuất hiện của giá trị trùng.

- Trung bình: `O(n log n)`.
- Chia rất lệch nhiều lần: xấu nhất `O(n²)`.
- Cách cài đặt tạo danh sách mới dùng thêm bộ nhớ; thư viện có thể dùng cách khác.

Ôn [bài Quicksort](/bai-hoc/quicksort-phan-hoach/).
