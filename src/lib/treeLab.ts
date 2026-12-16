import type {Frame,Graph} from "./experiment.ts";

export const treeNames = {
  treePre: "DFS · Thứ tự vào",
  treePost: "DFS · Thứ tự ra",
  treeSize: "Kích thước cây con",
  treeLeaves: "Đếm lá cây con",
  treeHeight: "Chiều cao cây con",
  treeDistance: "Tổng khoảng cách xuống",
  treeDiameter: "Đường kính cây",
  treeWeighted: "Đường kính có trọng số",
  treeWeight: "Tổng trọng số cây con",
  treeBalance: "Tìm trọng tâm cây",
  treeIndependent: "Tập độc lập lớn nhất",
  treeCover: "Phủ đỉnh nhỏ nhất",
  treeMatching: "Ghép cặp lớn nhất",
  treeReroot: "Đổi gốc · Tổng khoảng cách",
};

const label = (i:number) => String.fromCharCode(65+i);

// The common BFS projection is input preparation, outside the DFS counters.
export function treeTrace(id:string,g:Graph):Frame[] {
  const frames:Frame[]=[];
  const values=g.nodes.map(()=>Infinity);
  const path:number[]=[],done:number[]=[],tree:number[]=[];
  let ops=0,writes=0,space=0;
  function tick(note:string,...active:number[]){
    space=Math.max(space,path.length);
    frames.push({note,ops,writes,space,values:[...values],edges:[...tree],frontier:[...path],done:[...done],active});
  }
  if(!values.length){
    tick("Thêm đỉnh A làm gốc.");
    return frames;
  }
  const adj=g.nodes.map(()=>[] as {v:number,w:number,k:number}[]);
  g.edges.forEach(({a,b,w},k)=>{
    adj[a].push({v:b,w,k});
    adj[b].push({v:a,w,k});
  });
  const children=g.nodes.map(()=>[] as typeof adj[number]);
  const queue=[0];
  for(const u of queue){
    for(const edge of adj[u].sort((a,b)=>a.v-b.v)){
      if(queue.includes(edge.v))continue;
      children[u].push(edge);
      tree.push(edge.k);
      queue.push(edge.v);
    }
  }
  const n=queue.length;
  const title=treeNames[id as keyof typeof treeNames];
  if(!title)throw new Error("Thuật toán cây không hợp lệ");
  tick(title+". Dùng cây BFS từ A theo thứ tự chữ cái. Chỉ xét cạnh tô sáng. Đỉnh ngoài cây giữ ∞.",0);
  let clock=0;
  const size=g.nodes.map(()=>1);
  const height=g.nodes.map(()=>0);
  const skip=g.nodes.map(()=>0);
  function put(u:number,x:number,why:string){
    values[u]=x;
    writes++;
    tick(label(u)+" = "+x+". "+why,u);
  }
  function visit(u:number){
    path.push(u);
    const kids=children[u];
    if(id==="treePre")put(u,++clock,"Đánh số ngay khi vào đỉnh.");
    else tick("Vào "+label(u)+". "+(kids.length?"Xử lý các cây con trước.":"Đây là lá."),u);
    for(const {v,w} of kids){
      ops++;
      tick("Đi từ "+label(u)+" tới "+label(v)+". Trọng số cạnh là "+w+".",u,v);
      visit(v);
      size[u]+=size[v];
    }
    const sum=(f:(v:number,w:number)=>number)=>kids.reduce((s,{v,w})=>s+f(v,w),0);
    const best=()=>sum(v=>values[v]);
    switch(id){
      case "treePre":break;
      case "treePost":put(u,++clock,"Đánh số sau khi đã thăm hết các con.");break;
      case "treeSize":put(u,size[u],"Cộng kích thước các cây con rồi thêm 1 cho chính đỉnh này.");break;
      case "treeLeaves":put(u,kids.length?best():1,kids.length?"Cộng số lá của từng nhánh.":"Lá đóng góp 1.");break;
      case "treeHeight":put(u,Math.max(0,...kids.map(({v})=>values[v]+1)),"Đếm số cạnh trên nhánh xuống dài nhất.");break;
      case "treeWeight":put(u,sum((v,w)=>values[v]+w),"Cộng trọng số các nhánh, kể cả cạnh nối đến từng con.");break;
      case "treeDistance":
      case "treeReroot":
        put(u,best()+size[u]-1,"Cộng tổng khoảng cách ở các con và thêm 1 cạnh cho mỗi đỉnh phía dưới.");break;
      case "treeDiameter":
      case "treeWeighted":{
        const arms=kids.map(({v,w})=>height[v]+(id==="treeWeighted"?w:1)).sort((a,b)=>b-a);
        const [a=0,b=0]=arms;
        height[u]=a;
        put(u,Math.max(a+b,...kids.map(({v})=>values[v])),"So đường đi qua đỉnh này ("+a+" + "+b+") với đường kính từng cây con.");
        break;
      }
      case "treeBalance":
        put(u,Math.max(n-size[u],...kids.map(({v})=>size[v])),"Kích thước phần lớn nhất sau khi bỏ đỉnh. Phía cha còn "+(n-size[u])+" đỉnh.");break;
      case "treeIndependent":{
        skip[u]=best();
        const take=1+sum(v=>skip[v]);
        put(u,Math.max(take,skip[u]),"Chọn đỉnh thì bỏ các con ("+take+"), bỏ đỉnh thì các con tự chọn ("+skip[u]+"). Lấy lớn hơn.");
        break;
      }
      case "treeCover":{
        const take=1+best();
        // The auxiliary state stores the cost of forcing this vertex into the cover.
        skip[u]=take;
        const leave=sum(v=>skip[v]);
        put(u,Math.min(take,leave),"Chọn đỉnh tốn "+take+". Bỏ đỉnh buộc chọn mọi con, tốn "+leave+". Lấy nhỏ hơn.");
        break;
      }
      case "treeMatching":{
        skip[u]=best();
        const gain=Math.max(0,...kids.map(({v})=>1+skip[v]-values[v]));
        put(u,skip[u]+gain,"Không ghép xuống được "+skip[u]+" cặp. Ghép với tối đa một con giúp tăng thêm "+gain+" cặp.");
        break;
      }
    }
    path.pop();
    done.push(u);
  }
  visit(0);
  if(id==="treeReroot"){
    done.length=0;
    function reroot(u:number){
      path.push(u);
      done.push(u);
      for(const {v} of children[u]){
        ops++;
        const closer=size[v],farther=n-closer;
        put(v,values[u]-closer+farther,"Đổi gốc từ "+label(u)+". Có "+closer+" đỉnh gần hơn 1 cạnh và "+farther+" đỉnh xa hơn 1 cạnh.");
        reroot(v);
      }
      path.pop();
    }
    tick("Tổng tại A đã đúng cho cả cây. Đổi gốc lần lượt để tính cho các đỉnh khác.",0);
    reroot(0);
  }
  if(id==="treePre"||id==="treePost"){
    tick("Thứ tự "+(id==="treePre"?"vào":"ra")+" đỉnh: "+queue.sort((a,b)=>values[a]-values[b]).map(label).join(" → ")+".");
  }else if(id==="treeBalance"){
    tick("Trọng tâm: "+queue.filter(v=>2*values[v]<=n).map(label).join(", ")+". Không phần nào còn quá nửa số đỉnh.");
  }else if(id==="treeReroot"){
    tick("Mỗi ô là tổng số cạnh từ đỉnh đó đến tất cả đỉnh trên cây BFS.");
  }else{
    tick(title+" tại A bằng "+values[0]+". Mỗi ô là kết quả cho cây con tương ứng.",0);
  }
  return frames;
}
