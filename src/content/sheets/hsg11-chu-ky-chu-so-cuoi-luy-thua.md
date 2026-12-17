---
title: "Tra nhanh – Tìm chu kỳ chữ số tận cùng của lũy thừa"
summary: "Tra nhanh: Rút gọn số mũ theo chu kỳ tối đa bốn chữ số cuối của lũy thừa."
grades: [11]
topic: "Số học HSG"
keywords: ['lớp 11', 'HSG', 'số học', 'ước số']
lesson: "hsg11-chu-ky-chu-so-cuoi-luy-thua"
---

## Tra nhanh
- Mô hình: Cần tìm chữ số hàng đơn vị của a^n với n nguyên không âm. Chữ số cuối chỉ phụ thuộc d=a mod 10; nhân liên tiếp d mod 10 tạo trạng thái hữu hạn.
- Quy tắc: Liệt kê d, d² mod 10, d³ mod 10,... đến khi chu kỳ lặp. Nếu chu kỳ bắt đầu tại số mũ 1, chọn vị trí ((n−1) mod L)+1 khi n>0; xử lý n=0 riêng vì a⁰=1.
- Trace: Với 7^202, chữ số cuối theo số mũ 1,2,3,4 là 7,9,3,1 rồi lặp. 202 chia 4 dư 2, nên chữ số cuối là phần tử thứ 2, tức 9. Không tính lũy thừa lớn.
- Lập luận: Phép nhân chữ số cuối tương đương phép nhân modulo 10. Dãy trạng thái lặp sau nhiều nhất bốn bước với chữ số cơ số; dịch số mũ theo bội chu kỳ giữ nguyên chữ số cuối.
- Chi phí: Mô phỏng chu kỳ cần tối đa bốn phép nhân: O(1) thời gian và bộ nhớ. Chỉ cần phép chia lấy dư của n cho độ dài chu kỳ.
- Biên cần kiểm: Xử lý n=0 trước công thức vị trí. Với 0⁰, tuân quy ước của đề. Không dùng n mod L làm chỉ số khi chu kỳ đánh số từ số mũ 1 mà quên trường hợp dư 0.

Ôn [bài học](/bai-hoc/hsg11-chu-ky-chu-so-cuoi-luy-thua/).
