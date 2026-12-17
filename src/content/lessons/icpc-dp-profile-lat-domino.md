---
title: "Profile DP – Đếm cách lát bảng bằng domino"
summary: "Dùng mặt nạ ghi các ô nhô sau mỗi cột để đếm cách lát."
grades: [12]
topic: "Profile DP – Đếm cách lát bảng bằng domino"
keywords: ["lớp 12","HSG Tin học","ICPC","Tối ưu quy hoạch động","broken profile","domino tiling"]
---

## Sau bài này

Dùng mặt nạ ghi các ô nhô sau mỗi cột để đếm cách lát.

## Ý tưởng và điều kiện áp dụng

Quét từng cột của bảng rộng n theo chiều ngang, cao h nhỏ. Mặt nạ đầu cột đánh dấu ô đã bị domino ngang từ cột trước chiếm. Chọn ô trống đầu tiên, thử đặt domino dọc nếu ô kế cùng cột trống hoặc đặt ngang vào cột sau nếu có. Khi lấp cột hiện tại, cộng vào mặt nạ cột sau. Bắt đầu và kết thúc với mặt nạ 0. Số trạng thái theo cột là 2^h, nên chọn chiều ngắn làm h.

## Ví dụ có lời giải

Với bảng cao 3 và rộng 2, bit thấp ứng với hàng trên. Ở cột đầu, một domino ngang ở hàng trên cùng và một domino dọc phía dưới sinh mặt nạ 001. Đổi vị trí ngang xuống hàng cuối thì được 100. Ba domino ngang sinh 111. Cột sau có đúng một cách hoàn thiện mỗi mặt nạ, nên tổng là 3.

## Luyện tập

1. Bảng 1×3 có lát kín được không?
2. Vì sao không chấp nhận mặt nạ cuối khác 0?

## Đáp án

1. Không, tổng 3 ô là lẻ trong khi mỗi domino chiếm 2 ô.
2. Nó đòi một domino đã vượt qua mép bảng.

Xem [phiếu tra nhanh](/cheatsheet/icpc-dp-profile-lat-domino/).
