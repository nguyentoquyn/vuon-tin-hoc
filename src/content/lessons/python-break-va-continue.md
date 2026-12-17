---
title: "Python – Dùng break và continue để điều khiển lượt lặp"
summary: "Dừng hẳn vòng lặp hoặc bỏ qua một lượt khi điều kiện cụ thể xảy ra."
grades: [8]
topic: "Điều khiển lượt lặp trong Python"
keywords: ["lớp 8", "Python", "break", "continue", "vòng lặp"]
---

## Sau bài này

- Giải thích được continue bỏ qua phần còn lại của lượt hiện tại.
- Giải thích được break kết thúc vòng lặp gần nhất.
- Đọc trình tự chạy để biết lệnh nào còn được thực hiện.

## Bỏ lượt hay dừng vòng lặp?

Trong một vòng lặp, continue chuyển tới lượt kế tiếp và bỏ qua các lệnh còn lại của lượt hiện tại. break kết thúc vòng lặp gần nhất; chương trình tiếp tục ở dòng sau vòng lặp. Cả hai chỉ nên dùng khi điều kiện dừng hoặc bỏ lượt được nêu rõ.

Hãy kiểm tra phần cập nhật trạng thái để tránh vòng lặp không dừng. Khi có nhiều vòng lặp lồng nhau, break chỉ thoát vòng trong gần nhất; nó không tự kết thúc mọi vòng.

## Ví dụ: rà các số đo

    cac_so_do = [21, None, 23, 40, 22]
    for so_do in cac_so_do:
        if so_do is None:
            continue
        if so_do > 35:
            print("Tạm dừng và kiểm tra cảm biến")
            break
        print("Số đo:", so_do)

Chương trình bỏ qua lượt có None. Khi gặp 40, nó báo cần kiểm tra rồi dừng; số 22 phía sau không được xử lý trong vòng đó. Giá trị cao không bị tự xóa khỏi dữ liệu gốc.

## Luyện tập

Với danh sách 18, None, 20, 37, 19, ghi những giá trị được in thành “Số đo” và hành động khi gặp 37. Điều gì xảy ra với 19?

### Đáp án gợi ý

In 18 và 20. None bị bỏ qua. Khi gặp 37, chương trình in thông báo kiểm tra rồi break; 19 không được duyệt vì vòng lặp đã kết thúc.
