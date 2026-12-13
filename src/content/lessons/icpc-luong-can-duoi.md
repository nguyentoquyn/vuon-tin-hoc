---
title: "Kiểm tra luồng tuần hoàn có cận dưới"
summary: "Trừ phần bắt buộc rồi cân bằng các đỉnh bằng nguồn và đích phụ."
grades: [12]
topic: "Kiểm tra luồng tuần hoàn có cận dưới"
keywords: ["lớp 12","HSG Tin học","ICPC","Luồng mạng và ghép cặp","tuần hoàn","cận dưới"]
---

## Sau bài này

Trừ phần bắt buộc rồi cân bằng các đỉnh bằng nguồn và đích phụ.

## Ý tưởng và điều kiện áp dụng

Với cạnh u→v có cận dưới L và cận trên U, cố định L trước rồi cho cạnh còn lại dung lượng U−L. Đặt b(v) bằng tổng L vào trừ tổng L ra. Đỉnh b>0 phải gửi thêm b, nên thêm cạnh nguồn phụ đến v có dung lượng b. Đỉnh b<0 nối tới đích phụ với dung lượng −b. Có tuần hoàn khả thi khi luồng cực đại bão hòa toàn bộ cạnh ra khỏi nguồn phụ. Cộng lại từng L để thu nghiệm. Phép dựng cần O(V+E) ngoài chi phí luồng cực đại.

## Ví dụ có lời giải

a→b bắt buộc 2 đơn vị, tối đa 3. b→a cho phép 0 đến 2. Ta có b(a)=−2, b(b)=2. Đường nguồn phụ→b→a→đích phụ gửi được 2. Phục hồi a→b=2 và b→a=2.

## Luyện tập

1. Nếu b→a tối đa 1, còn nghiệm không?
2. Nếu mọi cận dưới bằng 0, luồng tuần hoàn nào luôn khả thi?

## Đáp án

1. Không. Nguồn phụ cần gửi 2 nhưng chỉ chuyển được 1 qua b→a.
2. Mọi cạnh có luồng 0 nếu tất cả cận trên đều không âm.

Xem [phiếu tra nhanh](/cheatsheet/icpc-luong-can-duoi/).
