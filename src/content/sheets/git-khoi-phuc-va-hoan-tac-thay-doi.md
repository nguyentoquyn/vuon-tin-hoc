---
title: "Tra nhanh – Khôi phục trong Git"
summary: "Xem trạng thái trước, rồi chọn thao tác phù hợp với thay đổi chưa commit hay đã chia sẻ."
grades: [10]
topic: "Khôi phục và hoàn tác trong Git"
keywords: ["lớp 10","Git","restore","revert","reset","lịch sử phiên bản"]
lesson: "git-khoi-phuc-va-hoan-tac-thay-doi"
---

## Tra nhanh

1. Chạy git status trước khi khôi phục.
2. git restore --staged gỡ khỏi vùng chuẩn bị, giữ phần sửa trong tệp.
3. git restore ten_tep.py có thể bỏ phần sửa chưa commit; xem diff trước.
4. git revert tạo commit mới đảo một commit đã có.
5. git reset di chuyển nhánh; cách dùng có thể đổi vùng chuẩn bị.
6. Cẩn trọng với reset mạnh và lịch sử đã chia sẻ.

## Ví dụ

Stage nhầm: restore --staged. Commit sai đã chia sẻ: tạo commit revert.

Ôn [bài Chọn cách khôi phục thay đổi Git an toàn](/bai-hoc/git-khoi-phuc-va-hoan-tac-thay-doi/).

