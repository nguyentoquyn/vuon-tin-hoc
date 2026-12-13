---
title: "Dự đoán nhánh và chi phí khi chọn sai hướng"
summary: "Hiểu vì sao CPU có thể đoán hướng rẽ nhánh và phải bỏ công việc khi dự đoán sai."
grades: [11]
topic: "Kiến trúc máy tính: dự đoán nhánh"
keywords: ["lớp 11", "CPU", "branch prediction", "rẽ nhánh", "hiệu năng"]
---

## Mục tiêu

1. Mô tả dự đoán hướng nhánh để tiếp tục đường ống lệnh.
2. Giải thích việc bỏ công việc dự đoán sai mà vẫn giữ đúng kết quả chương trình.
3. Nhận ra dự đoán ảnh hưởng hiệu năng nhưng không đổi ngữ nghĩa lệnh.

## Kiến thức

Khi lệnh rẽ nhánh chưa biết điều kiện, CPU có thể đoán hướng để nạp lệnh tiếp theo và giữ đường ống bận. Nếu đoán đúng, máy tránh một phần thời gian chờ. Nếu đoán sai, CPU bỏ các lệnh tạm trên nhánh sai rồi tiếp tục từ hướng đúng; kết quả cuối vẫn phải tuân theo chương trình. Một chuỗi điều kiện khó đoán có thể làm giảm hiệu năng, nhưng không nên sửa logic chương trình chỉ để đoán dễ hơn khi chưa đo lường.

## Ví dụ

Vòng lặp xử lý 100 mục, điều kiện “giá trị âm” đúng ở 50 mục xen kẽ. Nếu bộ dự đoán từng học rằng điều kiện thường sai, chuỗi xen kẽ khiến nó đoán sai thường xuyên hơn một nhóm gồm 50 giá trị dương rồi 50 giá trị âm.

## Luyện tập

1. CPU đoán sai hướng nhánh có được giữ kết quả của nhánh sai làm kết quả chương trình không?
2. Trong ví dụ, kiểu dữ liệu nào có thể khó dự đoán hơn: các giá trị âm xen kẽ hay gom thành một khối?

### Đáp án gợi ý

1. Không; phải loại kết quả tạm trên đường sai và tiếp tục từ hướng đúng.
2. Các giá trị xen kẽ thường khó đoán hơn đối với bộ dự đoán đơn giản.

Xem [cheatsheet của bài](/cheatsheet/du-doan-nhanh-va-chi-phi-sai-huong/).

