---
title: "Đếm điểm bị thống trị trong ba chiều bằng CDQ"
summary: "Chia theo x, trộn theo y và hỏi Fenwick theo z."
grades: [12]
topic: "Đếm điểm bị thống trị trong ba chiều bằng CDQ"
keywords: ["lớp 12","HSG Tin học","ICPC","Truy vấn ngoại tuyến và dữ liệu động","CDQ divide and conquer","dominance"]
---

## Sau bài này

Chia theo x, trộn theo y và hỏi Fenwick theo z.

## Ý tưởng và điều kiện áp dụng

Với mỗi điểm p, đếm các điểm khác q có q.x≤p.x, q.y≤p.y và q.z≤p.z. Sắp theo (x,y,z), rồi gộp tọa độ trùng thành một nhóm có số bản sao m. Nhờ thứ tự từ điển, một nhóm khác tọa độ bị p thống trị luôn đứng trước nhóm của p.

CDQ chia dãy nhóm thành hai nửa. Trong bước tính đóng góp từ trái sang phải, quét hai phía theo y tăng. Với mỗi nhóm phải, chèn các nhóm trái có y không lớn hơn bằng cách cộng **số bản sao m**, thay vì 1, ở hạng z của từng nhóm trong Fenwick. Hỏi tổng tiền tố đến hạng z của nhóm phải. Sau bước trộn, trừ chính các lượng m đã chèn. Với mỗi bản sao trong một nhóm kích thước m, cộng thêm m−1 vào kết quả của nhóm để tính các bản sao trùng tọa độ khác nó.

## Ví dụ có lời giải

Có hai bản sao của A=(1,1,1), một B=(1,2,2) và một C=(2,1,3). Nhóm A có m=2 nên Fenwick ghi 2 tại hạng z của A. B và C mỗi điểm thống trị cả hai bản sao A. B không được tính vào đáp án của C vì B.y=2>C.y=1. C không được tính vào đáp án của B vì C.x=2>B.x=1. Mỗi bản sao A chỉ thống trị bản sao A còn lại. Kết quả lần lượt là 1,1,2,2.

## Luyện tập

1. Có hai bản sao tọa độ (1,1,1). Mỗi bản sao nhận thêm mấy điểm khác trùng tọa độ?
2. Nếu đề yêu cầu x nhỏ hơn nghiêm ngặt, có thể chia đôi nhóm cùng x tùy ý không?

## Đáp án

1. Một, vì chỉ loại chính bản thân.
2. Không được tính đóng góp chéo giữa các điểm cùng x. Phải đổi cách chia nhóm hoặc lọc riêng.

Xem [phiếu tra nhanh](/cheatsheet/icpc-cdq-dem-thong-tri-ba-chieu/).
