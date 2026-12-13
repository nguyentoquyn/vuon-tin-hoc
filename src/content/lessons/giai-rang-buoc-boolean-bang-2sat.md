---
title: "Giải ràng buộc Boolean bằng đồ thị 2-SAT"
summary: "Đổi mỗi mệnh đề hai literal thành các cạnh kéo theo rồi kiểm tra thành phần liên thông mạnh."
grades: [9]
topic: "Thỏa mãn mệnh đề Boolean hai literal"
keywords: ["lớp 9","2-SAT","logic","đồ thị","SCC"]
---

## Sau bài này
- Chuyển mệnh đề a hoặc b thành hai cạnh kéo theo.
- Dùng thành phần liên thông mạnh để kiểm tra mâu thuẫn.
- Phân biệt 2-SAT với việc thử mọi tổ hợp Boolean.

## Mỗi lựa chọn tạo ra một hệ quả

Một literal là biến x hoặc phủ định của nó. Mệnh đề (a hoặc b) tương đương với hai quy tắc: nếu a sai thì b phải đúng; nếu b sai thì a phải đúng. Đưa các quy tắc vào đồ thị có nút cho mỗi literal.

Hệ ràng buộc vô nghiệm khi có biến x mà x và phủ định của nó nằm trong cùng một thành phần liên thông mạnh: mỗi trạng thái kéo theo trạng thái đối nghịch. Nếu điều đó không xảy ra với biến nào, tồn tại một cách gán thỏa tất cả mệnh đề. 2-SAT chỉ áp dụng cho mệnh đề có tối đa hai literal theo dạng này.

## Ví dụ

Mệnh đề (x hoặc x) buộc x đúng, tạo cạnh phủ định x → x. Mệnh đề (không x hoặc không x) buộc x sai, tạo cạnh x → phủ định x. Hai cạnh tạo chu trình hai chiều, nên x và phủ định x chung một SCC; hệ vô nghiệm.

## Luyện tập
1. Mệnh đề (x hoặc y) tương đương những cạnh kéo theo nào?
2. Nếu x và phủ định x nằm trong cùng một SCC, có thể gán x thỏa hệ không?

### Đáp án gợi ý
1. Không x → y và không y → x.
2. Không; đồ thị cho thấy mỗi lựa chọn kéo theo phủ định của chính nó.

Xem [cheatsheet của bài](/cheatsheet/giai-rang-buoc-boolean-bang-2sat/).
