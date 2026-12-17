import type {Card} from "./recallDeck.ts";
import {extraIdeas} from "./teachTopics.ts";
import {formulaChecks} from "./teachFormula.ts";
import {complexityChecks} from "./teachComplexity.ts";
import {reasoningChecks} from "./teachReasoning.ts";

export type Check = {
  state:"matched"|"missing"|"conflict"|"uncertain";
  label:string;
  hint:string;
};

export type Assessment = {
  status:"partial"|"covered"|"uncertain"|"conflict";
  matched:string[];
  missing:string[];
  hint:string;
  checks?:Check[];
};

// Match complete phrases, including unaccented Vietnamese. Never use the
// folded representation to compare code, signs, numbers or printed output.
function words(text:string) {
  return text.normalize("NFD").toLowerCase().replace(/\p{M}/gu,"").replace(/đ/g,"d")
    .replace(/[^a-z0-9]+/g," ").trim().replace(/\bpriority queue\b/g,"hang doi uu tien");
}

type Idea = [label:string,phrase:RegExp,hint:string];
const queue=/\b(?:hang doi(?! uu tien\b)|queue|fifo|(?:vao|them vao|den) truoc (?:thi )?(?:duoc )?(?:lay |lay ra |dua ra |ra )truoc|first in first out)\b/;
const stack=/\b(?:ngan xep|stack|lifo|(?:vao|them vao|den) sau (?:thi )?(?:duoc )?(?:lay |lay ra |dua ra |ra )truoc|last in first out)\b/;
const ideas:Idea[]=[
  ["Hàng đợi",queue,"Nếu thêm A rồi B, phần tử nào được lấy ra trước?"],
  ["Ngăn xếp",stack,"Hãy hình dung bạn chồng hai cuốn sách lên nhau. Bạn lấy cuốn nào ra trước?"],
  ["Duyệt theo lớp",/\b(?:(?:tung|theo|theo tung|lan luot tung) (?:lop|tang|muc)|level order|layer by layer|level by level|(?:lop|tang) nay roi (?:den )?(?:lop|tang) tiep theo|(?:theo )?khoang cach (?:tang dan|khong giam) tu (?:dinh )?(?:nguon|xuat phat))\b/,"Các đỉnh cách điểm xuất phát một cạnh được xét khi nào so với các đỉnh cách hai cạnh?"],
  ["Đánh dấu đã thăm",/\b(?:danh dau|da tham|visited)\b/,"Làm sao nhận biết một đỉnh đã được đưa vào danh sách chờ?"],
  ["Duyệt sâu",/\b(?:di sau|duyet sau|theo chieu sau|depth first)\b/,"Khi gặp một nhánh mới, bạn tiếp tục đi hay quay lui?"],
  ["Dữ liệu có thứ tự",/\b(?:sap xep|co thu tu|tang dan|giam dan|sorted|da sap)\b/,"Điều gì phải đúng về thứ tự các phần tử trước khi tìm?"],
  ["Phần tử giữa",/\b(?:(?:phan tu|gia tri|chi so|o|diem|vi tri|phan tu o) giua|mid|middle)\b/,"Bạn chọn vị trí nào trong đoạn đang xét để so sánh?"],
  ["Thu hẹp một nửa",/\b(?:(?:mot |chia |bo |loai |giu |con |cat |giam |thu hep )nua|chia doi|halv(?:e|ing))\b/,"Sau một lần so sánh, đoạn cần tìm còn dài bao nhiêu?"],
  ["Điều kiện dừng",/\b(?:dieu kien dung|truong hop (?:co so|nho nhat)|diem dung|base case)\b/,"Với dữ liệu nhỏ nhất, khi nào có thể trả kết quả ngay?"],
  ["Vòng lặp",/\b(?:vong lap|for|while|loop)\b/,"Bước nào được thực hiện nhiều lần?"],
  ["Đệ quy",/\b(?:de quy|goi lai chinh|recursion)\b/,"Mỗi lần gọi tiếp theo giải bài toán nhỏ hơn thế nào?"],
  ["Thụt lề",/\b(?:thut le|thut dau dong|can le|indentation|indent)\b/,"Làm sao Python nhận ra những dòng thuộc cùng một khối?"],
  ["Tab và dấu cách",/\b(?:tab|dau cach|khoang trang|spaces)\b/,"Hãy kiểm tra các ký tự trắng ở đầu mỗi dòng."],
  ["Dãy rỗng",/\b(?:(?:day|mang|list|danh sach) rong|khong co phan tu|empty list)\b/,"Nếu dãy có độ dài bằng 0, có thể truy cập phần tử nào?"],
  ["Chuyển kiểu",/\b(?:chuyen kieu|ep kieu|doi kieu|int|float)\b/,"Kiểu dữ liệu sau khi đọc có phù hợp với phép tính cần làm?"],
  ["Tách dữ liệu",/\b(?:tach (?:cac |gia tri|du lieu|dong)|split)\b/,"Nếu nhiều số nằm trên cùng một dòng thì bạn đọc từng số thế nào?"],
  ...extraIdeas,
  ["Không lặp lại đỉnh",/\b(?:tranh (?:xep )?lap|lap lai|trung lap|nhieu lan|trung dinh)\b/,"Nếu hai cạnh cùng dẫn tới một đỉnh thì có chuyện gì xảy ra?"],
  ["Dấu ngoặc",/\b(?:dau ngoac|dong ngoac|ngoac don)\b/,"Mỗi dấu mở đã có dấu đóng tương ứng chưa?"],
  ["Dấu nháy",/\b(?:dau nhay|ngoac kep|nhay don|nhay kep)\b/,"Xâu bắt đầu và kết thúc bằng ký tự nào?"],
  ["Dấu hai chấm",/\b(?:dau hai cham|hai cham)\b/,"Ký tự nào đánh dấu cuối dòng điều kiện?"],
];

