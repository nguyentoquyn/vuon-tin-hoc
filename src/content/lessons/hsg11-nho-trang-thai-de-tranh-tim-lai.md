---
title: "Ghi nhớ trạng thái để tránh giải lặp"
summary: "Dùng memoization để lưu kết quả trạng thái đã giải và phân biệt rõ chưa tính với đã tính bằng giá trị hợp lệ."
grades: [11]
topic: "Tìm kiếm và quy hoạch động HSG"
keywords: ["lớp 11", "HSG", "memoization", "quy hoạch động"]
---

## Mục tiêu
Biến lời giải đệ quy thành tìm kiếm có nhớ, định nghĩa khóa trạng thái đủ thông tin và tránh tính lặp theo số lần gọi.

## Quy trình
Tạo bảng memo. Khi hàm f(s) được gọi, nếu s đã có kết quả thì trả ngay; nếu chưa, giải bằng các trạng thái nhỏ hơn, lưu giá trị rồi trả. Tính đúng dựa trên việc cùng khóa s phải biểu diễn đúng cùng một bài toán con. Nếu thiếu một thành phần ảnh hưởng đáp án, hai bài toán khác nhau bị gộp sai.
Nếu các phụ thuộc tạo đồ thị có hướng không chu trình, mỗi trạng thái chỉ được giải một lần và mỗi cạnh chuyển tiếp được duyệt một lần. Nếu có chu trình phụ thuộc, cần thuật toán trạng thái đang xử lý hoặc phương pháp riêng; đánh dấu "đã tính" trước khi tính xong có thể gây trả về giá trị chưa hoàn chỉnh. Memo còn cần một dấu riêng cho "chưa tính" nếu 0 là kết quả hợp lệ.

## Ví dụ có lời giải
Đếm số cách leo n bậc với bước 1 hoặc 2: f(0)=1, f(1)=1, f(n)=f(n-1)+f(n-2). Với n=5, lời gọi f(4) xuất hiện qua f(5) và f(3); nếu không nhớ, các nhánh con bị tính lại. Khi lưu f(3)=3,f(4)=5, ta nhận f(5)=8 chỉ bằng hai kết quả đã có.

## Bài tập và lời giải
1. Với bài đường đi, trạng thái chỉ lưu đỉnh v nhưng chi phí còn phụ thuộc số nhiên liệu còn lại. Khóa đó đủ không? Lời giải: không; phải đưa nhiên liệu vào trạng thái vì cùng đỉnh với lượng nhiên liệu khác cho các lựa chọn khác nhau.
2. Giá trị đáp án hợp lệ có thể bằng 0. Có thể dùng memo[s]=0 để báo "đã tính" không? Lời giải: không; cần thêm mảng visited hoặc sentinel không thể là đáp án.

Xem [cheatsheet](/cheatsheet/hsg11-nho-trang-thai-de-tranh-tim-lai/).
