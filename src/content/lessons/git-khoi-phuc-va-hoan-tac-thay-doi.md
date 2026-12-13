---
title: "Chọn cách khôi phục thay đổi Git an toàn"
summary: "Phân biệt bỏ một thay đổi chưa commit, gỡ khỏi vùng chuẩn bị và tạo commit đảo ngược một thay đổi đã chia sẻ."
grades: [10]
topic: "Khôi phục và hoàn tác trong Git"
keywords: ["lớp 10","Git","restore","revert","reset","lịch sử phiên bản"]
---

## Mục tiêu

- Chọn lệnh phù hợp theo vị trí của thay đổi trong quy trình Git.
- Phân biệt gỡ tệp khỏi vùng chuẩn bị với khôi phục nội dung.
- Giải thích vì sao commit đã chia sẻ thường nên được hoàn tác bằng một commit mới.

## Giải thích

Git có thay đổi trong thư mục làm việc, vùng chuẩn bị và các commit. Trước khi sửa lịch sử, dùng git status để xem tệp đang ở đâu. Lệnh git restore --staged ten_tep.py bỏ tệp khỏi vùng chuẩn bị nhưng giữ nội dung đang sửa. Lệnh git restore ten_tep.py có thể bỏ thay đổi chưa commit của tệp; hãy xem diff hoặc sao lưu trước vì nội dung đó có thể mất.

Ví dụ, git revert a1b2c3d tạo một commit mới làm ngược thay đổi có mã đó, nên phù hợp khi commit đã được chia sẻ. Với dự án thật, thay a1b2c3d bằng mã commit cần hoàn tác. Lệnh git reset di chuyển nhánh về mốc khác; kiểu dùng có thể giữ thay đổi hoặc bỏ chúng khỏi vùng chuẩn bị. Tránh dùng reset mạnh trên lịch sử đã chia sẻ vì người khác có thể đang dựa vào các commit đó.

## Ví dụ

~~~text
git status
git restore --staged bai.py
git diff
git revert a1b2c3d
~~~

Lệnh đầu kiểm tra trạng thái; lệnh thứ hai chỉ gỡ khỏi vùng chuẩn bị; diff cho xem nội dung còn sửa; revert tạo commit đảo ngược thay đổi có mã đã chọn.

## Luyện tập

1. Em mới stage nhầm một tệp nhưng vẫn muốn giữ các dòng sửa. Dùng lệnh nào?
2. Một commit sai đã được đẩy để cả nhóm dùng. Cách nào giữ lịch sử dễ theo dõi?
3. Vì sao cần xem status và diff trước khi khôi phục?

## Đáp án gợi ý

1. git restore --staged ten_tep.py.
2. Tạo commit đảo ngược bằng git revert.
3. Để biết thay đổi đang ở đâu và tránh bỏ mất nội dung chưa được lưu.

