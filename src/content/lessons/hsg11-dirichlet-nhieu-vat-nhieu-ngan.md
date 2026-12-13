---
title: "Tính ngưỡng bằng nguyên lý Dirichlet"
summary: "Tính ngưỡng số vật tối thiểu để buộc một ngăn chứa nhiều vật theo Dirichlet."
grades: [11]
topic: "Tổ hợp HSG"
keywords: ['lớp 11', 'HSG', 'lập luận', 'toán rời rạc']
---

## Mục tiêu
Tính ngưỡng số vật tối thiểu để buộc một ngăn chứa nhiều vật theo Dirichlet.

## Bài toán và giả định
Nếu phân N vật vào k ngăn, ít nhất một ngăn có ít nhất ceil(N/k) vật. Để buộc một ngăn có r vật, cần k(r−1)+1 vật.

## Thiết kế lập luận
Dùng phản chứng: nếu mỗi ngăn có nhiều nhất r−1 vật, tổng không quá k(r−1). Vật tiếp theo buộc một ngăn đạt r. Nêu rõ vật và ngăn trong bài toán cụ thể.

## Ví dụ từng bước
13 chiếc tất chia theo 4 màu. Nếu mỗi màu có nhiều nhất 3 chiếc thì tổng nhiều nhất 12; có 13 chiếc nên một màu có ít nhất 4. Ngưỡng là 4(4−1)+1=13.

## Vì sao đúng
Giả sử kết luận sai thì mọi ngăn nhiều nhất r−1 vật, tổng tối đa k(r−1). Vượt ngưỡng đó tạo mâu thuẫn; không cần biết cách phân.

## Độ phức tạp và biên
Tính ngưỡng mất O(1). Nếu cần tìm ngăn cụ thể từ dữ liệu, đếm từng ngăn trong O(N+k). Cần k>0. Ngăn rỗng vẫn được tính; công thức ceil(N/k) áp dụng cho N không âm.

## Bài tập
1. 10 học sinh được xếp vào 3 nhóm. Chắc chắn có nhóm ít nhất bao nhiêu học sinh?
2. Cần bao nhiêu số để chắc chắn có 5 số cùng phần dư khi chia cho 6?

## Lời giải có giải thích
1. Ít nhất ceil(10/3)=4; ba nhóm tối đa 3 người chỉ chứa 9.
2. Có 6 lớp dư. Mỗi lớp chứa tối đa 4 số thì tổng 24; số thứ 25 buộc một lớp có ít nhất 5.

Xem [cheatsheet](/cheatsheet/hsg11-dirichlet-nhieu-vat-nhieu-ngan/).
