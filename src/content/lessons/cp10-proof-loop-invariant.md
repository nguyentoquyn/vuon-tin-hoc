---
title: "Chứng minh tính đúng đắn của tìm kiếm nhị phân bằng bất biến"
summary: "Chứng minh lower bound bằng đoạn nửa mở và điều kiện đúng ở hai phía."
grades: [10]
topic: "Lập trình thi đấu · Bất biến tìm kiếm nhị phân"
keywords: ["C++17", "bất biến vòng lặp", "lower bound", "khoảng nửa mở", "chứng minh"]
---

## Mục tiêu

- Phát biểu bất biến cho hai biên của khoảng tìm vị trí đầu có giá trị ≥ x.
- Chứng minh cập nhật mỗi nửa giữ lại mọi đáp án có thể.

## Giải thích

Cho dãy tăng a. Hàm tìm chỉ số đầu tiên có a[i] ≥ x, hoặc n nếu không có chỉ số như vậy. Duy trì đoạn nửa mở [lo, hi). Bất biến: mọi vị trí i < lo đều có a[i] < x; mọi vị trí i ≥ hi đều có a[i] ≥ x. Nếu đáp án tồn tại thì nó nằm trong [lo, hi).

Ban đầu lo=0, hi=n; hai phần đã biết rỗng nên bất biến đúng. Lấy mid. Nếu a[mid] < x, mọi vị trí đến mid đều nhỏ hơn x, nên đặt lo=mid+1. Nếu không, mid và các vị trí sau đều ≥ x, nên đặt hi=mid. Mỗi bước làm đoạn ngắn hơn. Khi lo=hi, khoảng chưa quyết định rỗng; lo chính là lower bound.

Thời gian O(log n), bộ nhớ phụ O(1).

## Ví dụ minh họa

Với [3, 7, 12, 19, 25, 34] và x=20, các bước thu hẹp [0,6) → [3,6) → [3,4) → [4,4); chỉ số trả về 4.

~~~cpp
#include <cstddef>
#include <iostream>
#include <vector>

std::size_t lowerBoundIndex(const std::vector<int>& a, int x) {
    std::size_t lo = 0, hi = a.size();
    while (lo < hi) {
        std::size_t mid = lo + (hi - lo) / 2;
        if (a[mid] < x) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

int main() {
    std::vector<int> a{3, 7, 12, 19, 25, 34};
    std::cout << lowerBoundIndex(a, 20) << '\n';
}
~~~

Bất biến giải thích vì sao có thể bỏ một nửa mỗi lượt mà không loại mất vị trí đầu tiên thỏa điều kiện. Dãy phải được sắp tăng.

## Luyện tập

1. Với dãy trên và x=12, chỉ số lower bound là bao nhiêu?
2. Nếu a[mid] < x, vì sao có thể loại cả mid khỏi khoảng còn lại?

### Đáp án có giải thích

1. Chỉ số 2, vì a[2]=12 là phần tử đầu tiên không nhỏ hơn 12.
2. Dãy tăng nên mọi vị trí i ≤ mid cũng có a[i] ≤ a[mid] < x; không vị trí nào trong phần đã loại có thể là đáp án.

[Ôn cheatsheet của bài](/cheatsheet/cp10-proof-loop-invariant/)
