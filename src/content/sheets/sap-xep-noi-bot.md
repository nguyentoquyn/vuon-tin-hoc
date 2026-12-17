---
title: "Tra nhanh – Sắp xếp nổi bọt (Bubble Sort)"
summary: "Nhớ cách so sánh cặp kề, đổi chỗ và thu hẹp vùng cần xét sau mỗi lượt."
grades: [7]
topic: "Thuật toán sắp xếp"
keywords: ["lớp 7", "sắp xếp nổi bọt", "đổi chỗ", "dãy số"]
lesson: "sap-xep-noi-bot"
---

## Quy tắc

1. Đi từ trái sang phải trong vùng chưa xếp.
2. So hai phần tử kề nhau.
3. Nếu phần tử trái lớn hơn phần tử phải thì đổi chỗ.
4. Sau mỗi lượt, phần tử lớn nhất chưa xếp đã về cuối; giảm vùng xét một ô.

## Mã giả

```text
với lượt = 0 đến n - 2:
    với i = 0 đến n - 2 - lượt:
        nếu ds[i] > ds[i + 1]: đổi chỗ
```

Ví dụ `[4, 1, 3]`: lượt đầu so `4–1` → `[1, 4, 3]`, rồi `4–3` → `[1, 3, 4]`. Giá trị lớn nhất nổi về cuối.

## Tự kiểm tra

- Dãy rỗng hoặc một phần tử đã được xếp; không cần lượt so sánh.
- Chỉ đổi khi `>` nếu xếp tăng dần; số bằng nhau không cần đổi.
- Mô phỏng với dãy ngắn trước khi viết chương trình.

Ôn [bài Sắp xếp nổi bọt](/bai-hoc/sap-xep-noi-bot/) và so sánh với [bài Tìm kiếm](/bai-hoc/tim-kiem/).