const unknown:Assessment={status:"uncertain",matched:[],missing:[],
  hint:"Bíp chưa đủ căn cứ để đối chiếu. Hãy nêu một bước cụ thể và giải thích vì sao bước đó đúng."};
function result(status:Assessment["status"],label:string,hint:string):Assessment {
  return {status,matched:status==="covered"?[label]:[],missing:status==="covered"?[]:[label],hint};
}

function assessConcepts(card:Card,draft:string):Assessment {
  const reference=card.answer.trim().replace(/\r\n?/g,"\n");
  const reply=draft.trim().replace(/\r\n?/g,"\n");
  if(!reference || !reply) return unknown;
  const extend="Hãy thử một ví dụ khác và giải thích từng bước cho Bíp.";
  const sample=reference.match(/^Kết quả mẫu\n([\s\S]*?)(?:\n\n|$)/)?.[1]?.trim();
  if(sample || /^[-+]?\d+(?:\.\d+)?$/.test(reference)) {
    const expected=sample??reference;
    if(reply===expected) return result("covered","Kết quả",extend);
    if(/^[-+.\d\s]+$/.test(reply) && /^[-+.\d\s]+$/.test(expected))
      return result("conflict","Kết quả","Hãy tính tay từng bước rồi kiểm tra dấu, thứ tự và số dòng cần in.");
    return unknown;
  }
  if(reply===reference) return result("covered","Nội dung trùng lời giải",extend);
  const ref=words(reference), answer=words(reply);
  if(!ref || !answer || answer===words(card.question)) return unknown;
  if(ref.startsWith("chi so cuoi la n 1 voi n 0 day rong")) {
    const hint="Thử đánh số ba phần tử từ 0. Sau đó bỏ hết các phần tử. Còn vị trí nào hợp lệ?";
    if(/\bn\s*[+]\s*1\b/i.test(reply)) return result("conflict","Chỉ số cuối",hint);
    const last=/\bn\s*[-−]\s*1\b/i.test(reply);
    const empty=/\b(?:rong|n 0)\b/.test(answer) && /\b(?:khong co|khong the|khong hop le)\b/.test(answer);
    if(last && empty) return result("covered","Chỉ số cuối và dãy rỗng",extend);
    if(last || empty) return {status:"partial",matched:[last?"Chỉ số cuối":"Dãy rỗng"],
      missing:[last?"Dãy rỗng":"Chỉ số cuối"],hint};
    return unknown;
  }
  if(ref.startsWith("kiem tra so chia co the bang 0")) {
    if(/\b(?:khong|chua|chang) (?:can |nen |phai )?(?:kiem tra|xu ly|tranh)\b/.test(answer)) return unknown;
    if(/\b(?:so chia|mau so|chia cho)\b/.test(answer) && /\b0\b/.test(answer) && /\b(?:kiem tra|xu ly|tranh)\b/.test(answer))
      return result("covered","Kiểm tra số chia",extend);
    return {...unknown,missing:["Điều kiện của số chia"],hint:"Thử giữ nguyên số bị chia và thay đổi số chia. Giá trị nào làm phép chia không thực hiện được?"};
  }
  // Do not infer correctness of equations from shared words.
  const math=/[=<>+*/%\d−-]/.test(reference+reply);
  const negation=/\b(?:khong|chua|chang|not)\b/;
  if(negation.test(ref) && !ref.startsWith("doc dong duoc bao loi")) return unknown;
  const targets=ideas.filter(([,term])=>term.test(ref));
  if(!targets.length) return unknown;
  const matched:string[]=[], missing:string[]=[];
  let hint="";
  for(const [label,term,question] of targets) {
    const hit=answer.search(term);
    const opposite=term===queue?stack:term===stack?queue:null;
    const denied=hit>=0 && /\b(?:khong|chua|chang|not) (?:(?:phai|la|nen|su|dung|can|co) )*$/.test(answer.slice(0,hit));
    const reversed=opposite && opposite.test(answer) && !opposite.test(ref) && !negation.test(answer)
      && !/\b(?:dfs|bfs)\b.*\b(?:dfs|bfs)\b/.test(answer);
    if(denied || reversed) return result("conflict",label,question);
    if(hit>=0) matched.push(label);
    else {
      missing.push(label);
      hint ||= question;
    }
  }
  if(negation.test(answer) || /\b(?:tranh|cam|bo qua)\b/.test(answer)) return unknown;
  if(!matched.length) return {...unknown,missing,hint};
  if(missing.length) return {status:"partial",matched,missing,hint};
  // A keyword cannot certify a longer explanation. Require all substantive
  // parts of a short reference to be understood by the local rules.
  const residue=targets.reduce((s,[,term])=>s.replace(new RegExp(term,"g")," "),ref)
    .replace(/\b(?:bfs|dfs|la|dung|su dung|de|duyet|va|theo|mot|cac|dinh|bang|can|phai|duoc|co|o|trong)\b/g,"").trim();
  return residue || math ? {...unknown,matched} : {status:"covered",matched,missing,hint:extend};
}

