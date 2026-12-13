---
title: "Tra nhanh: Đếm số lời giải cùng đạt giá trị tối ưu"
summary: "Tra nhanh: Lưu giá trị tối ưu và số cách đạt giá trị đó bằng phép gộp có hòa."
grades: [11]
topic: "Thiết kế quy hoạch động HSG"
keywords: ['lớp 11', 'HSG', 'quy hoạch động', 'thiết kế trạng thái']
lesson: "hsg11-dp-dem-so-phuong-an-toi-uu"
---

## Tra nhanh
- Mô hình: Mỗi trạng thái lưu best và ways. best là chi phí nhỏ nhất, ways là số cách đạt best; trạng thái chưa tới có best=INF, ways=0.
- Quy tắc: Với mỗi chuyển có ứng viên cand và số cách w: cand tốt hơn thì thay best và ways=w; cand bằng best thì cộng ways+=w; cand tệ hơn thì bỏ. Với tối đa hóa, đảo chiều so sánh.
- Trace: DAG có s→a,s→b trọng số 1; a→t,b→t trọng số 2; s→t trọng số 5. Hai đường đầu tới t đều có chi phí 3 nên best=3, ways=2; cạnh trực tiếp không cải thiện.
- Lập luận: Các đường đến t phân theo cạnh cuối nên nhóm tiền nhiệm rời nhau. Chọn giá trị tốt nhất giữa nhóm; nếu nhiều nhóm hòa thì cộng số cách của chúng để không bỏ nghiệm tối ưu.
- Chi phí: Trên DAG, mỗi cạnh cập nhật một lần: O(V+E). Lưu trạng thái O(V); số cách có thể cần modulo.
- Biên cần kiểm: Khởi tạo nguồn bằng chi phí 0 và một cách; trạng thái khác 0 cách. Cạnh song song cần được xem là lựa chọn riêng hay không theo đề.

Ôn [bài học](/bai-hoc/hsg11-dp-dem-so-phuong-an-toi-uu/).
