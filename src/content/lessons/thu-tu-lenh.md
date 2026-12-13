---
title: "Thuật toán như một chuỗi bước"
summary: "Tách một việc quen thuộc thành các bước rõ ràng, đúng thứ tự và có thể kiểm tra."
grades: [3, 5]
topic: "Thuật toán và thứ tự lệnh"
keywords: ["lớp 3", "thuật toán", "trình tự", "chia nhỏ nhiệm vụ"]
gameExamples:
  - id: "bip-re-trai"
    kind: "robot"
    title: "Rẽ trái vào xưởng"
    skill: "thu-tu-lenh"
    prompt: "Bíp quay mặt lên trên. Xếp hai thẻ để đi đến ô cắm cờ bên trái."
    hint: "Hãy đổi hướng rồi mới đi thẳng."
    explanation: "Quay trái đổi hướng sang trái. Đi thẳng sau đó đưa Bíp tới đúng cờ."
    mode: "order"
    start: 12
    facing: 0
    goal: 11
    cards: ["forward","left"]
    answer: [1,0]
  - id: "bip-ve-den"
    kind: "robot"
    title: "Bật đèn dẫn đường"
    skill: "thu-tu-lenh"
    prompt: "Đưa Bíp tới đèn vàng. Dùng đúng bốn thẻ."
    hint: "Đi lên một ô rồi quay phải. Bíp cần thêm hai bước theo hướng mới."
    explanation: "Thứ tự đi, rẽ phải, đi, đi đưa Bíp đến đèn."
    mode: "order"
    start: 20
    facing: 0
    goal: 17
    cards: ["forward","forward","right","forward"]
    answer: [0,2,1,3]
  - id: "bip-doan-cua"
    kind: "robot"
    title: "Cửa nào sẽ mở?"
    skill: "du-doan-duong-di"
    prompt: "Đọc ba lệnh rồi chọn ô Bíp sẽ dừng."
    hint: "Theo dõi hướng mới sau lệnh quay phải."
    explanation: "Bíp đi lên một ô, quay sang phải rồi tiến thêm một ô."
    mode: "predict"
    start: 22
    facing: 0
    goal: 18
    cards: ["forward","right","forward"]
    answer: [18]
  - id: "bip-doan-san"
    kind: "robot"
    title: "Đi quanh góc sân"
    skill: "du-doan-duong-di"
    prompt: "Chọn ô cuối cùng của Bíp sau bốn lệnh."
    hint: "Bíp bắt đầu quay sang phải. Quay phải một lần nữa sẽ hướng xuống."
    explanation: "Bíp đi sang phải một ô rồi đi xuống hai ô."
    mode: "predict"
    start: 6
    facing: 1
    goal: 17
    cards: ["forward","right","forward","forward"]
    answer: [17]
  - id: "bip-sua-khuc-re"
    kind: "robot"
    title: "Sửa ngã rẽ"
    skill: "sua-lenh"
    prompt: "Thay thẻ được đánh dấu để Bíp tới cờ bên phải."
    hint: "Bíp đang quay lên. Thẻ quay phải sẽ đổi hướng về phía cờ."
    explanation: "Quay phải trước khi đi giúp Bíp tới đúng ô."
    mode: "repair"
    start: 12
    facing: 0
    goal: 13
    cards: ["left","forward"]
    answer: [2]
    broken: 1
  - id: "bip-sua-duong-vong"
    kind: "robot"
    title: "Sửa đường vòng"
    skill: "sua-lenh"
    prompt: "Kiểm tra lệnh thứ hai. Bíp cần đi xuống sau khi rẽ."
    hint: "Bíp đang hướng sang phải ở lệnh thứ hai. Em hãy chọn lệnh để Bíp hướng xuống."
    explanation: "Thay lệnh quay trái bằng quay phải để hai bước cuối đi xuống."
    mode: "repair"
    start: 6
    facing: 1
    goal: 17
    cards: ["forward","left","forward","forward"]
    answer: [2]
    broken: 2
  - id: "bip-giao-pin"
    kind: "robot"
    title: "Chở pin đến trạm"
    skill: "thu-tu-lenh"
    prompt: "Xếp năm thẻ để chở pin về trạm giữa lưới. Có một thẻ thừa."
    hint: "Đi sang trái hai ô. Sau khi quay phải, Bíp sẽ nhìn lên trên."
    explanation: "Sau hai bước sang trái và một lần quay phải, hai bước đi thẳng đưa Bíp vào trạm."
    mode: "order"
    start: 24
    facing: 3
    goal: 12
    cards: ["right","forward","left","forward","forward","forward"]
    answer: [1,3,0,4,5]
  - id: "bip-doan-doi-huong"
    kind: "robot"
    title: "Định vị kiện pin"
    skill: "du-doan-duong-di"
    prompt: "Theo dõi hai lần Bíp đổi hướng rồi chọn nơi kiện pin sẽ đến."
    hint: "Bíp bắt đầu hướng sang trái. Khi đang nhìn sang trái, quay trái sẽ nhìn xuống."
    explanation: "Đường đi lần lượt sang trái, xuống dưới và sang trái thêm một ô."
    mode: "predict"
    start: 8
    facing: 3
    goal: 11
    cards: ["forward","left","forward","right","forward"]
    answer: [11]
  - id: "bip-sua-lenh-lap"
    kind: "robot"
    title: "Cắm pin đúng đế"
    skill: "sua-lenh"
    prompt: "Sửa lệnh thứ ba để Bíp đi thẳng vào đế sạc."
    hint: "Sau lệnh thứ hai, Bíp đã nhìn về phía đế sạc."
    explanation: "Giữ nguyên hướng ở hai bước cuối bằng hai thẻ đi thẳng."
    mode: "repair"
    start: 16
    facing: 0
    goal: 13
    cards: ["forward","right","right","forward"]
    answer: [0]
    broken: 3