export function assessDraft(card:Card,draft:string):Assessment {
  const basic=assessConcepts(card,draft);
  const ref=card.answer.trim(), reply=draft.trim();
  // A sample asks for output. Its explanatory hint is not a second question.
  if(!reply || !ref || /^Kết quả mẫu\r?\n/.test(ref) || reply===card.question.trim()) return basic;
  const checks:Check[]=[
    ...formulaChecks(ref,reply),
    ...complexityChecks(ref,reply),
    ...reasoningChecks(ref,reply)
  ];
  if(!checks.length) return basic;
  if(basic.status==="conflict" && !checks.some(c=>c.state==="conflict")){
    checks.push({state:"conflict",label:basic.missing[0]??"Cách giải thích",hint:basic.hint});
  }
  const matched=checks.filter(c=>c.state==="matched").map(c=>c.label);
  const missing=checks.filter(c=>c.state==="missing").map(c=>c.label);
  const conflict=checks.some(c=>c.state==="conflict");
  const uncertain=checks.some(c=>c.state==="uncertain");
  const status=conflict?"conflict":!matched.length?"uncertain":missing.length?"partial":uncertain?"uncertain":"covered";
  return {status,matched,missing,checks,hint:checks.find(c=>c.state==="conflict")?.hint
    ||checks.find(c=>c.state!=="matched")?.hint||"Hãy thử một trường hợp biên và giải thích vì sao kết quả vẫn đúng."};
}
