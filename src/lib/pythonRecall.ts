import type {Mission} from "./pythonMissions";
import type {Card} from "./recallDeck";

// Only use the diagnostic category. Exception details, submitted code and
// output may contain private data. The example below is the public sample.
function recallPrompt(mission:Mission, problem:string): [string,string] {
  const category = problem.replace(/^Dòng \d+ · /,"").split(":",1)[0];
  switch(category) {
    case "SyntaxError":
      return ["Python chưa chạy được dòng đầu tiên. Bạn sẽ kiểm tra cú pháp ở đâu?",
        "Đọc dòng được báo lỗi và dòng ngay trước đó. Tìm dấu ngoặc, dấu nháy chưa đóng hoặc dấu hai chấm còn thiếu sau điều kiện."];
    case "IndentationError":
    case "TabError":
      return ["Làm sao để Python biết lệnh nào thuộc cùng một khối?",
        "Căn các lệnh cùng khối thẳng hàng. Dùng 4 dấu cách cho mỗi cấp thụt lề, tránh trộn tab và dấu cách."];
    case "IndexError":
      return ["Khi duyệt dãy có n phần tử từ trái sang phải, chỉ số cuối là bao nhiêu? Nếu dãy rỗng thì sao?",
        "Chỉ số cuối là n − 1 với n > 0. Dãy rỗng không có chỉ số hợp lệ. Kiểm tra cả vị trí bên cạnh nếu dùng i + 1."];
    case "NameError":
    case "UnboundLocalError":
      return ["Nếu một nhánh điều kiện không chạy, biến nào có thể chưa có giá trị?",
        "Kiểm tra từng đường đi đến chỗ đọc biến. Đặt giá trị ban đầu phù hợp và kiểm tra tên biến, kể cả chữ hoa và chữ thường."];
    case "ZeroDivisionError":
      return ["Với phép chia hoặc chia lấy dư, trường hợp biên nào cần xét trước?",
        "Kiểm tra số chia có thể bằng 0 hay không. Nếu có, xử lý riêng theo yêu cầu của đề trước khi chia."];
    case "EOFError":
    case "ValueError":
    case "TypeError":
      return [mission.prompt+"\n\nBạn sẽ đọc bao nhiêu dòng và chuyển mỗi giá trị sang kiểu nào?",
        "Đối chiếu từng lần đọc với dữ liệu mẫu. Tách các giá trị nằm cùng dòng rồi chuyển kiểu theo đề.\n"+mission.tests[0][0]];
    case "Vượt giới hạn đầu ra":
      return ["Lệnh in nào đang chạy nhiều lần hơn đề yêu cầu?",
        "Đếm số dòng cần in. Bỏ các lệnh in để dò lỗi và chuyển lệnh in kết quả cuối ra ngoài vòng lặp nếu đề chỉ cần một kết quả."];
    case "RecursionError":
      return ["Mỗi lần gọi đệ quy có đưa bài toán đến gần điều kiện dừng không?",
        "Kiểm tra trường hợp nhỏ nhất và đại lượng giảm sau mỗi lần gọi. Nếu độ sâu có thể rất lớn, thử vòng lặp hoặc ngăn xếp."];
  }
  if (/^Quá \d+ giây\b/.test(category)) {
    return [mission.prompt+"\n\nNếu tăng gấp đôi kích thước dữ liệu, số bước tính thay đổi thế nào?",
      "Kiểm tra điều kiện dừng và phần tính lặp lại. Hai vòng lặp lồng nhau cùng duyệt hết dãy sẽ tốn khoảng bốn lần số bước.\n"+mission.hint];
  }
  const [input,expected] = mission.tests[0];
  return [mission.prompt+"\n\nThử tính tay. Bạn cần in gì với dữ liệu sau?\n"+input,
    "Kết quả mẫu\n"+expected+"\n\n"+mission.hint];
}

export function pythonCard(mission:Mission,problem:string,source:"python"|"hsg"|"icpc",paperId?:string):Card {
  const [question,answer]=recallPrompt(mission,problem);
  return {
    source,
    slug:paperId ? paperId+"-"+mission.id : mission.id,
    title:mission.name,
    topic:mission.topic,
    lesson:mission.lesson,
    question,answer,
    href:"/luyen-python/?bai="+mission.id+"&tu-viet=1"
  };
}
