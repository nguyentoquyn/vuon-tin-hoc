---
title: "Model Registry – Quản lý phiên bản mô hình học máy"
summary: "Gắn tệp mô hình với dữ liệu, cấu hình và kết quả đánh giá để chọn bản triển khai."
grades: [12]
topic: "Quản lý vòng đời mô hình học máy"
keywords: ["lớp 12", "model registry", "model versioning", "provenance", "triển khai"]
---

## Mục tiêu

- Liệt kê thông tin cần lưu cùng một phiên bản mô hình.
- Truy nguồn dữ liệu, mã và cấu hình tạo ra artifact.
- Dùng metric và trạng thái để chọn bản phát hành hoặc quay lại bản trước.

## Tệp mô hình cần có lịch sử

Model registry là nơi ghi nhận các artifact mô hình và metadata liên quan. Một mục có thể chứa mã định danh, tệp trọng số, phiên bản mã, tập dữ liệu hoặc bản băm của nó, cấu hình huấn luyện, metric và trạng thái như thử nghiệm, kiểm tra hay được phép triển khai.

Registry giúp so sánh và truy lại bản đã phát hành, nhưng bản thân nó không chứng minh dữ liệu hợp lệ hoặc kết quả có thể tái lập. Cần lưu đủ phụ thuộc, quy trình cấp quyền và cách xác minh file; không đưa dữ liệu cá nhân nhạy cảm vào metadata công khai.

## Ví dụ

Mô hình v3 có độ chính xác 92% trên tập kiểm tra V5, dùng mã commit C17 và cấu hình learning rate 0,001. Mô hình v4 có 92,4% nhưng chưa qua kiểm tra độ lệch theo nhóm. Registry giữ cả hai; nhóm chỉ chuyển v4 sang trạng thái phát hành sau khi hoàn tất kiểm tra còn thiếu.

## Luyện tập

1. Nêu bốn loại metadata hữu ích để biết tệp mô hình được tạo ra từ đâu.
2. Mô hình mới có metric tổng tốt hơn nhưng chưa đánh giá một nhóm người dùng quan trọng. Có nên phát hành ngay không?

## Đáp án gợi ý

1. Ví dụ: mã phiên bản, phiên bản mã nguồn, phiên bản dữ liệu, cấu hình huấn luyện, metric hoặc người phê duyệt.
2. Chưa. Cần hoàn thành đánh giá phù hợp và xem rủi ro trước khi chuyển sang phát hành.

Xem [cheatsheet của bài](/cheatsheet/model-registry-va-nguon-goc/).
