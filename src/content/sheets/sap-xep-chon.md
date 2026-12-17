---
title: "Tra nhanh – Sắp xếp chọn (Selection Sort)"
summary: "Mỗi lượt tìm số nhỏ nhất ở đoạn chưa xếp và đưa nó về đầu đoạn."
grades: [7]
topic: "Thuật toán sắp xếp"
keywords: ["lớp 7", "sắp xếp chọn", "selection sort", "đoạn chưa xếp"]
lesson: "sap-xep-chon"
---

## Quy trình mỗi lượt

1. Đánh dấu phần đầu đã xếp.
2. Tìm số nhỏ nhất trong phần chưa xếp.
3. Đổi số nhỏ nhất với phần tử đầu tiên chưa xếp.
4. Tăng độ dài đoạn đã xếp thêm một ô.

```text
đoạn đã xếp | đoạn chưa xếp
[1, 4]       | [7, 5, 6]
```

- Tìm nhỏ nhất trong **đoạn chưa xếp**, không phải toàn dãy.
- Dãy dài `n` cần khoảng `n²` so sánh trong cách cơ bản.
- Có thể chỉ cần tối đa `n - 1` lần đổi chỗ.

Ôn [bài Sắp xếp chọn](/bai-hoc/sap-xep-chon/) và so với [Sắp xếp nổi bọt](/bai-hoc/sap-xep-noi-bot/).
