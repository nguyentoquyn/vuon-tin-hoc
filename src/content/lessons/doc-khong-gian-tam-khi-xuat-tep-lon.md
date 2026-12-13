---
title: "Đọc yêu cầu dung lượng tạm khi xuất tệp lớn"
summary: "Lập bảng dung lượng còn trống cho phần xử lý tạm và tệp cuối tại từng ổ."
grades: [9]
topic: "Ngân sách lưu trữ trong quá trình xuất tệp"
keywords: ["lớp 9","tệp tạm","bộ nhớ lưu trữ","xuất tệp","dung lượng còn trống"]
---

## Mục tiêu

- Tính dung lượng cần có khi tệp tạm và tệp xuất cùng tồn tại.
- Đối chiếu từng đường dẫn với ổ lưu trữ tương ứng.

## Giải thích

Khi xuất một dự án, chương trình có thể dùng chỗ tạm để xử lý rồi ghi tệp cuối. Hãy đọc thông báo để biết thư mục tạm, đích xuất và lượng cần thêm trong từng nơi. Nếu hai phần cùng nằm một ổ và có thời điểm tồn tại đồng thời, ổ ấy cần chứa tổng hai phần. Nếu chúng ở hai ổ, kiểm từng ổ riêng.

Tên thư mục khác nhau vẫn có thể cùng thuộc một ổ. Dùng dữ kiện của công cụ để chọn đích phù hợp. Giữ tệp nguồn và bản dự án khi đổi nơi xuất.

## Ví dụ

Công cụ mô phỏng cần 900 MB ở vùng tạm trên ổ `C:` và 400 MB cho tệp cuối. Ổ `C:` còn 1.100 MB, ổ `D:` còn 700 MB. Để cả vùng tạm và đích trên `C:` cần 1.300 MB. Giữ vùng tạm trên `C:` và xuất sang `D:` thì mỗi ổ đủ theo các số đã cho.

## Luyện tập

1. Nếu mỗi phần vẫn như trên nhưng ổ `D:` chỉ còn 300 MB, xuất sang `D:` có đủ không?
2. Hai thư mục `D:\Tam` và `D:\Xuat` ở cùng hay khác ổ trong bảng mô phỏng? Cần bao nhiêu MB nếu dùng chúng cho hai phần trên?

### Đáp án gợi ý

1. Không đủ. Tệp cuối cần 400 MB tại đích.
2. Cùng ổ `D:`. Nếu hai phần đồng thời tồn tại, cần `900 + 400 = 1.300 MB` trên ổ đó.

Xem [cheatsheet của bài](/cheatsheet/doc-khong-gian-tam-khi-xuat-tep-lon/).
