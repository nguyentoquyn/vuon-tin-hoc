---
title: "Chọn biến dùng chung hay riêng cho từng nhân vật"
summary: "Phân biệt biến cho mọi nhân vật với biến chỉ thuộc một nhân vật trong Scratch."
grades: [5]
topic: "Lập trình trực quan: phạm vi biến"
keywords: ["lớp 5", "Scratch", "biến dùng chung", "biến riêng", "phạm vi"]
---

## Sau bài này

- Phân biệt biến “cho tất cả nhân vật” với biến “chỉ cho nhân vật này”.
- Chọn đúng phạm vi cho điểm chung hoặc trạng thái riêng.
- Dự đoán vì sao hai nhân vật có thể làm thay đổi cùng một biến.

## Ai nhìn thấy biến?

Khi tạo một biến trong Scratch, ta chọn **cho tất cả nhân vật** hoặc **chỉ cho nhân vật này**.

- Biến **cho tất cả nhân vật** giống bảng điểm chung: nhiều nhân vật có thể đọc hoặc thay đổi nó.
- Biến **chỉ cho nhân vật này** giữ thông tin riêng của nhân vật đó, như tốc độ riêng hoặc số lần nhân vật đã nhảy.

Ví dụ trò chơi nhặt sao:

```text
Biến [diem] — cho tất cả nhân vật
Nhân vật Giỏ khi nhận tin [bat_duoc_sao]: thay đổi [diem] một lượng 1

Biến [so_lan_nhay] — chỉ cho nhân vật Thỏ
Nhân vật Thỏ khi nhảy: thay đổi [so_lan_nhay] một lượng 1
```

Nếu cả Giỏ và Thỏ cùng tăng biến `diem` dùng chung, điểm sẽ tăng từ cả hai script. Nếu biến `so_lan_nhay` chỉ thuộc Thỏ, nhân vật Sao không đọc được giá trị riêng đó.

## Chọn phạm vi trước khi dùng

Hãy hỏi “nhân vật nào cần đọc hoặc thay đổi biến này?”. Nếu nhiều nhân vật cần cùng một điểm, dùng biến chung. Nếu chỉ một nhân vật cần giá trị của mình, dùng biến riêng. Đặt tên rõ nghĩa để không nhầm các biến.

## Tự kiểm tra

1. Điểm chung của trò chơi nên là biến chung hay biến riêng?
2. Tốc độ của từng nhân vật nên chọn phạm vi nào nếu mỗi con đi nhanh chậm khác nhau?
3. Nếu hai script cùng tăng biến chung một lượng 1, tổng thay đổi sau khi cả hai chạy là bao nhiêu?

### Đáp án gợi ý

1. Biến cho tất cả nhân vật.
2. Biến riêng cho từng nhân vật.
3. Tăng 2.
