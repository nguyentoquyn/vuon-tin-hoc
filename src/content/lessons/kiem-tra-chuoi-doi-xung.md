---
title: "Kiểm tra chuỗi đối xứng bằng hai con trỏ"
summary: "Chuẩn hóa chữ và bỏ dấu câu theo quy ước rồi so sánh từng cặp ký tự từ hai phía."
grades: [9]
topic: "Giải bài toán bằng máy tính"
keywords: ["lớp 9", "chuỗi", "đối xứng", "hai con trỏ", "Python"]
---

## Sau bài này

- Biến một quy ước đối xứng thành thuật toán có thể kiểm tra.
- Chuẩn hóa chuỗi trước khi so sánh.
- So sánh ký tự từ đầu và cuối cho tới giữa chuỗi.

## Nêu rõ điều được bỏ qua

Ta xem một câu là đối xứng nếu đọc xuôi và ngược như nhau sau khi bỏ dấu cách, dấu câu và không phân biệt chữ hoa/thường. Ví dụ “A man, a plan, a canal: Panama!” trở thành amanaplanacanalpanama.

Quy ước này vẫn giữ nguyên dấu thanh. Vì vậy, ký tự có dấu không được xem là giống ký tự không dấu. Nêu rõ quy ước giúp tránh kết luận khác nhau cho cùng một chuỗi.

## Chuẩn hóa và so hai đầu

~~~python
def doi_xung(cau):
    s = "".join(ch.casefold() for ch in cau if ch.isalnum())
    trai, phai = 0, len(s) - 1
    while trai < phai:
        if s[trai] != s[phai]:
            return False
        trai += 1
        phai -= 1
    return True


assert doi_xung("A man, a plan, a canal: Panama!")
assert doi_xung("Mưa") is False
assert doi_xung("  ") is True  # chuỗi chuẩn hóa rỗng
~~~

Sau chuẩn hóa, mỗi ký tự được xét tối đa một lần, nên thời gian là O(n) và cần O(n) chỗ cho chuỗi chuẩn hóa. Có thể giảm bộ nhớ phụ bằng cách so trực tiếp trên chỉ số gốc, nhưng cách trên dễ đọc hơn khi mới học.

## Thực hành và tự kiểm tra

Hãy áp dụng đúng quy ước trên cho “Never odd or even” và “Tin học”.

1. Chuỗi nào đối xứng?
2. Vì sao bỏ dấu cách trước khi so sánh?
3. Nếu muốn bỏ dấu tiếng Việt, ta cần bổ sung bước gì?

### Đáp án gợi ý

1. “Never odd or even”; sau chuẩn hóa thành neveroddoreven.
2. Dấu cách không phải ký tự nội dung trong quy ước đã nêu.
3. Cần chuẩn hóa Unicode và định nghĩa rõ cách tách dấu thanh; chỉ gọi casefold() chưa xóa dấu.
