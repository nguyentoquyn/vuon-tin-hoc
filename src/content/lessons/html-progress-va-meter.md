---
title: "Phân biệt tiến độ công việc và số đo bằng progress và meter"
summary: "Gắn nhãn cho tiến độ tác vụ và đại lượng có khoảng đo, kể cả khi tiến độ chưa xác định."
grades: [12]
topic: "Khả năng tiếp cận nội dung web động"
keywords: ["lớp 12","HTML","progress","meter","label","tiến độ","số đo"]
---

## Mục tiêu

- Chọn `progress` cho tiến độ công việc và `meter` cho giá trị trong khoảng đã biết.
- Gắn nhãn HTML cho cả hai phần tử.
- Trình bày tác vụ đang chạy khi chưa biết lượng đã hoàn thành.

## Tác vụ và đại lượng

`progress` biểu diễn phần công việc đã hoàn thành. `max` là tổng mức và `value` là phần đã xong. Khi chưa biết tiến độ, bỏ thuộc tính `value` để biểu diễn trạng thái chưa xác định. Giá trị 0 biểu thị tiến độ xác định ở mức 0.

`meter` biểu diễn một đại lượng trong khoảng có cận, như số chỗ ngồi đang được dùng. Đặt `min`, `max` và `value` theo cùng đơn vị. Gắn nhãn bằng `label` có `for` khớp `id` để tên của thanh có ý nghĩa. [HTML Standard về progress](https://html.spec.whatwg.org/multipage/form-elements.html#the-progress-element), [HTML Standard về meter](https://html.spec.whatwg.org/multipage/form-elements.html#the-meter-element)

## Ví dụ thư viện đang xử lý dữ liệu

```html
<label for="tai">Nhập danh mục sách</label>
<progress id="tai" value="35" max="100">35%</progress>
<p>Đã nhập 35 trên 100 mục.</p>

<label for="cho">Số chỗ đang được dùng</label>
<meter id="cho" min="0" max="40" value="30">30 trên 40</meter>
<p>Còn 10 chỗ trống.</p>
```

Thanh đầu đo mức hoàn thành một lần nhập. Thanh sau biểu diễn tình trạng chỗ ngồi tại thời điểm đo. Nếu trang cập nhật các giá trị, cập nhật cả câu mô tả đi kèm.

## Thực hành

1. Tác vụ đang chuẩn bị tệp và chưa biết sẽ xử lý bao nhiêu mục. Viết phần tử thể hiện tiến độ.
2. Kho đang chứa 18 trên tối đa 30 hộp. Dùng phần tử nào và đặt giá trị nào?
3. Nếu câu “Đã nhập 35 trên 100 mục” còn giữ nguyên khi thanh tăng tới 70, sửa phần nào?

### Đáp án gợi ý

1. Ví dụ `<label for="chuan-bi">Đang chuẩn bị tệp</label><progress id="chuan-bi"></progress>`. Không có `value` nên trạng thái chưa xác định.
2. Dùng `meter` với `min="0" max="30" value="18"` và nhãn “Số hộp trong kho”.
3. Cập nhật lời mô tả thành “Đã nhập 70 trên 100 mục” cùng lúc cập nhật giá trị của thanh.

Xem [cheatsheet của bài](/cheatsheet/html-progress-va-meter/).
