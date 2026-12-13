---
title: "Gom tác vụ bằng Promise.all và Promise.allSettled"
summary: "Chọn cách thu kết quả khi cần mọi tác vụ thành công hoặc cần ghi nhận mọi trạng thái."
grades: [10]
topic: "Phối hợp nhiều tác vụ bất đồng bộ JavaScript"
keywords: ["lớp 10","JavaScript","Promise.all","Promise.allSettled","bất đồng bộ"]
---

## Sau bài này
- Chọn Promise.all khi mọi kết quả đều cần thành công.
- Dùng Promise.allSettled khi cần trạng thái của từng tác vụ.
- Nhận ra lỗi của một Promise không tự hủy các tác vụ còn lại.

## Hai cách gom kết quả

Promise.all nhận một tập Promise và trả kết quả theo đúng thứ tự đầu vào khi tất cả hoàn tất thành công. Nếu một Promise bị từ chối, Promise tổng bị từ chối sớm; các tác vụ đã bắt đầu khác vẫn có thể tiếp tục chạy.

Promise.allSettled đợi mọi tác vụ kết thúc rồi trả mỗi trạng thái là fulfilled hoặc rejected kèm giá trị/lý do tương ứng. Dùng nó khi trang cần hiện phần nào tải được, phần nào lỗi. Cả hai không tự hủy yêu cầu; muốn hủy cần API hỗ trợ riêng.

~~~javascript
const ketQua = await Promise.allSettled([
  layHoSo(),
  layHuyHieu()
]);
~~~

Nếu layHoSo lỗi nhưng layHuyHieu thành công, mảng kết quả vẫn chứa hai trạng thái riêng để giao diện quyết định cách hiển thị.

## Luyện tập
1. Trang cần hiện báo cáo thành công chỉ khi cả ba nguồn dữ liệu tải xong. Chọn API nào?
2. Một ô thông tin lỗi nhưng các ô khác vẫn cần hiển thị kết quả. Chọn API nào?

### Đáp án gợi ý
1. Promise.all.
2. Promise.allSettled.

Tham khảo: [MDN Promise.allSettled](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/allSettled).

Xem [cheatsheet của bài](/cheatsheet/javascript-promise-all-va-allsettled/).
