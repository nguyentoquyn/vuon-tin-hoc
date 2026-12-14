// Patterns run against accent-folded phrases from both the reference and the
// draft. A match identifies a topic, not the validity of a formula or proof.
export const extraIdeas:[string,RegExp,string][]=[
  ["Trạng thái",/\b(?:trang thai|dp state|state definition)\b/,"Mỗi ô trong bảng lưu kết quả của bài toán con nào?"],
  ["Chuyển trạng thái",/\b(?:cong thuc (?:chuyen|truy hoi)|chuyen trang thai|he thuc truy hoi|recurrence|transition)\b/,"Để tính ô hiện tại, bạn cần những kết quả nào đã biết?"],
  ["Khởi tạo",/\b(?:khoi tao|gia tri ban dau|gan ban dau|initiali[sz]e)\b/,"Trước bước đầu tiên, biến hoặc ô nào phải có giá trị?"],
  ["Thứ tự tính",/\b(?:thu tu tinh|thu tu duyet|thu tu cap nhat)\b/,"Nếu đảo thứ tự tính, bạn có đọc nhầm một giá trị vừa cập nhật?"],
  ["Lưu kết quả",/\b(?:ghi nho|luu (?:lai )?ket qua|memoization|memoize)\b/,"Khi gặp lại cùng bài toán con, bạn có thể dùng lại kết quả nào?"],
  ["Truy vết",/\b(?:truy vet|lan nguoc|khoi phuc phuong an|reconstruct)\b/,"Cần lưu thêm gì ở mỗi bước để dựng lại phương án cuối cùng?"],
  ["Sức chứa",/\b(?:suc chua|trong luong toi da|capacity)\b/,"Sau khi chọn một món, bạn còn có thể mang thêm bao nhiêu?"],
  ["Đường đi ngắn nhất",/\b(?:duong (?:di )?ngan nhat|khoang cach ngan nhat|shortest path)\b/,"Bạn đang tối thiểu hóa số cạnh hay tổng trọng số?"],
  ["Trọng số cạnh",/\b(?:trong so|do dai canh|edge weight)\b/,"Giá trị gắn với mỗi cạnh ảnh hưởng đến chi phí cả đường đi thế nào?"],
  ["Hàng đợi ưu tiên",/\b(?:hang doi uu tien|priority queue|heap|heapq)\b/,"Bạn chọn phần tử tiếp theo theo thời điểm thêm hay theo mức ưu tiên?"],
  ["Cập nhật khoảng cách",/\b(?:noi long|thu gian canh|cap nhat khoang cach|relaxation|relax)\b/,"Khi đi qua một đỉnh trung gian, lúc nào bạn nên thay giá trị cũ?"],
  ["Chu trình",/\b(?:chu trinh|cycle)\b/,"Nếu đi theo các cạnh, bạn có quay lại đỉnh xuất phát được không?"],
  ["Thành phần liên thông",/\b(?:thanh phan lien thong|connected components?)\b/,"Sau một lượt duyệt từ một đỉnh, những đỉnh nào vẫn chưa được thăm?"],
  ["Bậc vào",/\b(?:bac vao|ban bac vao|in ?degree)\b/,"Có bao nhiêu cạnh đi vào đỉnh đang xét?"],
  ["Hai con trỏ",/\b(?:hai con tro|2 con tro|two pointers?)\b/,"Khi nào bạn dịch đầu trái, khi nào dịch đầu phải?"],
  ["Tổng tiền tố",/\b(?:tong tien to|tong cong don|prefix sums?)\b/,"Bạn có thể lấy hiệu hai tổng nào để tính tổng một đoạn?"],
  ["Phần tử nhỏ nhất",/\b(?:phan tu nho nhat|gia tri nho nhat|minimum element)\b/,"Sau mỗi lượt, bạn cần đưa giá trị nào về đầu phần chưa sắp xếp?"],
  ["Hoán đổi",/\b(?:hoan doi|doi cho|swap)\b/,"Hai vị trí nào đổi chỗ và khi nào cần đổi?"],
  ["Bảng băm",/\b(?:bang bam|hash ?(?:table|map)|tu dien|dict|dictionary)\b/,"Bạn chọn gì làm khóa và lưu thông tin nào cho mỗi khóa?"],
  ["Va chạm băm",/\b(?:va cham bam|xung dot bam|hash collision)\b/,"Nếu hai khóa có cùng giá trị băm, bạn phân biệt chúng bằng cách nào?"],
  ["Thời gian chạy",/\b(?:do phuc tap thoi gian|thoi gian chay|time complexity)\b/,"Khi gấp đôi kích thước dữ liệu, số thao tác thay đổi thế nào?"],
  ["Bộ nhớ",/\b(?:bo nho|khong gian luu tru|space complexity)\b/,"Bạn phải lưu đồng thời bao nhiêu phần tử?"]
];
