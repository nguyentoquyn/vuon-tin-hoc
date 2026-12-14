---
title: "Dự án robot vượt tuyến trên sa bàn"
summary: "Tích hợp động cơ, cảm biến và phụ kiện trong một dự án có tiêu chí kiểm thử, hồ sơ nhóm và quy tắc an toàn."
grades: [10]
topic: "Chuyên đề học tập Khoa học máy tính · robot giáo dục"
keywords: ["lớp 10", "robot", "dự án", "sa bàn", "cảm biến", "kiểm thử"]
---

## Mục tiêu và đầu ra

Thiết kế một robot giáo dục đi từ điểm xuất phát tới đích trên sa bàn, theo vạch và dừng khi gặp vật cản. Dự án có thể làm bằng robot thật dưới hướng dẫn của giáo viên hoặc bằng mô phỏng/bản đồ giấy.

Nhóm nộp bốn sản phẩm: sơ đồ các bộ phận và kết nối theo đúng kit; lưu đồ hoặc mã giả; bảng ca kiểm thử; nhật kí thay đổi. Phân vai người lập trình, người kiểm tra tín hiệu, người ghi kết quả và người phụ trách vùng chạy.

## Quy tắc điều khiển

Một phương án giả lập:

§§§text
khi bắt đầu
    xác nhận cảm biến và đầu ra đã sẵn sàng
    lặp đến khi tới đích hoặc có lệnh dừng
        nếu vật cản ở gần
            dừng động cơ
            bật đèn cảnh báo
        nếu không
            theo vạch ở tốc độ thấp
    dừng động cơ
    tắt còi
§§§

Mã giả không phải chương trình hoàn chỉnh cho một hãng robot. Ngưỡng, tên lệnh và cách phát hiện đích cần hiệu chỉnh theo bộ kit/sa bàn.

## Ca kiểm thử tối thiểu

| Ca | Điều kiện | Kết quả cần thấy |
| --- | --- | --- |
| A | Không có vật cản, cảm biến thấy vạch | Robot theo vạch trong vùng thử |
| B | Đặt vật cản mềm ở vị trí đã định | Robot dừng và báo trạng thái |
| C | Cảm biến không thấy vạch | Robot dừng hoặc chuyển sang trạng thái an toàn đã thống nhất |
| D | Robot tới đích | Động cơ dừng, nhóm ghi nhận hoàn tất |
| E | Giáo viên phát lệnh dừng | Mọi đầu ra chuyển động dừng |

Nếu sai, lưu lại tín hiệu cảm biến, nhánh lệnh và kết quả; đổi một yếu tố mỗi lượt. Kiểm thử ở tốc độ thấp trên vùng phẳng, trống, có người giám sát. Không chạy gần mép bàn, cầu thang, người đi lại hoặc vật dễ vỡ; không chạm bánh/khớp khi robot đang có nguồn.

## Tự đánh giá

- Robot có dừng đúng khi gặp vật cản/đến đích không?
- Cảm biến, động cơ và phụ kiện có được kiểm tra riêng trước khi ghép không?
- Nhóm có thể giải thích mỗi điều kiện và lệnh đầu ra không?
- Hồ sơ có ghi ca chưa đạt và điều chỉnh tương ứng không?

Dự án hoàn chỉnh không chỉ là robot chạy được một lượt; nhóm cần chứng minh được quy tắc, giới hạn và cách kiểm tra.
