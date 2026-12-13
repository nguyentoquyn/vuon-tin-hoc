---
title: "Giới hạn tốc độ yêu cầu bằng token bucket"
summary: "Cho phép một lượng yêu cầu dồn ngắn nhưng giữ tốc độ trung bình trong giới hạn."
grades: [12]
topic: "Điều tiết lưu lượng API"
keywords: ["lớp 12", "token bucket", "rate limiting", "API"]
---

## Sau bài này

- Mô tả sức chứa và tốc độ nạp token.
- Tính khi nào một yêu cầu được chấp nhận.
- Phân biệt burst ngắn với tốc độ trung bình.

## Gầu có dung lượng hữu hạn

Token bucket có dung lượng `B`. Token được nạp đều với tốc độ `r` mỗi giây, tối đa đến `B`. Mỗi yêu cầu cần một token; còn token thì cho qua, hết token thì từ chối hoặc chờ. Cơ chế cho phép một đợt yêu cầu ngắn đến nhanh nếu trước đó bucket đã đầy, nhưng giữ tốc độ dài hạn gần mức nạp.

Ví dụ bucket chứa tối đa 4 token, nạp 2 token/giây. Sau khi 4 yêu cầu đến cùng lúc, bucket rỗng. Nếu chờ 1 giây, có thể chấp nhận thêm 2 yêu cầu; token không tích lũy quá 4.

```text
token_moi = min(suc_chua, token_cu + toc_do_nap * thoi_gian)
nếu token_moi >= 1: chấp nhận và trừ 1
ngược lại: từ chối hoặc yêu cầu chờ
```

Hệ thống nhiều máy chủ cần đồng bộ bộ đếm hoặc chấp nhận sai số có kiểm soát. Giới hạn thường tính theo người dùng, khóa dịch vụ hoặc địa chỉ mạng tùy mục tiêu. Không đặt ngưỡng chặn quá thấp làm người dùng bình thường bị khóa; thông báo thời gian thử lại nếu có.

## Tự luyện

Bucket sức chứa 5, đang có 1 token, nạp 3 token/giây. Sau 2 giây có bao nhiêu token?

### Đáp án gợi ý

`min(5, 1 + 3×2) = 5` token.
