---
title: "Tách đỉnh để tìm các đường đi không chung đỉnh trung gian"
summary: "Đổi giới hạn dùng chung đỉnh thành dung lượng trên cạnh nối hai bản sao."
grades: [12]
topic: "Tách đỉnh để tìm các đường đi không chung đỉnh trung gian"
keywords: ["lớp 12","HSG Tin học","ICPC","Luồng mạng và ghép cặp","vertex splitting","đường đi rời nhau"]
---

## Sau bài này

Đổi giới hạn dùng chung đỉnh thành dung lượng trên cạnh nối hai bản sao.

## Ý tưởng và điều kiện áp dụng

Đỉnh giữa v được thay bằng v_in→v_out có dung lượng 1. Giữ s và t nguyên để mọi đường dùng chung hai đầu. Mỗi cung gốc u→v chuyển thành cung u_out→v_in dung lượng 1, dùng đỉnh gốc trực tiếp tại đầu s hoặc t. Cạnh trực tiếp s→t cũng có dung lượng 1, nên mỗi cạnh trực tiếp chỉ đóng góp một đường. Với dung lượng nguyên, luồng nguyên phân rã thành đường và chu trình. Bỏ chu trình, mỗi đường chiếm một số đỉnh giữa riêng. Mạng tăng kích thước O(V+E).

## Ví dụ có lời giải

Hai đường s→a→x→t và s→b→x→t khác cạnh vào x nhưng chung đỉnh x. Cạnh x_in→x_out chỉ có dung lượng 1, nên luồng tối đa là 1. Thêm s→c→t sẽ tạo đường thứ hai.

## Luyện tập

1. Nếu đề chỉ cấm trùng cạnh, có cần tách x như trên không?
2. Nếu chỉ có một cạnh s→t, luồng cực đại bằng bao nhiêu?

## Đáp án

1. Không. Dùng các cạnh dung lượng 1 trong đồ thị gốc, vì đỉnh giữa được chia sẻ.
2. Bằng 1. Cạnh trực tiếp có dung lượng 1 dù đồ thị không có đỉnh trung gian.

Xem [phiếu tra nhanh](/cheatsheet/icpc-tach-dinh-tim-duong-rieng/).
