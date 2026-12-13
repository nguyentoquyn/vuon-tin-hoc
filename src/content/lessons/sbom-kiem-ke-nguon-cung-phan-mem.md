---
title: "Kiểm kê thành phần phần mềm theo bản phát hành bằng SBOM"
summary: "Đọc phiên bản và quan hệ phụ thuộc để xác định bản phát hành nào chứa một thành phần cần rà soát."
grades: [12]
topic: "An toàn chuỗi cung ứng phần mềm"
keywords: ["lớp 12","SBOM","thành phần","phiên bản","phụ thuộc gián tiếp","bản phát hành"]
---

## Mục tiêu

- Giải thích SBOM mô tả các thành phần trong bản phát hành nào.
- Theo quan hệ phụ thuộc qua nhiều tầng.
- Dùng thông tin phiên bản để thu hẹp phạm vi rà soát.

## Danh mục thành phần của một bản phát hành

SBOM, viết tắt của Software Bill of Materials, ghi thông tin nhận dạng thành phần và quan hệ phụ thuộc. Một thành phần có thể được chương trình sử dụng trực tiếp hoặc xuất hiện qua thư viện khác. Cần biết SBOM được tạo cho bản phát hành, phạm vi và thời điểm nào để dùng đúng. [Hướng dẫn liên cơ quan về các thành phần tối thiểu của SBOM](https://www.cyber.gov.au/publication/2026-minimum-elements-for-a-software-bill-of-materials-sbom)

Vai trò của SBOM là giúp tìm thành phần và theo đường phụ thuộc. Khi có thông báo cần rà soát một phiên bản, nhóm bảo trì đối chiếu danh mục rồi xác nhận ảnh hưởng theo cách ứng dụng dùng thành phần đó. Nếu danh mục chỉ bao phủ một phần, cần làm rõ phần chưa kiểm kê.

## Ví dụ hai bản cổng thư viện

| Bản phát hành | Quan hệ trực tiếp | Quan hệ gián tiếp |
| --- | --- | --- |
| 1.2 | Cổng dùng InPhiếu 2.4 | InPhiếu 2.4 dùng BộChữ 1.0 |
| 1.3 | Cổng dùng InPhiếu 2.5 | InPhiếu 2.5 dùng BộChữ 1.1 |

Thông báo bảo trì nội bộ yêu cầu rà soát BộChữ 1.0. Bản 1.2 có đúng thành phần cần tìm qua InPhiếu 2.4. Hàng 1.3 ghi BộChữ 1.1 nên thông báo cụ thể này dẫn việc kiểm tra tới bản 1.2 trước.

## Thực hành

1. Với bản 1.2, viết đường phụ thuộc từ cổng đến BộChữ 1.0.
2. Một báo cáo chỉ ghi “Có InPhiếu” mà thiếu phiên bản. Cần thêm gì để phân biệt với ví dụ trên?
3. Bản 1.4 mới phát hành nhưng chưa có SBOM. Có thể dùng hai hàng trên để khẳng định bản 1.4 đang dùng BộChữ 1.1 không?

### Đáp án gợi ý

1. Cổng 1.2 → InPhiếu 2.4 → BộChữ 1.0.
2. Cần phiên bản chính xác của InPhiếu và các thành phần nó dùng, cùng bản phát hành chứa chúng.
3. Cần kiểm kê hoặc đối chiếu dữ liệu xây dựng của bản 1.4 vì thành phần và phiên bản có thể đã đổi.

Xem [cheatsheet của bài](/cheatsheet/sbom-kiem-ke-nguon-cung-phan-mem/).
