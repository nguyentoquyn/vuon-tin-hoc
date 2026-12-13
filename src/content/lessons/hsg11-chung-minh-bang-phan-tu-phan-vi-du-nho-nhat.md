---
title: "Chọn phản ví dụ nhỏ nhất để hoàn tất chứng minh"
summary: "Chứng minh mệnh đề trên số nguyên bằng cách xét phản ví dụ nhỏ nhất."
grades: [11]
topic: "Lập luận chứng minh HSG"
keywords: ['lớp 11', 'HSG', 'lập luận', 'toán rời rạc']
---

## Mục tiêu
Chứng minh mệnh đề trên số nguyên bằng cách xét phản ví dụ nhỏ nhất.

## Bài toán và giả định
Muốn chứng minh P(n) đúng với mọi n≥N, giả sử có phản ví dụ và chọn n nhỏ nhất. Biểu diễn n từ một số nhỏ hơn đã biết thỏa P để tạo mâu thuẫn.

## Thiết kế lập luận
Nêu tập phản ví dụ, chọn phần tử nhỏ nhất, chỉ ra m<n thuộc miền đã chứng minh, rồi suy ra P(n). Phải kiểm tra đầy đủ các giá trị nền và bảo đảm bước giảm không vượt khỏi miền.

## Ví dụ từng bước
Chứng minh mọi n≥12 viết được thành 4a+5b với a,b≥0. Các nền: 12=4·3, 13=2·4+5, 14=4+2·5, 15=3·5. Nếu n≥16 là phản ví dụ nhỏ nhất, n−4≥12 và nhỏ hơn n; viết n−4=4a+5b thì n=4(a+1)+5b, mâu thuẫn.

## Vì sao đúng
Các số nguyên không âm có tính chất phần tử nhỏ nhất. Giảm từ n xuống n−4 vẫn nằm trong miền đã kiểm tra; giả sử n là phản ví dụ nhỏ nhất dẫn đến n lại biểu diễn được, trái giả sử.

## Độ phức tạp và biên
Đây là khuôn chứng minh, không phải thuật toán chạy. Kiểm tra hữu hạn mất O(số giá trị) phép thử nhưng chứng minh tổng quát phải bao phủ mọi n. Không được bỏ qua cơ sở: cần một đại diện cho mỗi lớp dư modulo 4, tức 12 đến 15. Phải bảo đảm n−4≥12 trước khi viện dẫn mệnh đề nhỏ hơn.

## Bài tập
1. Dùng khuôn trên để chứng minh mọi n≥8 viết được thành 3a+5b, a,b≥0. Cần kiểm tra các giá trị nền nào?
2. Có thể kết luận mọi n≥7 viết được thành 3a+5b không?

## Lời giải có giải thích
1. Kiểm tra 8=3+5, 9=3·3, 10=2·5. Nếu n≥11 là phản ví dụ nhỏ nhất thì n−3≥8 đã viết được; cộng thêm một số 3 tạo biểu diễn cho n, mâu thuẫn.
2. Không. 7 không biểu diễn được: dùng 0 đồng 5 thì 7 không chia hết cho 3; dùng 1 đồng 5 thì phần còn lại 2. Vì thế ngưỡng 8 là cần thiết.

Xem [cheatsheet](/cheatsheet/hsg11-chung-minh-bang-phan-tu-phan-vi-du-nho-nhat/).
