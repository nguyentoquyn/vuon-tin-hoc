---
title: "Tra nhanh – std::gcd trong C++17 và math.gcd trong Python"
summary: "So sánh hợp đồng kết quả của hai thư viện và giới hạn kiểu số C++."
grades: [10]
topic: "C++17 · Hợp đồng std::gcd"
keywords: ["C++17", "std::gcd", "Python math.gcd", "numeric", "miền kiểu"]
lesson: "cp10-cpp17-gcd-euclid"
---

## Tra nhanh

- std::gcd nằm trong <numeric> từ C++17.
- Kết quả là số không âm theo kiểu chung.
- gcd(0, b) bằng độ lớn của b; gcd(0, 0) bằng 0.
- Trị tuyệt đối từng đối số phải vừa kiểu chung.
- Python int có độ chính xác mở rộng; C++ int có miền cố định.
- Dùng API chuẩn, không cần tự chép vòng lặp Euclid.

[Ôn bài std::gcd trong c++17 và math.gcd trong python](/bai-hoc/cp10-cpp17-gcd-euclid/)
