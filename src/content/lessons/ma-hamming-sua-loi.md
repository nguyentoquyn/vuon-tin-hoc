---
title: "Mã Hamming phát hiện và sửa một lỗi bit"
summary: "Đặt các bit kiểm tra để xác định vị trí một bit bị lật trong mã Hamming (7,4)."
grades: [11]
topic: "Phát hiện và sửa lỗi dữ liệu"
keywords: ["lớp 11", "Hamming", "bit chẵn lẻ", "sửa lỗi", "truyền dữ liệu"]
---

## Sau bài này

- Phân biệt phát hiện lỗi với sửa lỗi.
- Mô tả vị trí các bit kiểm tra trong mã Hamming (7,4).
- Tính syndrome để tìm lỗi một bit.

## Các bit kiểm tra phủ những vị trí nào?

Hamming (7,4) mã hóa 4 bit dữ liệu thành 7 bit. Đánh số vị trí từ 1: bit kiểm tra ở vị trí 1, 2, 4; bit dữ liệu ở 3, 5, 6, 7. Mỗi bit kiểm tra phụ trách các vị trí mà chỉ số viết ở dạng nhị phân có bit tương ứng bằng 1:

- `p1`: vị trí 1, 3, 5, 7.
- `p2`: vị trí 2, 3, 6, 7.
- `p4`: vị trí 4, 5, 6, 7.

Dùng chẵn lẻ chẵn. Với dữ liệu `1,0,1,1` ở các vị trí `3,5,6,7`, ta có `p1=0`, `p2=1`, `p4=0`; mã là `0110011`. Nếu vị trí 6 bị lật, ta nhận `0110001`. Kiểm tra lại ba nhóm cho syndrome `110₂ = 6`, chỉ ra vị trí bị lỗi.

```python
def syndrome(bit):
    # bit là chuỗi 7 ký tự, vị trí được đánh số từ 1
    s1 = int(bit[0]) ^ int(bit[2]) ^ int(bit[4]) ^ int(bit[6])
    s2 = int(bit[1]) ^ int(bit[2]) ^ int(bit[5]) ^ int(bit[6])
    s4 = int(bit[3]) ^ int(bit[4]) ^ int(bit[5]) ^ int(bit[6])
    return s1 + 2 * s2 + 4 * s4


assert syndrome("0110011") == 0  # không phát hiện lỗi
assert syndrome("0110001") == 6  # vị trí 6 bị lật
```

Trong ví dụ, nếu syndrome khác 0 và chỉ có tối đa một bit bị lỗi, có thể lật lại bit ở vị trí đó. Mã Hamming (7,4) sửa được một lỗi bit; nhiều lỗi cùng lúc có thể bị nhận diện sai. Đây là mã phát hiện/sửa lỗi, không phải mã hóa bí mật.

## Tự luyện

Một từ mã có syndrome `101₂`. Bit lỗi nằm ở vị trí nào? Syndrome `000₂` cho biết điều gì?

### Đáp án gợi ý

`101₂ = 5`, nên vị trí 5 là ứng viên lỗi theo giả định tối đa một lỗi. `000₂` nghĩa là các phép kiểm tra chẵn lẻ đều đạt; điều đó không chứng minh mọi lỗi nhiều bit đều đã được phát hiện.
