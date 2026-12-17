---
title: "Chọn các vị trí không kề nhau trên vòng tròn để đạt tổng lớn nhất"
summary: "Tối đa tổng trên vòng tròn bằng cách tách hai trường hợp đầu-cuối."
grades: [11]
topic: "Quy hoạch động HSG"
keywords: ['lớp 11', 'HSG', 'quy hoạch động', 'lập trình thi đấu']
---

## Mục tiêu
Tối đa tổng trên vòng tròn bằng cách tách hai trường hợp đầu-cuối.

## Bài toán và giả định
Có n giá trị xếp thành vòng; vị trí 0 và n−1 cũng kề nhau. Cho phép chọn rỗng. Hàm line(L,R) trả tổng lớn nhất trên dãy con tuyến tính L..R không chọn hai vị trí kề.

## Thiết kế
Không thể chọn đồng thời vị trí đầu và cuối. Tách: loại vị trí cuối và giải line(0,n−2), hoặc loại vị trí đầu và giải line(1,n−1). Lấy max hai kết quả; line dùng truy hồi lấy/bỏ thông thường.

## Ví dụ từng bước
Với [5,1,4,3], trường hợp bỏ cuối cho dãy [5,1,4] và chọn 5+4=9. Trường hợp bỏ đầu cho [1,4,3] có max 4. Đáp án trên vòng là 9; không được cộng 5+3 vì hai đầu kề nhau.

## Vì sao đúng
Mọi tập hợp lệ trên vòng không chứa đồng thời hai đầu, nên thuộc ít nhất một nhánh. Mỗi nhánh bỏ một đầu và dùng DP đường thẳng, nơi truy hồi đã xét đủ chọn/bỏ; lấy max không bỏ nghiệm tối ưu.

## Độ phức tạp và biên
O(n) thời gian, O(1) bộ nhớ cho hai lần DP tuyến tính. Có thể xử lý từng nhánh bằng cùng hàm. n=1 và n=2 cần xử lý riêng để tránh đoạn rỗng hoặc đếm một vị trí hai lần. Cho phép tập rỗng nên đáp án không âm; nếu bắt buộc chọn một, đổi cơ sở.

## Bài tập
1. Với [5,1,4,3], tổng lớn nhất là bao nhiêu?
2. Với ba vị trí trên vòng có giá trị [4,1,4], có thể chọn hai vị trí giá trị 4 cùng lúc không?

## Lời giải có giải thích
1. 9, chọn vị trí 0 và 2; hai vị trí này không kề trên vòng.
2. Không. Trên vòng 3 đỉnh mọi cặp vị trí đều kề nhau, nên chỉ được chọn một trong hai; giá trị tối ưu là 4.

Xem [cheatsheet](/cheatsheet/hsg11-dp-tren-vong-tron-khong-ke-nhau/).
