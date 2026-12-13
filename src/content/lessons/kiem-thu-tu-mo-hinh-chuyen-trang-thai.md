---
title: "Sinh ca kiểm thử từ mô hình trạng thái"
summary: "Mô tả trạng thái hợp lệ rồi sinh chuỗi thao tác để tìm chuyển tiếp sai."
grades: [11]
topic: "Kiểm thử dựa trên mô hình"
keywords: ["lớp 11", "model-based testing", "trạng thái", "chuyển tiếp", "kiểm thử"]
---

## Mục tiêu

1. Vẽ tập trạng thái và chuyển tiếp hợp lệ của một chức năng.
2. Sinh chuỗi thao tác theo mô hình để thử chương trình.
3. So trạng thái thực tế với trạng thái dự kiến sau mỗi bước.

## Kiến thức

Một giao diện thường chỉ cho phép một số thao tác tùy trạng thái, chẳng hạn bản nháp có thể lưu hoặc gửi nhưng bản đã gửi không sửa trực tiếp. Kiểm thử dựa trên mô hình ghi trạng thái, thao tác và chuyển tiếp được phép, rồi sinh các chuỗi thao tác để thử. Sau mỗi bước, so trạng thái chương trình với mô hình. Mô hình cũng có thể sinh thao tác sai để kiểm tra chương trình từ chối đúng cách; mô hình tốt cần dựa trên yêu cầu đã thống nhất.

## Ví dụ

Mô hình bài nộp có trạng thái Nháp, Đã gửi và Đã chấm. Từ Nháp có thể Gửi; từ Đã gửi có thể Rút nếu còn hạn; từ Đã chấm không có chuyển tiếp Rút. Ca thử Nháp→Gửi→Rút phải được chấp nhận, còn Nháp→Chấm phải bị từ chối.

## Luyện tập

1. Vì sao cần so trạng thái sau từng thao tác thay vì chỉ kiểm tra màn hình cuối?
2. Theo mô hình ví dụ, thao tác Chấm từ Nháp được xử lý ra sao?

### Đáp án gợi ý

1. Sai lệch có thể phát sinh ở bước giữa nhưng bị che bởi thao tác sau.
2. Bị từ chối vì không có chuyển tiếp hợp lệ từ Nháp sang Đã chấm.

Xem [cheatsheet của bài](/cheatsheet/kiem-thu-tu-mo-hinh-chuyen-trang-thai/).

