---
title: "Tra nhanh – Sắp xếp trộn (Merge Sort)"
summary: "Nhớ quy trình chia, sắp xếp từng nửa rồi trộn dãy có thứ tự."
grades: [11]
topic: "Cài đặt thuật toán sắp xếp và tìm kiếm"
keywords: ["lớp 11", "merge sort", "chia để trị", "độ phức tạp"]
lesson: "sap-xep-tron"
---

## Quy trình

1. Nếu dãy có không quá một phần tử, trả lại ngay.
2. Chia dãy thành nửa trái và nửa phải.
3. Gọi đệ quy để sắp xếp mỗi nửa.
4. Trộn hai nửa: mỗi lần lấy phần tử đầu nhỏ hơn.
5. Chép phần còn lại vào kết quả.

**Độ phức tạp:** `O(n log n)` thời gian, `O(n)` bộ nhớ phụ. Tính ổn định được giữ nếu khi bằng nhau ta lấy phần tử từ nửa trái trước.

Ôn [bài Sắp xếp trộn](/bai-hoc/sap-xep-tron/).
