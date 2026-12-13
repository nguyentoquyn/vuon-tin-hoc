---
title: "Kiểm tra dữ liệu số nhập bằng Number và Number.isNaN"
summary: "Chuyển chuỗi từ biểu mẫu thành số rồi từ chối trường hợp không thể phân tích."
grades: [9]
topic: "Chuyển đổi và kiểm tra dữ liệu nhập trong JavaScript"
keywords: ["lớp 9","JavaScript","Number","Number.isNaN","biểu mẫu"]
---

## Sau bài này
- Giải thích vì sao giá trị từ ô văn bản thường là chuỗi.
- Chuyển chuỗi số bằng Number và kiểm tra NaN.
- Từ chối chuỗi rỗng riêng để không hiểu nhầm thành số 0.

## Phân biệt số 0 với dữ liệu không hợp lệ

Number("12") tạo số 12; Number("mười") tạo NaN. Number("") lại cho 0, nên chỉ kiểm tra Number.isNaN chưa đủ nếu ô rỗng cần báo thiếu.

Hãy kiểm chuỗi sau trim có rỗng không, rồi chuyển số và kiểm tra Number.isFinite nếu cần số hữu hạn. Quy định rõ số âm, số thập phân và khoảng giá trị được phép.

~~~javascript
function docSo(text) {
  const sach = text.trim();
  if (sach === "") return { hopLe: false, lyDo: "Thiếu giá trị" };
  const so = Number(sach);
  if (!Number.isFinite(so)) return { hopLe: false, lyDo: "Không phải số hữu hạn" };
  return { hopLe: true, giaTri: so };
}
~~~

Chuỗi rỗng bị tách riêng trước Number; Infinity cũng bị từ chối khi yêu cầu số hữu hạn.

## Luyện tập
1. Number("0") và Number("") cho kết quả gì?
2. Với ô nhập "abc", hàm trên trả loại kết quả nào?

### Đáp án gợi ý
1. Cả hai đều là số 0; vì thế phải kiểm chuỗi rỗng riêng.
2. Kết quả không hợp lệ với lý do "Không phải số hữu hạn".

Xem [cheatsheet của bài](/cheatsheet/javascript-kiem-tra-so-nhap-bang-number-isnan/).
