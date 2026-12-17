import {skills} from "./placement.ts";

export type KnowledgeNode = {
  id:string;
  title:string;
  slug:string;
  tip:string;
  parents:string[];
  skill:number;
  row:number;
  col:number;
};

const core = ["variables","conditions","loops","lists","algorithms"];
function branch(row:number,col:number,skill:number,parent:string,id:string,title:string,slug:string,tip:string):KnowledgeNode {
  return {row,col,skill,parents:[parent],id,title,slug,tip};
}

export const nodes:KnowledgeNode[] = [
  ...skills.map(([title,slug,tip],i)=>({
    title,slug,tip,id:core[i],row:i,col:1,skill:i,parents:i?[core[i-1]]:[]
  })),
  branch(1,0,0,"variables","print","In kết quả","python-lap-bang-hien-thi-voi-print-sep-end","Thử dùng sep để ngăn cách tên và điểm bằng dấu gạch ngang."),
  branch(1,2,0,"variables","divmod","Chia lấy dư","python-chia-tach-gio-phut-giay-bang-divmod","Dùng divmod để đổi 3.661 giây thành giờ, phút và giây."),
  branch(2,0,1,"conditions","compare","So sánh liên tiếp","python-doc-chuoi-so-sanh-lien-tiep","Kiểm tra điểm hợp lệ bằng 0 <= x <= 10. Thử x bằng 0 và 11."),
  branch(2,2,1,"conditions","input","Kiểm tra đầu vào","python-kiem-tra-du-lieu-nhap","Thử nhập một chuỗi rỗng rồi dự đoán nhánh xử lý."),
  branch(3,0,2,"loops","break","Dừng và bỏ lượt","python-break-va-continue","Đổi break thành continue rồi so sánh các lượt còn lại."),
  branch(3,2,2,"loops","functions","Hàm và kiểm thử","python-ham-kiem-thu","Tách phép tính tổng từ 1 đến n thành hàm và thử với n bằng 0."),
  branch(4,0,3,"lists","enumerate","Duyệt kèm chỉ số","python-duyet-danh-sach-bang-enumerate","In từng tên cùng số thứ tự bắt đầu từ 1."),
  branch(4,2,3,"lists","insert","Chèn phần tử","python-chen-muc-vao-danh-sach-bang-insert","Chèn một bạn vào đầu hàng. Chỉ số của các bạn cũ đổi ra sao?"),
  branch(5,0,3,"enumerate","zip","Ghép hai dãy","python-ghep-danh-sach-bang-zip","Ghép tên với điểm. Thử bỏ đi điểm cuối cùng."),
  branch(5,1,4,"algorithms","sort","Sắp xếp và tìm","sap-xep-va-tim-kiem-bang-python","So sánh tìm tuần tự và tìm nhị phân sau khi sắp xếp."),
  branch(5,2,3,"insert","queue","Ngăn xếp và hàng đợi","ngan-xep-va-hang-doi","Đưa ba thẻ A, B, C vào mỗi cấu trúc rồi dự đoán thẻ ra đầu tiên."),
  branch(6,0,3,"zip","dict","Từ điển và tập hợp","python-tu-dien-va-tap-hop","Tạo từ điển tra điểm theo tên. Thử thêm hai người trùng tên."),
  branch(6,1,4,"sort","binary","Tìm nhị phân","tim-kiem-nhi-phan-khong-thay","Tìm số 4 trong dãy 1, 3, 5. Hai biên gặp nhau ở đâu?"),
  branch(6,2,4,"queue","bfs","BFS trên lưới","bfs-duong-di-tren-luoi","Đánh số các ô theo khoảng cách từ điểm xuất phát."),
  branch(7,0,3,"dict","counter","Đếm tần suất","python-counter-deque","Dùng Counter để đếm số lần mỗi màu xuất hiện."),
  branch(7,1,4,"binary","descending","Tìm trên dãy giảm","tim-kiem-nhi-phan-trong-day-giam","Đảo thứ tự dãy rồi kiểm tra hướng dịch của từng biên."),
  branch(7,2,4,"bfs","dfs","Duyệt sâu DFS","dfs-kiem-tra-duong-di","So sánh thứ tự thăm đỉnh của DFS và BFS trên cùng một đồ thị."),
  branch(8,0,4,"counter","counting","Sắp xếp đếm","sap-xep-dem-tan-so","Từ bảng đếm điểm 0 đến 10, dựng lại dãy điểm tăng dần."),
  branch(8,2,4,"dfs","topo","Thứ tự tô pô","sap-xep-to-po-do-thi","Xếp lịch học khi mỗi bài có thể yêu cầu một bài khác học trước."),
];

type Scores = readonly {score:number}[] | null;

// A placement result covers only its core lesson, never every branch of the skill.
export function knowledgeReady(node:KnowledgeNode, done:ReadonlySet<string>, scores:Scores):boolean {
  return done.has(node.id) || (
    core[node.skill] === node.id && scores?.length === skills.length && scores[node.skill]?.score === 3
  );
}

export function nextKnowledgeNode(
  done:ReadonlySet<string>, scores:Scores, goalId?:string
):KnowledgeNode | undefined {
  const ready=(node:KnowledgeNode)=>knowledgeReady(node,done,scores);
  const byId=new Map(nodes.map(node=>[node.id,node]));
  const goal=goalId ? byId.get(goalId) : undefined;
  const visited=new Set<string>();
  function next(node:KnowledgeNode):KnowledgeNode | undefined {
    if(visited.has(node.id) || ready(node))return;
    visited.add(node.id);
    for(const id of node.parents){
      const parent=byId.get(id);
      if(!parent)return;
      if(!ready(parent))return next(parent);
    }
    return node;
  }
  if(goal)return next(goal);
  for(const node of nodes){
    const candidate=next(node);
    if(candidate)return candidate;
  }
}
