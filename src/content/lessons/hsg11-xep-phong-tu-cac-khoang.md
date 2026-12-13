---
title: "Gán phòng tối thiểu bằng quét thời gian kết thúc"
summary: "Sắp khoảng theo thời điểm bắt đầu và tái sử dụng phòng kết thúc sớm nhất để dùng đúng số phòng tối thiểu."
grades: [11]
topic: "Thuật toán tham lam khoảng HSG"
keywords: ["lớp 11", "HSG", "khoảng thời gian", "tham lam"]
---

## Mục tiêu
Gán phòng cho các khoảng thời gian sao cho hai khoảng giao nhau không chung phòng và dùng số phòng ít nhất.

## Quy ước và thuật toán
Dùng khoảng nửa mở [s,e): khoảng kết thúc đúng lúc khoảng sau bắt đầu có thể dùng lại phòng. Sắp các cuộc họp theo s tăng dần. Duy trì min-heap chứa thời điểm kết thúc và mã phòng đang bận. Với mỗi khoảng mới, nếu thời điểm kết thúc nhỏ nhất <= s, lấy phòng đó ra và gán lại; nếu không, mở phòng mới. Sau đó đưa e mới vào heap. Số phòng cần là kích thước heap lớn nhất.
Nếu khoảng đóng, hai khoảng có e=s vẫn giao nhau; điều kiện tái dùng phải là e<s.

## Chứng minh tối ưu
Tại thời điểm bắt đầu s của một khoảng mới cần mở phòng, mọi phòng đang dùng đều có thời điểm kết thúc >s. Các khoảng này cùng giao với khoảng mới ngay sau s, nên cần ít nhất số phòng đang bận cộng một phòng. Thuật toán mở thêm đúng lúc heap không có phòng rảnh, vì vậy số phòng nó dùng không vượt số khoảng chồng lấn lớn nhất. Mọi lịch phải có ít nhất số phòng bằng độ chồng lấn cực đại, nên thuật toán đạt tối ưu.

## Ví dụ có lời giải
Các khoảng [1,4),[2,5),[4,6): khoảng đầu dùng phòng 1, khoảng hai chồng lấn nên dùng phòng 2; tại thời điểm 4, phòng 1 đã rảnh nên khoảng ba dùng lại phòng 1. Đỉnh chồng lấn là 2, vì vậy hai phòng là tối thiểu.

## Bài tập và lời giải
1. [0,2),[1,3),[2,4) cần mấy phòng? Lời giải: hai; khoảng đầu và hai chồng lấn, rồi khoảng thứ ba tái dùng phòng đầu khi nó kết thúc tại 2.
2. Bốn khoảng cùng chứa thời điểm 8 cần ít nhất bao nhiêu phòng? Lời giải: bốn; mọi cặp trong nhóm giao nhau tại 8 nên không thể chung phòng.

Xem [cheatsheet](/cheatsheet/hsg11-xep-phong-tu-cac-khoang/).
