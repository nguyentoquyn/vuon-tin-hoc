---
title: "Heavy-Light Decomposition – Chia đường đi trên cây thành các đoạn"
summary: "Phân rã cây thành chuỗi để trả lời tổng hoặc cực trị trên đường đi."
grades: [11]
topic: "Phân rã cây và truy vấn đường đi"
keywords: ["lớp 11", "heavy-light decomposition", "HLD", "đường đi trên cây", "segment tree"]
---

## Sau bài này

- Chọn nhánh nặng là cây con có nhiều nút nhất.
- Chia cây thành các chuỗi và gán vị trí liên tiếp cho mỗi chuỗi.
- Tách một đường đi bất kỳ thành vài đoạn để truy vấn trên dãy.

## Từ đường đi thành một số đoạn

Với mỗi nút, tính kích thước cây con và chọn con lớn nhất làm con nặng. Các cạnh còn lại mở đầu chuỗi mới. Khi đánh số theo chuỗi, những nút cùng chuỗi nằm liên tiếp trong một dãy.

Để truy vấn đường đi u-v, so sánh độ sâu của đầu chuỗi chứa u và v. Lấy đoạn từ đầu chuỗi sâu hơn đến nút đó, xử lý bằng cấu trúc đoạn trên dãy, rồi đưa nút lên cha của đầu chuỗi. Lặp tới khi hai nút cùng chuỗi; lúc đó xử lý đoạn cuối. Mỗi bước đi qua một đầu chuỗi nặng mới, nên đường được tách thành O(log N) đoạn.

Ví dụ cây có các cạnh 0–1, 0–2, 1–3, 1–4, 2–5. Đường từ 4 tới 5 đi qua 4,1,0,2,5. Nếu trọng số tương ứng là 6,3,10,8,1 thì tổng đường là 28. HLD biến đường này thành các đoạn liên tiếp để cấu trúc tổng đoạn kết hợp xử lý.

## Tự kiểm tra

1. Với ví dụ trên, đường từ 3 tới 4 đi qua những nút nào?
2. Vì sao mỗi lần xử lý chuỗi lại đưa đầu đường lên cha của đầu chuỗi?

### Đáp án gợi ý

1. 3, 1, 4.
2. Đó là nút kế tiếp trên đường đi ra khỏi chuỗi; bỏ đoạn đã xử lý để tiếp tục ở phần còn lại.

## Giới hạn

HLD là cách biến truy vấn đường đi thành truy vấn đoạn; nó không tự cung cấp phép tổng hay cực trị. Cần chọn cấu trúc đoạn phù hợp với loại truy vấn và cập nhật.