---

## Sau bài này

- Nói được thuật toán là các bước giúp hoàn thành một nhiệm vụ.
- Viết được hướng dẫn ngắn theo đúng thứ tự, mỗi bước nói rõ một việc.
- Thử hướng dẫn bằng cách để bạn khác làm đúng từng câu đã viết.

## Vì sao thứ tự quan trọng?

Hãy tưởng tượng em đang chuẩn bị cặp đi học. Nếu lấy sách trước khi xem thời khóa biểu, có thể em chọn nhầm sách. Một thuật toán cần có điểm bắt đầu, các bước đủ rõ và điểm kết thúc. Máy tính không tự đoán điều người viết “chắc là muốn nói”.

Một hướng dẫn tốt cho việc chuẩn bị cặp có thể là:

1. Xem thời khóa biểu của ngày mai.
2. Đọc tên từng môn học.
3. Lấy sách và vở cần cho các môn đó.
4. Xếp sách, vở vào cặp.
5. So lại cặp với thời khóa biểu.

Mỗi bước bắt đầu bằng một việc có thể làm. Bước 1 cho biết em cần xem lịch nào; “chuẩn bị cho ngày mai” một mình thì chưa đủ cụ thể.

## Thuật toán có thể điều khiển nhân vật

Trên giấy, hãy vẽ lưới ô vuông, đặt nhân vật ở cửa lớp và đánh dấu thùng rác. Dùng một lệnh cho mỗi hành động:

```text
đi thẳng một ô
quay trái
quay phải
```

Giả sử nhân vật đang quay mặt về phía bảng. Muốn đi tới một ô ở bên trái, em có thể viết “quay trái”, rồi “đi thẳng một ô”. Nếu quên đổi hướng, nhân vật vẫn đi thẳng về phía trước. Cùng một lệnh có thể cho kết quả khác nhau khi hướng ban đầu khác.

## Thử đổi thứ tự lệnh

Trong mô phỏng, chọn **Tính điểm** và giữ điểm đầu là `2`. Nếu **cộng 3 rồi nhân 2**, điểm đi từ 2 đến 5 rồi đến 10. Hãy đoán điểm cuối khi **nhân 2 rồi cộng 3**, sau đó đổi thứ tự và bấm **Bước tiếp** để tự kiểm tra.

<details>
<summary>Xem kết quả</summary>

Máy tính nhân 2 thành 4, rồi cộng 3 thành 7. Hai cách dùng cùng các phép tính nhưng cho kết quả khác vì mỗi lệnh dùng điểm từ bước trước.

</details>

## Thực hành: viết và thử đường đi

1. Vẽ lưới 5 × 5 và chọn điểm xuất phát, đích đến.
2. Viết từng lệnh vào một dòng. Đừng gộp “đi tới thùng rác” thành một bước.
3. Nhờ bạn đóng vai nhân vật và làm theo nguyên văn, không được tự sửa lệnh.
4. Nếu bạn tới sai ô, tìm lệnh đầu tiên khiến đường đi lệch rồi viết lại.

Có thể vẽ thêm mũi tên cho hướng của nhân vật. Việc này giúp phát hiện trường hợp đi đúng ô nhưng quay sai hướng.

## Tự kiểm tra

1. Vì sao phải xem thời khóa biểu trước khi lấy sách?
2. Hãy viết bốn bước để xếp một chồng sách theo tên môn.
3. Trong lưới, lệnh “đi thẳng một ô” có đủ rõ nếu chưa biết nhân vật đang quay mặt hướng nào không?

### Đáp án gợi ý

1. Để biết cần những sách nào; lấy sách trước có thể chọn nhầm.
2. Chẳng hạn, lấy các sách ra, đọc tên môn trên từng bìa, đặt sách theo thứ tự tên môn, so lại chồng sách với danh sách yêu cầu. Bước có thể khác nhau, miễn đủ rõ và làm được.
3. Chưa. Cần biết hướng hiện tại hoặc ghi thêm bước quay về một hướng đã định.
