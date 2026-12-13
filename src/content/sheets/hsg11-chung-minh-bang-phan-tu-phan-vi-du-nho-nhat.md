---
title: "Tra nhanh: Chọn phản ví dụ nhỏ nhất để hoàn tất chứng minh"
summary: "Tra nhanh: Chứng minh mệnh đề trên số nguyên bằng cách xét phản ví dụ nhỏ nhất."
grades: [11]
topic: "Lập luận chứng minh HSG"
keywords: ['lớp 11', 'HSG', 'lập luận', 'toán rời rạc']
lesson: "hsg11-chung-minh-bang-phan-tu-phan-vi-du-nho-nhat"
---

## Tra nhanh
- Mô hình: Muốn chứng minh P(n) đúng với mọi n≥N, giả sử có phản ví dụ và chọn n nhỏ nhất. Biểu diễn n từ một số nhỏ hơn đã biết thỏa P để tạo mâu thuẫn.
- Quy tắc: Nêu tập phản ví dụ, chọn phần tử nhỏ nhất, chỉ ra m<n thuộc miền đã chứng minh, rồi suy ra P(n). Phải kiểm tra đầy đủ các giá trị nền và bảo đảm bước giảm không vượt khỏi miền.
- Trace: Chứng minh mọi n≥12 viết được thành 4a+5b với a,b≥0. Các nền: 12=4·3, 13=2·4+5, 14=4+2·5, 15=3·5. Nếu n≥16 là phản ví dụ nhỏ nhất, n−4≥12 và nhỏ hơn n; viết n−4=4a+5b thì n=4(a+1)+5b, mâu thuẫn.
- Lập luận: Các số nguyên không âm có tính chất phần tử nhỏ nhất. Giảm từ n xuống n−4 vẫn nằm trong miền đã kiểm tra; giả sử n là phản ví dụ nhỏ nhất dẫn đến n lại biểu diễn được, trái giả sử.
- Chi phí: Đây là khuôn chứng minh, không phải thuật toán chạy. Kiểm tra hữu hạn mất O(số giá trị) phép thử nhưng chứng minh tổng quát phải bao phủ mọi n.
- Biên cần kiểm: Không được bỏ qua cơ sở: cần một đại diện cho mỗi lớp dư modulo 4, tức 12 đến 15. Phải bảo đảm n−4≥12 trước khi viện dẫn mệnh đề nhỏ hơn.

Ôn [bài học](/bai-hoc/hsg11-chung-minh-bang-phan-tu-phan-vi-du-nho-nhat/).
