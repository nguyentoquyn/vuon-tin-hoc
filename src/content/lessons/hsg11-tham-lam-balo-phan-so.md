---
title: "Ba lô phân số – Chọn theo giá trị trên mỗi đơn vị khối lượng"
summary: "Khi được lấy một phần mỗi món, chọn theo giá trị trên trọng lượng giảm dần là tối ưu; khác bài ba lô 0/1."
grades: [11]
topic: "Tham lam và tối ưu hóa HSG"
keywords: ["lớp 11", "HSG", "tham lam", "ba lô"]
---

## Mục tiêu
Giải bài ba lô phân số, chứng minh quy tắc giá trị/trọng lượng và xác định trường hợp ngân sách không đủ sức chứa toàn bộ món.

## Mô hình và thuật toán
Món i có trọng lượng wi>0, giá trị vi>=0; ba lô chứa tối đa W. Cho phép lấy tỷ lệ xi trong [0,1], nhận xi*vi và dùng xi*wi. Sắp theo mật độ vi/wi giảm dần. Lấy trọn món theo thứ tự cho đến món đầu tiên không vừa; lấy phần còn lại của món đó rồi dừng. Nếu tổng trọng lượng nhỏ hơn W, ba lô được lấp đầy hết hàng hóa và phần sức chứa còn dư là bình thường; không được yêu cầu chọn đủ W trọng lượng khi hàng hóa không đủ.

## Đổi chỗ chứng minh
Nếu một phương án lấy tỷ lệ dương của món mật độ thấp trong khi còn có thể lấy thêm món mật độ cao chưa đầy, chuyển một lượng trọng lượng δ từ món thấp sang món cao. Trọng lượng giữ nguyên, giá trị đổi là δ*(rho_cao-rho_thap)>=0. Lặp lại cho thấy một phương án tối ưu có dạng lấy trọn theo mật độ rồi nhiều nhất một món lấy một phần. Nếu không có hàng hóa đủ W, thuật toán kết thúc sau món cuối và trả tổng giá trị của tất cả món.

## Ví dụ có lời giải
W=50; các món (w,v) là (10,60),(20,100),(30,120), mật độ lần lượt 6,5,4. Lấy món 1 và 2 trọn dùng 30, sau đó lấy 20/30 món 3. Giá trị là 60+100+(2/3)*120=240. Nếu W=80, tổng trọng lượng chỉ 60; lấy cả ba được giá trị 280 và còn 20 sức chứa, không phải lỗi hay bài toán vô nghiệm.

## Bài tập và lời giải
1. W=5, món (2,6) và (4,8). Lời giải: mật độ 3 và 2; lấy món đầu trọn, rồi 3/4 món hai, tổng giá trị 6+6=12.
2. W=20, chỉ có một món (w=7,v=14). Có cần báo vô nghiệm vì không đủ hàng hóa? Lời giải: không; lấy cả món, giá trị 14, sức chứa dư 13. Không có ràng buộc bắt buộc dùng hết W.

Xem [cheatsheet](/cheatsheet/hsg11-tham-lam-balo-phan-so/).
