---
title: "Đếm số lời giải cùng đạt giá trị tối ưu"
summary: "Lưu giá trị tối ưu và số cách đạt giá trị đó bằng phép gộp có hòa."
grades: [11]
topic: "Thiết kế quy hoạch động HSG"
keywords: ['lớp 11', 'HSG', 'quy hoạch động', 'thiết kế trạng thái']
---

## Mục tiêu
Lưu giá trị tối ưu và số cách đạt giá trị đó bằng phép gộp có hòa.

## Bài toán và giả định
Mỗi trạng thái lưu best và ways. best là chi phí nhỏ nhất, ways là số cách đạt best; trạng thái chưa tới có best=INF, ways=0.

## Thiết kế
Với mỗi chuyển có ứng viên cand và số cách w: cand tốt hơn thì thay best và ways=w; cand bằng best thì cộng ways+=w; cand tệ hơn thì bỏ. Với tối đa hóa, đảo chiều so sánh.

## Ví dụ từng bước
DAG có s→a,s→b trọng số 1; a→t,b→t trọng số 2; s→t trọng số 5. Hai đường đầu tới t đều có chi phí 3 nên best=3, ways=2; cạnh trực tiếp không cải thiện.

## Vì sao đúng
Các đường đến t phân theo cạnh cuối nên nhóm tiền nhiệm rời nhau. Chọn giá trị tốt nhất giữa nhóm; nếu nhiều nhóm hòa thì cộng số cách của chúng để không bỏ nghiệm tối ưu.

## Độ phức tạp và biên
Trên DAG, mỗi cạnh cập nhật một lần: O(V+E). Lưu trạng thái O(V); số cách có thể cần modulo. Khởi tạo nguồn bằng chi phí 0 và một cách; trạng thái khác 0 cách. Cạnh song song cần được xem là lựa chọn riêng hay không theo đề.

## Bài tập
1. Ở ví dụ, chi phí ngắn nhất tới t và số đường đạt nó là bao nhiêu?
2. Một ứng viên có cùng best hiện tại, ways cần cập nhật thế nào?

## Lời giải có giải thích
1. Chi phí 3, có 2 đường: s-a-t và s-b-t.
2. Cộng số cách ứng viên vào ways, giữ nguyên best; nếu chỉ lấy min sẽ làm mất cách đồng tối ưu.

Xem [cheatsheet](/cheatsheet/hsg11-dp-dem-so-phuong-an-toi-uu/).
