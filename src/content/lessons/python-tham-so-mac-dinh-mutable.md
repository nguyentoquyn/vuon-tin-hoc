---
title: "Python – Tránh dùng danh sách làm giá trị mặc định của hàm"
summary: "Hiểu vì sao đối tượng mặc định được tạo một lần và dùng None khi cần tạo danh sách riêng cho từng lần gọi."
grades: [10]
topic: "Giá trị mặc định có thể thay đổi trong Python"
keywords: ["lớp 10","Python","tham số mặc định","danh sách","mutable default"]
---

## Mục tiêu

- Giải thích vì sao danh sách mặc định có thể được chia sẻ giữa nhiều lần gọi.
- Nhận ra dấu hiệu của lỗi trạng thái tích lũy ngoài ý muốn.
- Viết mẫu dùng None để tạo một danh sách mới khi cần.

## Giải thích

Python tính giá trị mặc định của tham số khi tạo hàm, không phải mỗi lần gọi. Nếu giá trị mặc định là một đối tượng có thể thay đổi như danh sách, mọi lần gọi bỏ qua tham số đó có thể dùng chung chính đối tượng ấy. Một lần append vì thế ảnh hưởng tới lần sau.

Với giá trị bất biến như số, chuỗi hoặc None, cách này không gặp vấn đề tương tự. Khi cần một danh sách mới cho mỗi lời gọi, dùng None làm dấu “chưa được cung cấp”, rồi tạo danh sách bên trong hàm. Nếu người gọi truyền danh sách vào, quyết định rõ hàm sẽ sửa danh sách đó hay tạo bản sao.

## Ví dụ

~~~python
def them_mon(mon, ds=None):
    if ds is None:
        ds = []
    ds.append(mon)
    return ds

print(them_mon("Sinh"))
print(them_mon("Tin"))
~~~

Hai lời gọi in hai danh sách riêng: ['Sinh'] rồi ['Tin']. Nếu khai báo ds=[] trong phần tham số, danh sách có thể giữ cả môn của lần gọi trước.

## Luyện tập

1. Khi nào Python tạo đối tượng mặc định?
2. Vì sao ds=[] có thể làm danh sách lần gọi sau chứa dữ liệu cũ?
3. Sửa khai báo def ghi_nhan(ma, cac_ma=[]): ... để tránh lỗi chia sẻ danh sách.

## Đáp án gợi ý

1. Khi định nghĩa hàm.
2. Vì các lần gọi không truyền đối số dùng chung một danh sách có thể thay đổi.
3. Dùng cac_ma=None, rồi trong hàm tạo cac_ma=[] nếu giá trị là None.

