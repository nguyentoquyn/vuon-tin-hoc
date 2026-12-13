---
title: "Inlining hàm đánh đổi chi phí gọi với kích thước mã"
summary: "Thay lời gọi ngắn bằng thân hàm khi thích hợp và cân nhắc tác động tới bản chương trình."
grades: [12]
topic: "Tối ưu lời gọi hàm trong chương trình"
keywords: ["lớp 12", "inlining", "compiler", "chi phí gọi hàm", "code size"]
---

## Mục tiêu

- Giải thích inlining thay lời gọi hàm bằng thân hàm tại vị trí sử dụng.
- Nhận biết khi inlining có thể giảm chi phí lời gọi.
- Cân nhắc kích thước mã và yêu cầu giữ nguyên hành vi.

## Thân hàm được đặt tại nơi gọi

Inlining là phép biến đổi trong đó trình biên dịch thay một lời gọi bằng phần thân của hàm. Với hàm nhỏ được gọi nhiều lần, cách này có thể giảm một số thao tác gọi và trả về, đồng thời mở thêm cơ hội tối ưu. Nó không bảo đảm chương trình luôn nhanh hơn.

Nếu thân hàm lớn được chèn vào nhiều nơi, tệp có thể phình to, làm giảm hiệu quả bộ nhớ đệm lệnh. Hàm đệ quy, hàm ảo hoặc hàm có nhiều tác dụng phụ cần xử lý theo quy tắc ngôn ngữ; trình biên dịch có thể từ chối inline. Mọi phép biến đổi phải giữ đúng số lần thực hiện lời gọi và thứ tự tác dụng phụ.

## Ví dụ

Hàm cong(x) chỉ trả x*x và được gọi một lần cho mỗi điểm trong mảng. Trình biên dịch có thể thay cong(p[i]) bằng p[i]*p[i]. Nếu hàm lại ghi nhật ký mỗi lần được gọi, việc chèn thân hàm phải vẫn giữ đúng một lần ghi cho mỗi điểm.

## Luyện tập

1. Một hàm dài 200 dòng được gọi ở 50 nơi. Vì sao inline có thể làm tệp lớn hơn?
2. Một hàm tăng bộ đếm mỗi lần gọi. Khi inline, điều kiện nào vẫn phải giữ để hành vi không đổi?

## Đáp án gợi ý

1. Thân hàm có thể được sao chép vào từng vị trí gọi, tạo nhiều mã lặp.
2. Mỗi vị trí gọi vẫn phải thực hiện đúng một lần tăng và giữ nguyên thứ tự tác dụng phụ.

Xem [cheatsheet của bài](/cheatsheet/noi-ham-va-danh-doi-ma-chuong-trinh/).
