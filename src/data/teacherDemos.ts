// IDs intentionally reference existing SGK templates, including their exit quizzes.
export const teacherDemos = [
  {
    id:"tin-7-15", title:"Tìm thẻ bí mật", topic:"Tìm kiếm nhị phân",
    goal:"Sau tiết học, học sinh chỉ ra được nửa dãy có thể bỏ đi và giải thích khi nào dừng tìm.",
    kit:"Mỗi cặp chuẩn bị năm thẻ số và hai bút đánh dấu hai đầu dãy.",
    lab:"/mo-phong/tim-kiem/", launch:"Mở mô phỏng", accent:"simulation",
    steps:[
      "Xếp năm thẻ tăng dần. Hỏi cả lớp nên lật thẻ nào trước để tìm số 11. Cho một cặp thử tìm từ đầu dãy.",
      "Trong mô phỏng, chọn tìm kiếm nhị phân và tìm 25 trên dãy tăng có sẵn. Dừng ở mỗi lượt để lớp chọn phía cần giữ. Nếu có hai số giữa, chọn số bên trái.",
      "Quay lại năm thẻ trên giấy. Một bạn tìm 11, bạn kia ghi lại các số đã xét. Đổi vai và tìm 7. Khi còn một thẻ, yêu cầu cả hai giải thích có được dừng ngay chưa.",
      "Cho lớp làm phiếu cuối tiết trên bàn soạn. Nếu dùng giấy, yêu cầu giải thích vì sao không thể loại nửa dãy khi thẻ bị xáo trộn."
    ],
    prompt:"Các thẻ xếp từ trái sang phải",
    stimulus:"2     5     8     11     14",
    questions:[
      "Tìm 11. Khoanh số đầu tiên cần xét và gạch các thẻ chắc chắn không chứa 11.",
      "Tìm 7 từ đầu. Mỗi lượt ghi số giữa và phần dãy còn lại. Khi nào em biết 7 không có trong dãy?",
      "Đổi chỗ thẻ 2 và 11. Nếu vẫn tìm 11 theo cách cũ, điều gì xảy ra?"
    ],
    answer:"Tìm 11 xét 8 rồi 11. Tìm 7 xét 8, 2 rồi 5, sau đó phạm vi rỗng. Khi đổi thẻ, so với 8 rồi bỏ nửa trái sẽ loại nhầm 11. Điều kiện quan trọng là dãy đã sắp xếp.",
    paper:"Dùng hai bút làm biên, úp các thẻ bị loại sau mỗi lượt. Giữ nguyên vị trí các thẻ còn lại."
  },
  {
    id:"tin-10-20", title:"Vòng lặp của Bíp", topic:"Câu lệnh for trong Python",
    goal:"Học sinh dự đoán đúng các giá trị của range và theo dõi được biến tổng qua từng lượt.",
    kit:"Mỗi cặp dùng một máy hoặc một tờ giấy kẻ hai cột i và s.",
    lab:"/san-choi-python/", launch:"Mở Sân chơi Python", accent:"lesson",
    steps:[
      "Chiếu đoạn mã trong phiếu. Bíp đoán sẽ có cả số 8. Cho học sinh biểu quyết và ghi dự đoán trước khi chạy.",
      "Viết lần lượt các giá trị i lên bảng. Mỗi lần tăng i, mời một bạn cập nhật s. Phân biệt lệnh trong vòng lặp với lệnh in kết quả.",
      "Từng cặp nhập mã vào dự án mới, đối chiếu bảng tính tay rồi đổi bước nhảy từ 2 sang 3. Đổi vai và thêm print(i, s) trong vòng lặp để kiểm chứng.",
      "Làm phiếu cuối tiết trên bàn soạn hoặc câu cuối trên giấy. Mời một bạn giải thích bằng cách liệt kê các số trước khi cộng."
    ],
    prompt:"Bíp muốn cộng các số chẵn từ 2 đến hết 8.",
    stimulus:"s = 0\nfor i in range(2, 8, 2):\n    s += i\nprint(s)",
    questions:[
      "Ghi i và s sau từng lượt. Chương trình in số nào? Mục tiêu của Bíp đã đạt chưa?",
      "Giữ hai mốc 2 và 8, đổi bước nhảy thành 3. Những số nào được cộng? Tổng bằng bao nhiêu?",
      "Quay lại bước nhảy 2. Chỉ đổi mốc dừng để tính cả 8. Viết lệnh for mới và tổng dự kiến."
    ],
    answer:"Các cặp (i, s) là (2, 2), (4, 6), (6, 12). Số 8 bị loại vì range dừng trước mốc cuối. Bước 3 cộng 2 và 5 được 7. Với range(2, 9, 2) hoặc range(2, 10, 2), tổng là 20.",
    paper:"Một bạn đọc lần lượt các lệnh, bạn kia ghi giá trị mới vào hai cột. Đổi vai khi đổi bước nhảy."
  },
  {
    id:"tin-11-ict-4", title:"Công tắc thông minh", topic:"Cổng logic trong máy tính",
    goal:"Học sinh lập được bảng chân trị hai đầu vào và phân biệt được XOR với OR.",
    kit:"Mỗi nhóm ba bạn có hai thẻ 0/1 cho hai công tắc và một thẻ màu làm đèn.",
    lab:"/logic-studio/", launch:"Mở Logic Studio", accent:"game",
    steps:[
      "Một bạn đóng vai đèn, hai bạn cầm công tắc. Đèn chỉ sáng khi đúng một bạn giơ số 1. Cả lớp dự đoán trường hợp hai bạn cùng giơ 1.",
      "Trong Logic Studio, mở mạch mẫu Đèn cầu thang. Đổi lần lượt hai đầu vào A, B và ghi lại Y. Thay cổng XOR bằng OR để tìm dòng khác nhau.",
      "Đổi vai. Dùng bốn tổ hợp kiểm chứng bảng trên giấy. Nhóm nhanh thử so sánh NOT (A OR B) với (NOT A) AND (NOT B) và đếm số tổ hợp nếu thêm công tắc C.",
      "Làm phiếu cuối tiết trên bàn soạn hoặc nộp bảng chân trị trên giấy. Yêu cầu chỉ ra một tổ hợp giúp phân biệt hai cổng mà không cần thử cả bốn."
    ],
    prompt:"Điền 0 hoặc 1 vào hai cột cuối cho mỗi cặp đầu vào.",
    stimulus:"A   B     XOR     OR\n0   0      …       …\n0   1      …       …\n1   0      …       …\n1   1      …       …",
    questions:[
      "Cổng nào làm đèn sáng khi đúng một công tắc bật?",
      "Chọn một dòng để phân biệt XOR với OR. Giải thích cách thử.",
      "Nếu giữ A bằng 1 và đổi B từ 0 sang 1, đèn XOR thay đổi thế nào? Đèn OR thì sao?"
    ],
    answer:"Theo thứ tự các dòng, XOR cho 0, 1, 1, 0 còn OR cho 0, 1, 1, 1. Khi cả hai cùng bật, đèn XOR tắt còn OR vẫn sáng. Hai biểu thức mở rộng chỉ cho 1 ở dòng 00. Ba đầu vào có 8 tổ hợp.",
    paper:"Cho hai bạn giơ thẻ theo bốn dòng. Bạn thứ ba giơ đèn khi thỏa quy tắc và đổi vai để kiểm tra."
  }
] as const;
