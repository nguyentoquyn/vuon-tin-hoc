---
title: "Tra nhanh – Quy hoạch động để đếm số cách và tìm phương án tối ưu"
summary: "Tra nhanh: Chọn phép gộp trạng thái phù hợp: cộng cách hợp lệ, lấy min hoặc max giá trị."
grades: [11]
topic: "Thiết kế quy hoạch động HSG"
keywords: ['lớp 11', 'HSG', 'quy hoạch động', 'thiết kế trạng thái']
lesson: "hsg11-dem-so-cach-thay-vi-toi-uu"
---

## Tra nhanh
- Mô hình: Quy hoạch động cần xác định ý nghĩa dp trước khi viết phép gộp. Nếu các nhánh rời nhau và cần đếm, cộng số cách; nếu cần giá trị nhỏ nhất/lớn nhất, so sánh chi phí các nhánh. Không được thay mục tiêu này bằng mục tiêu khác.
- Quy tắc: Trên một bảng có ô chi phí, count[i][j] cộng số đường tới từ trên và trái. best[i][j] lấy chi phí ô hiện tại cộng min(best trên,best trái). Nếu cần cả số đường rẻ nhất, lưu thêm cặp (chi phí, số cách) và gộp theo chi phí nhỏ nhất.
- Trace: Bảng chi phí [[1,2,1],[3,1,4]] có 3 đường đơn điệu từ trái-trên tới phải-dưới. Tổng chi phí các đường lần lượt là 8,8,9. Vì vậy count=3, chi phí nhỏ nhất=8, và số đường đạt min=2. Ba đáp án khác nhau ứng với ba mục tiêu.
- Lập luận: Các đường được phân theo bước cuối, nên phép cộng cho count không đếm trùng. Với tối ưu, đường cuối nào có chi phí nhỏ hơn quyết định best; nếu bằng nhau và cần đếm nghiệm tối ưu thì cộng số cách hòa, còn nếu chỉ cần giá trị thì giữ giá trị đó.
- Chi phí: DP lưới có O(RC) trạng thái, thường O(RC) thời gian và có thể O(C) bộ nhớ nếu chỉ phụ thuộc hàng trước. Độ lớn số cách có thể cần modulo; chi phí cần kiểu đủ rộng.
- Biên cần kiểm: Ô đầu là trạng thái cơ sở; ô ngoài biên không có đường tới nên không được xem như chi phí 0 trong bài tối thiểu hóa. Xác định rõ có tính chi phí ô bắt đầu/kết thúc không.

Ôn [bài học](/bai-hoc/hsg11-dem-so-cach-thay-vi-toi-uu/).
