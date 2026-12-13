---
title: "Ước lượng độ phức tạp của thuật toán"
summary: "Đếm cách số thao tác tăng theo kích thước đầu vào để so sánh hai cách giải."
grades: [11]
topic: "Chuyên đề lựa chọn Khoa học máy tính: kiểm thử và hiệu quả chương trình"
keywords: ["lớp 11", "độ phức tạp", "Big O", "O(n)", "O(n²)"]
---

## Sau bài này

- Xác định kích thước đầu vào n trong một bài toán.
- Ước lượng số lần thực hiện thân vòng lặp theo n.
- Dùng ký hiệu Big O mô tả xu hướng tăng, không nhầm với thời gian chạy chính xác.

## Đếm thao tác theo đầu vào

Muốn tìm số lớn nhất trong danh sách n phần tử, ta cần xem từng phần tử một lần. Số lần so sánh tăng tỉ lệ với n, nên thời gian là **O(n)**. Nếu xét mọi cặp chỉ số, số cặp tăng gần theo n nhân n, nên thời gian là **O(n²)**.

    def co_cap_trung(ds):
        for i in range(len(ds)):
            for j in range(i + 1, len(ds)):
                if ds[i] == ds[j]:
                    return True
        return False

Hai vòng lặp không tạo đủ n² cặp vì không so một phần tử với chính nó hay cặp ngược lại. Tuy vậy, khi n lớn, số cặp vẫn tăng theo bình phương; ta mô tả bằng O(n²).

## Đọc xu hướng

- **O(1):** số thao tác gần như không phụ thuộc kích thước dữ liệu.
- **O(log n):** mỗi bước giảm bài toán còn khoảng một nửa, như tìm kiếm nhị phân trên dãy đã sắp xếp.
- **O(n):** một lượt duyệt danh sách.
- **O(n log n):** nhiều thuật toán sắp xếp hiệu quả, gồm sắp xếp trộn.
- **O(n²):** xét mọi cặp phần tử.

Big O mô tả xu hướng khi dữ liệu tăng, không cho biết chính xác chương trình chạy bao nhiêu giây. Thiết bị, cách cài đặt và dữ liệu cũng ảnh hưởng.

## Thực hành và tự kiểm tra

Một lớp có n học sinh. Cách A quét danh sách một lần để tìm mã học sinh; cách B so từng cặp học sinh. Nêu xu hướng độ phức tạp của mỗi cách.

1. Vòng lặp chạy n lượt có xu hướng nào?
2. Nếu tăng n gấp đôi, số cặp trong vòng lặp lồng nhau có thể tăng khoảng mấy lần?
3. Big O có đảm bảo chương trình O(n) luôn nhanh hơn chương trình O(n²) trên mọi đầu vào nhỏ không?

### Đáp án gợi ý

1. O(n).
2. Khoảng bốn lần, vì (2n)² = 4n².
3. Không. Với dữ liệu nhỏ, hằng số và chi phí phụ cũng ảnh hưởng; Big O mô tả xu hướng khi kích thước tăng.
