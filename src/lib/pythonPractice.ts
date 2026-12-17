// Only select complete, observable examples from the local teaching materials.
// The browser worker does not include optional packages, files or processes.
const bundled = new Set(("base64 collections contextlib contextvars csv dataclasses datetime decimal enum functools heapq io itertools json math random re statistics typing unicodedata urllib.parse").split(" "));

function usable(code:string) {
  if(!code || code.length>12000 || !/^(?:print\s*\(|assert\s)|^ +print\s*\(/m.test(code))return false;
  if(/^async def /m.test(code))return false;
  if(/\b(?:open|exec|eval|__import__|breakpoint)\s*\(|\bsys\.stdin\b|^\s*\.\.\.\s*$/m.test(code))return false;
  for(const line of code.matchAll(/^\s*(?:from|import)\s+([\w.]+)/gm)){
    if(!bundled.has(line[1]))return false;
  }
  return true;
}

function* snippets(body:string){
  const lines=body.replace(/\r\n?/g,"\n").split("\n");
  for(let i=0;i<lines.length;i++){
    const fence=/^ {0,3}(`{3,}|~{3,})\s*(\S*)/.exec(lines[i]);
    if(fence){
      const start=++i;
      while(i<lines.length&&lines[i].trim()!==fence[1])i++;
      if(i<lines.length&&/^(py|python3?)$/i.test(fence[2]))yield lines.slice(start,i).join("\n").trimEnd();
    }else if(/^    \S/.test(lines[i]) && (!i||!lines[i-1].trim())){
      const start=i;
      while(i<lines.length && (lines[i].startsWith("    ")||!lines[i].trim()))i++;
      const code=lines.slice(start,i).map(line=>line.slice(4)).join("\n").trimEnd();
      if(/^(?:\w+\s*=|for\s|while\s|print\(|def\s|from\s|import\s|#)/.test(code))yield code;
      i--;
    }
  }
}

export function pythonPractice(slug:string,body:string,title:string){
  const name=title.trim().slice(0,60)||"Ví dụ Python";
  const blocks=[...snippets(body)];
  for(let code of blocks){
    if(!usable(code))continue;
    if(slug==="duyet-cay-nhi-phan"&&code.startsWith("def inorder(node):")&&!code.includes("class ")){
      const tree='from collections import namedtuple\nNut = namedtuple("Nut", "value left right")\ninorder(Nut(2, Nut(1, None, None), Nut(3, None, None)))';
      return {name,code:code+"\n\n"+tree,input:"",task:"Duyệt cây mẫu có gốc 2, con trái 1 và con phải 3. Dự đoán thứ tự in trước khi chạy."};
    }
    // The graph, traversal and checks are introduced in separate sections.
    if((slug==="duyet-do-thi-bfs-dfs" && code.includes("assert bfs("))||
       (slug==="python-chuoi-danh-sach" && code.startsWith("diem.append("))){
      code=blocks.slice(0,blocks.indexOf(code)+1).join("\n\n");
      if(!usable(code))continue;
    }
    if(slug==="python-kiem-tra-du-lieu-nhap"&&code.includes("int(van_ban)")){
      return {name,code:"van_ban = input()\n"+code,input:"0",task:"Đã thêm dòng đọc dữ liệu. Thử lần lượt 0, -2 và ba để kiểm tra ba nhánh thông báo."};
    }
    // Small data for the playground's 400-step limit. Keep the algorithms intact.
    if(slug==="mo-phong-monte-carlo"||slug==="mo-phong-xac-suat-bang-python"){
      return {name,code:code.replace(/(so_diem|so_lan) = (?:100|50)_000/,"$1 = 50"),input:"",
        task:"Mẫu đã rút xuống 50 lần thử để xem từng bước. Đổi thành 20 rồi so sánh hai ước lượng."};
    }
    if(slug==="khoang-cach-chinh-sua-chuoi"&&code.includes('assert khoang_cach("kitten"')){
      return {name,code:code.replace(/^assert khoang_cach\("kitten".*\n/m,""),input:"",
        task:"Mẫu giữ hai cặp chuỗi ngắn để xem từng bước. Theo dõi bảng dp khi đổi cat thành cut."};
    }
    if(slug==="tu-dong-te-bao-conway"&&code.includes("assert buoc_ke_tiep(")){
      return {name,code:code.replace(/^assert buoc_ke_tiep\(.*$/m,'assert buoc_ke_tiep(["11", "11"]) == ["11", "11"]'),input:"",
        task:"Mẫu dùng lưới 2 × 2 để xem từng bước. Vì sao cả bốn ô vẫn sống sau một lượt?"};
    }
    if(/\binput\s*\(/.test(code)){
      if(slug==="python-lap-trinh-co-ban"&&code.includes("so_ve = int(input(")){
        return {name,code,input:"4",task:"Tính tiền cho 4 vé. Đổi dữ liệu nhập thành 5 rồi so sánh thông báo và tổng tiền."};
      }
      continue;
    }
    const exercise=body.match(/^## Luyện tập[ \t]*\r?\n\s*([^\r\n]+)/m)?.[1].trim().replace(/^\d+\.\s*/,"").replaceAll("`","");
    const loop=code.match(/^(?:for\s+(\w+)\s+in|while\s+(\w+)\b)/m);
    const check=code.match(/^assert\s+([a-zA-Z_]\w*)\(/m)?.[1];
    const task=exercise&&exercise.length<=220&&!exercise.startsWith("#")?exercise:
      check?"Dự đoán kết quả gọi "+check+" ở dòng assert. Chạy từng bước để đối chiếu với giá trị mong đợi.":
      /^assert\s/m.test(code)?"Dự đoán kết quả của từng phép kiểm tra assert. Chạy thử rồi đổi một giá trị để tìm dòng báo lỗi.":
      loop?"Theo dõi biến "+(loop[1]||loop[2])+" sau từng lượt. Dự đoán lúc vòng lặp dừng rồi chạy để đối chiếu.":
      "Dự đoán nội dung được in ra. Chạy từng bước rồi thay một giá trị và so sánh hai kết quả.";
    return {name,code,input:"",task};
  }
  return null;
}
