---
title: "Trả mã thoát rõ ràng từ chương trình Python"
summary: "Dùng stdout cho kết quả, stderr cho chẩn đoán và mã thoát để công cụ khác biết lệnh thành công hay thất bại."
grades: [10]
topic: "Giao diện dòng lệnh và mã thoát Python"
keywords: ["lớp 10","Python","CLI","mã thoát","stdout","stderr"]
---

## Mục tiêu

- Phân biệt luồng kết quả với luồng thông báo lỗi.
- Trả mã 0 khi hoàn thành và mã khác 0 khi thao tác thất bại.
- Tổ chức hàm main để chương trình dễ gọi và kiểm thử.

## Giải thích

Một công cụ dòng lệnh có thể được gọi bởi người dùng hoặc bởi công cụ khác. Quy ước phổ biến là **stdout** chứa kết quả bình thường, **stderr** chứa chẩn đoán, mã thoát 0 báo thành công và mã khác 0 báo lỗi. Nhờ đó, chương trình khác có thể kiểm tra trạng thái mà không phải đọc câu chữ trên màn hình.

Không nên in lỗi dự kiến thành kết quả bình thường rồi vẫn trả mã 0. Hãy bắt lỗi mà ứng dụng biết cách giải thích, ghi thông báo ngắn, rồi trả mã phù hợp. Lỗi lập trình chưa dự kiến không nên bị che bằng một khối bắt mọi ngoại lệ. Bộ phân tích dòng lệnh có thể tự báo lỗi dùng sai tham số; phần này vẫn cần mã thoát khác 0.

## Ví dụ

~~~python
import sys

def main():
    try:
        with open("scores.txt", encoding="utf-8") as tep:
            print(tep.read())
    except OSError as loi:
        print(f"Không đọc được tệp: {loi}", file=sys.stderr)
        return 1
    return 0

if __name__ == "__main__":
    raise SystemExit(main())
~~~

Khi tệp đọc được, nội dung đi ra stdout và mã thoát là 0. Nếu không đọc được, thông báo đi ra stderr và mã thoát là 1.

## Luyện tập

1. Nên đặt bảng kết quả bình thường vào stdout hay stderr?
2. Một chương trình không tìm thấy tệp bắt buộc nên trả mã 0 hay mã khác 0?
3. Vì sao gọi SystemExit(main()) hữu ích?

## Đáp án gợi ý

1. stdout.
2. Mã khác 0 vì thao tác không hoàn thành theo yêu cầu.
3. Nó kết thúc tiến trình bằng mã do main trả về, để người gọi biết trạng thái.

