---
title: "Tách luồng nguyên thành các đường thực tế"
summary: "Khôi phục lộ trình từ các giá trị luồng trên cạnh, kể cả khi có chu trình."
grades: [12]
topic: "Tách luồng nguyên thành các đường thực tế"
keywords: ["lớp 12","HSG Tin học","ICPC","Luồng mạng và ghép cặp","phân rã luồng","đường đi"]
---

## Sau bài này

Khôi phục lộ trình từ các giá trị luồng trên cạnh, kể cả khi có chu trình.

## Ý tưởng và điều kiện áp dụng

Để tìm đường, chỉ theo cạnh gốc đang chở luồng dương; dùng DFS với dấu thăm để tránh quay vòng. Trừ giá trị nhỏ nhất trên đường s→t tìm được, hoặc phần giá trị còn cần phân rã nếu có luồng chảy qua nguồn theo chu trình. Khi hết giá trị s→t, phần còn lại là tuần hoàn và phân rã thành chu trình. Mỗi lượt với nút thắt làm một cạnh hết luồng. Cách cài đặt quét lại từ đầu có cận O(E(V+E)).

## Ví dụ có lời giải

s→a, a→t cùng chở 3. a→b và b→a cùng chở 2. Lấy đường s→a→t trọng số 3 và trừ khỏi hai cạnh. Chu trình a→b→a chở 2 còn lại không thay đổi giá trị từ nguồn sang đích.

## Luyện tập

1. Nếu tìm đường qua hai cạnh chở 6 và 4, có thể trừ tối đa mấy đơn vị?
2. Có nên tìm đường trên cạnh dư dương để đọc luồng đã gửi không?

## Đáp án

1. 4, vì cạnh thứ hai là nút thắt.
2. Không. Cạnh dư mô tả khả năng chỉnh sửa, còn phân rã cần luồng dương đang có.

Xem [phiếu tra nhanh](/cheatsheet/icpc-phan-ra-luong-thanh-duong/).
