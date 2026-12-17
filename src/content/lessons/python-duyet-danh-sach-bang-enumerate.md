---
title: "Python – Duyệt danh sách cùng chỉ số bằng enumerate"
summary: "Lấy cả vị trí và giá trị trong từng lượt duyệt mà không tự tăng biến chỉ số."
grades: [7]
topic: "Duyệt dữ liệu danh sách trong Python"
keywords: ["lớp 7", "Python", "enumerate", "danh sách", "chỉ số"]
---

## Sau bài này

- Dùng enumerate để nhận chỉ số và giá trị của từng phần tử.
- Phân biệt chỉ số Python bắt đầu từ 0 với số thứ tự hiển thị cho người đọc.
- Chọn mốc bắt đầu phù hợp khi cần đánh số từ 1.

## Lấy vị trí và giá trị cùng lúc

Khi duyệt danh sách, đôi khi cần biết cả phần tử lẫn nơi nó nằm. enumerate tạo từng cặp gồm chỉ số và giá trị. Mặc định, chỉ số đầu tiên là 0, giống cách Python truy cập danh sách bằng ngoặc vuông.

    cac_nhip = [72, 75, 71]
    for chi_so, nhip in enumerate(cac_nhip):
        print(chi_so, nhip)

Chương trình in các cặp 0–72, 1–75, 2–71. Nếu muốn số thứ tự thân thiện với người đọc bắt đầu từ 1, có thể dùng enumerate(cac_nhip, start=1). Mốc hiển thị thay đổi, nhưng vị trí thật trong danh sách vẫn bắt đầu từ 0.

## Ví dụ: in từng bước của robot

    lenh = ["tiến", "rẽ trái", "tiến"]
    for buoc, hanh_dong in enumerate(lenh, start=1):
        print("Bước", buoc, "-", hanh_dong)

Đầu ra bắt đầu bằng “Bước 1 - tiến”, vì số thứ tự được chọn để trình bày cho người đọc.

## Luyện tập

1. Với danh sách ["A", "B", "C"], enumerate mặc định cho những cặp nào?
2. Cần dùng tham số nào để in “Mục 1” thay vì “Mục 0”?
3. Nếu danh sách rỗng, thân vòng lặp chạy bao nhiêu lần?

### Đáp án gợi ý

1. (0, "A"), (1, "B"), (2, "C").
2. enumerate(danh_sach, start=1).
3. Không lần nào; không có phần tử để duyệt.
