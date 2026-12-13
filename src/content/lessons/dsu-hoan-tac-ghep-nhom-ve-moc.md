---
title: "Hoàn tác các lần ghép nhóm trong DSU về một mốc"
summary: "Ghi lịch sử ghép theo kích thước để khôi phục gốc và kích thước nhóm theo thứ tự ngược."
grades: [12]
topic: "Cấu trúc hợp nhóm hỗ trợ hoàn tác"
keywords: ["lớp 12", "DSU rollback", "Disjoint Set Union", "snapshot", "union by size"]
---

## Mục tiêu

- Lưu thông tin thay đổi khi thật sự ghép hai thành phần.
- Đọc mốc hoàn tác bằng kích thước của lịch sử.
- Giải thích vì sao bản DSU này dùng ghép theo kích thước và bỏ nén đường đi.

## Giải thích

Một DSU hoàn tác giữ mảng cha và kích thước thành phần cho từng gốc. Khi gắn gốc của nhóm nhỏ vào gốc của nhóm lớn, lưu gốc bị gắn, gốc nhận và kích thước cũ của gốc nhận. Nếu hai đỉnh đã cùng gốc, thao tác không tạo thay đổi trong lịch sử. Mốc trạng thái bằng số mục lịch sử ở thời điểm ghi.

Khi quay lại mốc, lấy các mục cuối ra lần lượt. Đặt gốc từng bị gắn về làm cha của chính nó và trả kích thước cũ cho gốc nhận. Phiên bản này bỏ nén đường đi để `find` không sửa mảng cha. Ghép theo kích thước giữ chiều cao `O(log n)` và mỗi lần hoàn tác một thay đổi có chi phí `O(1)`.

## Ví dụ

Ban đầu A, B, C, D đều riêng. Ghép A với B rồi lưu mốc 1. Ghép B với C và ghép C với D, ta có một nhóm bốn đỉnh và lịch sử dài 3. Quay về mốc 1 tháo D trước rồi C. Kết quả còn `A–B`, `C`, `D`.

```text
mốc = độ dài lịch sử
khi ghép hai gốc nhỏ và lớn:
    lưu (nhỏ, lớn, kích thước cũ của lớn)
    cha[nhỏ] = lớn
    kích_thước[lớn] += kích_thước[nhỏ]

khi quay lại mốc:
    lặp khi độ dài lịch sử > mốc
        lấy mục cuối (nhỏ, lớn, kích thước cũ)
        cha[nhỏ] = nhỏ
        kích_thước[lớn] = kích thước cũ
```

## Luyện tập

1. Tại sao bỏ các thay đổi theo thứ tự đảo ngược?
2. Sau khi ghép A với B ở ví dụ, ghép lại chính A với B có tăng độ dài lịch sử không?

## Đáp án gợi ý

1. Một gốc có thể đã đổi vai trò trong lần ghép mới hơn. Hoàn tác lần mới trước giúp gốc và kích thước trở lại đúng dạng mà thao tác cũ đã ghi.
2. Không. A và B đã cùng gốc, nên thao tác không thay mảng cha hay kích thước.

Xem [cheatsheet của bài](/cheatsheet/dsu-hoan-tac-ghep-nhom-ve-moc/).
