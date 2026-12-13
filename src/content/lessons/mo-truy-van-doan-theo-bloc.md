---
title: "Sắp xếp truy vấn đoạn theo khối với Mo"
summary: "Trả lời nhiều câu hỏi đoạn tĩnh bằng cách di chuyển hai biên có kiểm soát."
grades: [11]
topic: "Truy vấn ngoại tuyến trên dãy"
keywords: ["lớp 11", "Mo", "truy vấn đoạn", "tần suất", "offline"]
---

## Sau bài này

- Nhận biết truy vấn nào có thể được gom và trả lời sau khi biết toàn bộ câu hỏi.
- Sắp xếp truy vấn theo khối của đầu trái và thứ tự của đầu phải.
- Cập nhật một thống kê khi thêm hoặc bỏ một phần tử ở biên.

## Di chuyển hai đầu thay vì quét lại đoạn

Giả sử dãy không đổi và cần hỏi số giá trị phân biệt trên nhiều đoạn. Nếu xử lý riêng từng câu, một đoạn dài có thể phải duyệt lại nhiều lần. Mo chia vị trí đầu trái thành các khối độ dài gần căn bậc hai của N. Sắp xếp truy vấn theo khối này, rồi theo đầu phải; trong từng khối có thể đảo chiều sắp đầu phải để giảm quay lui.

Giữ đoạn hiện tại [L,R) và bảng tần suất. Khi thêm giá trị mới, tăng tần suất và tăng số phân biệt nếu tần suất vừa từ 0 lên 1. Khi bỏ giá trị, giảm tần suất và giảm số phân biệt nếu tần suất vừa về 0.

Với dãy [1,2,1,3,2], truy vấn [0,3) có hai giá trị phân biệt; [1,5) có ba. Khi chuyển giữa chúng, chỉ dịch hai biên và cập nhật tần suất, không dựng lại tập giá trị từ đầu.

## Tự kiểm tra

1. Với [4,4,7,4], đoạn [1,4) có bao nhiêu giá trị phân biệt?
2. Khi bỏ một phần tử có tần suất 2 khỏi đoạn hiện tại, số giá trị phân biệt có đổi không?

### Đáp án gợi ý

1. Hai giá trị: 4 và 7.
2. Không; tần suất giảm còn 1 nên giá trị đó vẫn còn trong đoạn.

## Giới hạn

Mo phù hợp khi mọi truy vấn đã biết trước và có thể cập nhật thống kê bằng các phép thêm/bỏ ở hai đầu. Không phải mọi truy vấn đều có thể duy trì hiệu quả theo cách này; cập nhật dãy giữa các câu hỏi cần biến thể riêng.

