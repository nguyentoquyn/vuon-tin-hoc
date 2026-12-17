---
title: "Tra nhanh – Tính ngưỡng bằng nguyên lý Dirichlet"
summary: "Tra nhanh: Tính ngưỡng số vật tối thiểu để buộc một ngăn chứa nhiều vật theo Dirichlet."
grades: [11]
topic: "Tổ hợp HSG"
keywords: ['lớp 11', 'HSG', 'lập luận', 'toán rời rạc']
lesson: "hsg11-dirichlet-nhieu-vat-nhieu-ngan"
---

## Tra nhanh
- Mô hình: Nếu phân N vật vào k ngăn, ít nhất một ngăn có ít nhất ceil(N/k) vật. Để buộc một ngăn có r vật, cần k(r−1)+1 vật.
- Quy tắc: Dùng phản chứng: nếu mỗi ngăn có nhiều nhất r−1 vật, tổng không quá k(r−1). Vật tiếp theo buộc một ngăn đạt r. Nêu rõ vật và ngăn trong bài toán cụ thể.
- Trace: 13 chiếc tất chia theo 4 màu. Nếu mỗi màu có nhiều nhất 3 chiếc thì tổng nhiều nhất 12; có 13 chiếc nên một màu có ít nhất 4. Ngưỡng là 4(4−1)+1=13.
- Lập luận: Giả sử kết luận sai thì mọi ngăn nhiều nhất r−1 vật, tổng tối đa k(r−1). Vượt ngưỡng đó tạo mâu thuẫn; không cần biết cách phân.
- Chi phí: Tính ngưỡng mất O(1). Nếu cần tìm ngăn cụ thể từ dữ liệu, đếm từng ngăn trong O(N+k).
- Biên cần kiểm: Cần k>0. Ngăn rỗng vẫn được tính; công thức ceil(N/k) áp dụng cho N không âm.

Ôn [bài học](/bai-hoc/hsg11-dirichlet-nhieu-vat-nhieu-ngan/).
