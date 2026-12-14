---
title: "Cấu trúc chương trình điều khiển robot"
summary: "Tổ chức chương trình robot thành khởi tạo, xử lí lệnh, kiểm tra trạng thái và kết thúc an toàn."
grades: [10]
topic: "Chuyên đề học tập Khoa học máy tính · robot giáo dục"
keywords: ["lớp 10", "robot", "chương trình điều khiển", "khởi tạo", "vòng lặp", "kiểm thử"]
---

## Sau bài này

- Chỉ ra được phần khởi tạo, phần điều khiển và điểm dừng của một chương trình robot.
- Sắp xếp được khối lệnh theo thứ tự có thể kiểm tra.
- Viết được kế hoạch thử trước khi cho đầu ra chuyển động.

## Một chương trình có cấu trúc

Tên lệnh khác nhau giữa GaraBlock, MakeCode, mBlock và phần mềm của từng bộ kit. Dù dùng khối hay văn bản, chương trình vẫn cần có cấu trúc rõ:

1. **Khởi tạo:** chọn thiết bị/cổng hoặc đặt giá trị ban đầu nếu cần.
2. **Bắt đầu:** chọn sự kiện bắt đầu hoặc điểm vào chương trình.
3. **Xử lí:** nhận lệnh, đọc đầu vào, kiểm tra điều kiện và cập nhật đầu ra.
4. **Kết thúc:** dừng động cơ hoặc đưa thiết bị về trạng thái an toàn khi nhiệm vụ hoàn tất.

Có chương trình chạy một lượt, có chương trình lặp để phản ứng với môi trường. Một vòng lặp cần điều kiện dừng hoặc cách thoát có chủ đích; nếu không, robot có thể tiếp tục hoạt động sau khi người học nghĩ rằng bài đã xong.

Ví dụ mã giả sau chỉ minh họa thứ tự, không phải khối lệnh của một hãng:

```text
khi bắt đầu
    đặt động cơ ở trạng thái dừng
    lặp khi chưa nhấn nút kết thúc
        đọc cảm biến
        nếu cảm biến báo điều kiện A
            thực hiện hành động ngắn
        nếu không
            giữ trạng thái an toàn
    dừng các đầu ra
```

## Kiểm tra theo từng lớp

Trước hết đọc lại chương trình và mô tả điều dự kiến xảy ra. Sau đó thử lần lượt: chương trình vừa bắt đầu; một đầu vào thông thường; một đầu vào ở sát ngưỡng; thao tác kết thúc. Ghi kết quả mong đợi và thực tế. Nếu khác, kiểm tra một nhóm lệnh mỗi lần thay vì thay đổi cả chương trình.

Khi thử phần chuyển động, đặt robot trên mặt phẳng trống, chọn tốc độ thấp và giữ tay gần nút dừng. Nếu chưa có thiết bị, truy vết các trạng thái trên giấy.

### Bài luyện

Hãy sắp xếp các khối: “đọc cảm biến”, “khởi tạo”, “dừng đầu ra”, “kiểm tra điều kiện”, “lặp”. Giải thích vì sao dừng đầu ra cần xuất hiện cả khi nhiệm vụ kết thúc.

### Đáp án gợi ý

Khởi tạo → vòng lặp gồm đọc và kiểm tra → dừng đầu ra. Dừng rõ ràng giúp trạng thái sau nhiệm vụ không phụ thuộc vào lệnh cuối tình cờ được chạy.
