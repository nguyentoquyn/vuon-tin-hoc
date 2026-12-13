---
title: "Sắp xếp phông nền và lớp nhân vật trên sân khấu"
summary: "Chuyển cảnh và đặt nhân vật trước hoặc sau để sân khấu kể chuyện rõ ràng."
grades: [4]
topic: "Lập trình trực quan: sân khấu và phông nền"
keywords: ["lớp 4", "Scratch", "phông nền", "lớp nhân vật", "chuyển cảnh"]
---

## Sau bài này

- Chọn phông nền phù hợp với từng cảnh.
- Dùng thông điệp hoặc sự kiện để chuyển sang cảnh tiếp theo.
- Sắp lớp trước/sau để nhân vật không bị che khuất ngoài ý muốn.

## Phông nền giúp chia câu chuyện thành cảnh

Sân khấu có thể có nhiều phông nền, ví dụ `san_truong`, `thu_vien` và `cong_vien`. Khi câu chuyện sang địa điểm mới, kịch bản có thể đổi phông nền:

```text
khi bấm cờ xanh
chuyển phông nền thành san_truong
đợi người xem bấm phím cách
chuyển phông nền thành thu_vien
```

Nếu nhiều nhân vật cùng phản hồi khi cảnh đổi, có thể phát một thông điệp như `bat_dau_canh_2`, rồi để mỗi nhân vật có kịch bản riêng khi nhận thông điệp.

## Vật nào ở phía trước?

Nhân vật ở lớp trước che một phần nhân vật ở lớp sau. Khi một nhân vật cần hiện rõ, dùng lệnh đưa ra trước hoặc đưa về lớp trước nhất. Kiểm tra thứ tự lớp sau khi đổi phông nền để bảo đảm không che nhân vật quan trọng.

## Luyện tập

Tạo truyện hai cảnh ở sân trường và thư viện. Khi đổi cảnh, nhân vật chính đi vào từ mép sân khấu. Thêm một đồ vật trang trí nằm phía sau nhân vật.

1. Phông nền nào nên hiện khi bắt đầu câu chuyện?
2. Nếu nhân vật bị cây che mất, nên kiểm tra điều gì?
3. Vì sao dùng tên thông điệp riêng cho cảnh giúp chương trình dễ hiểu?

### Đáp án gợi ý

1. Phông nền của cảnh đầu.
2. Thứ tự lớp trước/sau.
3. Tên thông điệp cho biết nhân vật đang phản hồi sự kiện nào.
