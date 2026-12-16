import type {Frame,Graph} from "./experiment.ts";

export const vertex=(i:number)=>String.fromCharCode(65+i);

// Counts use the adjacency list: each reachable undirected edge is inspected
// from both ends. Writes exclude initialization of the common source A.
export function graphTrace(id:string,g:Graph):Frame[] {
  const adj=g.nodes.map(()=>[] as {v:number;w:number;k:number}[]);
  g.edges.forEach(({a,b,w},k)=>{
    adj[a].push({v:b,w,k});
    adj[b].push({v:a,w,k});
  });
  for(const list of adj)list.sort((a,b)=>a.v-b.v);
  const frames:Frame[]=[];
  const values=g.nodes.map(()=>Infinity);
  const parent=g.nodes.map(()=>-1);
  const done:number[]=[],frontier:number[]=[];
  const weighted=id==="dijkstra",deep=id==="dfs";
  let ops=0,writes=0,space=0;
  function tick(note:string,...active:number[]){
    space=Math.max(space,frontier.length);
    frames.push({note,ops,writes,space,active,values:values.slice(),done:done.slice(),
      edges:parent.filter(k=>k>=0),frontier:frontier.slice()});
  }
  if(!g.nodes.length){
    tick("Thêm đỉnh A để bắt đầu.");
    return frames;
  }
  values[0]=0;
  frontier.push(0);
  tick(weighted?"Bắt đầu ở A với chi phí 0. Ưu tiên đỉnh có chi phí nhỏ nhất.":
    deep?"Từ A, đi sâu theo từng nhánh. Bỏ qua trọng số.":"Từ A, duyệt theo từng lớp. Mỗi cạnh tính một bước.",0);
  function visit(u:number){
    const from=vertex(u);
    for(const {v,w,k} of adj[u]){
      ops++;
      const to=vertex(v);
      const next=values[u]+(weighted?w:1);
      if(weighted?next>=values[v]:Number.isFinite(values[v])){
        tick(weighted?"Qua "+from+" tới "+to+" tốn "+next+" ≥ "+values[v]+". Giữ đường cũ.":
          from+" → "+to+" · Đã gặp "+to+", bỏ qua cạnh này.",u,v);
        continue;
      }
      parent[v]=k;
      values[v]=next;
      writes++;
      if(!frontier.includes(v))frontier.push(v);
      if(weighted)frontier.sort((a,b)=>values[a]-values[b] || a-b);
      tick(weighted?"Cập nhật "+to+" qua "+from+" · "+values[u]+" + "+w+" = "+next+".":
        deep?"Đi từ "+from+" xuống "+to+" ở độ sâu "+next+".":
          "Thêm "+to+" vào cuối hàng đợi, cách A "+next+" cạnh.",u,v);
      if(deep)visit(v);
    }
    if(deep){
      frontier.pop();
      done.push(u);
      tick("Đã xét hết cạnh của "+from+"."+(frontier.length?" Quay lại "+vertex(frontier[frontier.length-1])+".":""),u);
    }
  }
  if(deep)visit(0);
  else while(frontier.length){
    const u=frontier.shift()!;
    done.push(u);
    tick(weighted?"Chốt "+vertex(u)+" với chi phí "+values[u]+".":"Lấy "+vertex(u)+" ra khỏi đầu hàng đợi.",u);
    visit(u);
  }
  const count=done.length;
  tick(count<values.length?"Từ A chỉ tới được "+count+"/"+values.length+" đỉnh. Các đỉnh còn lại nằm ngoài thành phần của A.":
    weighted?"Đã tìm chi phí nhỏ nhất từ A đến mọi đỉnh.":deep?"Đã duyệt hết các nhánh. Độ sâu phụ thuộc thứ tự duyệt.":"Đã tìm số cạnh ít nhất từ A đến mọi đỉnh.");
  return frames;
}
