import type {Graph,Frame} from "./experiment.ts";
import {vertex as V} from "./graphExperiment.ts";

export const networkNames={
  kruskal:"Kruskal",prim:"Prim",boruvka:"Borůvka",
  bellman:"Bellman–Ford",spfa:"SPFA",widest:"Đường rộng nhất",minimax:"Đường minimax",
  components:"Thành phần liên thông",bipartite:"Kiểm tra hai phía",coloring:"Tô màu tham lam",
  bridges:"Tarjan · Cầu",cuts:"Tarjan · Đỉnh khớp"
};

export function networkTrace(id:string,g:Graph):Frame[]{
  const n=g.nodes.length, vertices=g.nodes.map((_,i)=>i);
  const es=g.edges.map((e,k)=>({...e,k}));
  const adj=vertices.map(()=>[] as {v:number;k:number;w:number}[]);
  for(const {a,b,w,k} of es){
    adj[a].push({v:b,w,k});adj[b].push({v:a,w,k});
  }
  const frames:Frame[]=[],done:number[]=[],queue:number[]=[];
  const val:number[]=vertices.map(()=>Infinity),chosen=new Set<number>();
  let ops=0,writes=0,space=0;
  function show(note:string,...active:number[]){
    space=Math.max(space,queue.length);
    frames.push({note,active,ops,writes,space,values:[...val],edges:[...chosen],done:[...done],frontier:[...queue]});
  }
  if(!n){show("Thêm đỉnh A để bắt đầu.");return frames}
  if(["kruskal","prim","boruvka"].includes(id)){
    const parent=[...vertices];
    let total=0,count=n;
    function root(v:number){while(parent[v]!==v)v=parent[v];return v}
    function join(k:number){
      const {a,b,w}=es[k],x=root(a),y=root(b);
      if(x===y)return false;
      parent[y]=x;chosen.add(k);count--;writes++;total+=w;
      if(!done.includes(a))done.push(a);
      if(!done.includes(b))done.push(b);
      for(const v of vertices)val[v]=root(v)+1;
      show("Chọn "+V(a)+V(b)+" trọng số "+w+". Tổng hiện tại "+total+".",a,b);
      return true;
    }
    for(const v of vertices)val[v]=v+1;
    show("Tìm rừng khung nhỏ nhất. Mỗi số là nhãn nhóm, mỗi lần nối nhóm tính một cập nhật.");
    if(id==="kruskal"){
      for(const {a,b,k} of [...es].sort((a,b)=>a.w-b.w)){
        ops++;
        if(!join(k))show("Bỏ cạnh vì hai đầu đã cùng nhóm, thêm cạnh sẽ tạo chu trình.",a,b);
        if(count===1)break;
      }
    }else if(id==="prim"){
      const seen=new Set<number>();
      for(const s of vertices){
        if(seen.has(s))continue;
        seen.add(s);show("Mở cây từ "+V(s)+". Chọn cạnh nhẹ nhất đi ra ngoài.",s);
        while(seen.size<n){
          let best=-1;
          for(const {a,b,k,w} of es){
            ops++;
            if(seen.has(a)!==seen.has(b)&&(best<0||w<es[best].w))best=k;
          }
          if(best<0)break;
          join(best);seen.add(es[best].a);seen.add(es[best].b);
        }
      }
    }else{
      while(count>1){
        const best=new Map<number,number>();
        for(const {a,b,k,w} of es){
          ops++;
          if(root(a)===root(b))continue;
          for(const v of [root(a),root(b)]){
            const old=best.get(v);
            if(old===undefined||w<es[old].w)best.set(v,k);
          }
        }
        if(!best.size)break;
        show("Mỗi nhóm chọn cạnh nhẹ nhất đi ra ngoài. Gộp các nhóm theo những cạnh này.");
        for(const k of best.values())join(k);
      }
    }
    show((count===1?"Cây khung":"Rừng khung gồm "+count+" cây")+" có tổng trọng số nhỏ nhất là "+total+".");
  }else if(["bellman","spfa","widest","minimax"].includes(id)){
    const wide=id==="widest",mini=id==="minimax";
    const parent=vertices.map(()=>-1);
    if(wide)val.fill(0);
    val[0]=wide?Infinity:0;
    show(wide?"Tối đa hóa cạnh nhẹ nhất trên đường từ A. A có sức chứa ∞, 0 là chưa tới.":
      mini?"Tối thiểu hóa cạnh nặng nhất trên đường từ A.":"Tìm tổng chi phí nhỏ nhất từ A. ∞ là chưa tới.");
    function relax(u:number){
      let changed=false;
      for(const {v,k,w} of adj[u]){
        ops++;
        const x=wide?Math.min(val[u],w):mini?Math.max(val[u],w):val[u]+w;
        if(wide?x<=val[v]:x>=val[v])continue;
        changed=true;writes++;val[v]=x;
        chosen.delete(parent[v]);chosen.add(k);parent[v]=k;
        if(id==="spfa"&&!queue.includes(v))queue.push(v);
        show("Qua "+V(u)+" với cạnh trọng số "+w+", cập nhật "+V(v)+" thành "+x+".",u,v);
      }
      return changed;
    }
    if(id==="bellman"){
      for(let i=1;i<n;i++){
        let changed=false;
        for(const v of vertices)if(relax(v))changed=true;
        show("Lượt "+i+(changed?" đã có cải thiện.":" không đổi, dừng sớm."));
        if(!changed)break;
      }
    }else if(id==="spfa"){
      queue.push(0);show("Xếp A vào hàng đợi.");
      while(queue.length){
        const u=queue.shift()!;
        show("Lấy "+V(u)+" ra. Chỉ xếp lại đỉnh có chi phí giảm.",u);
        relax(u);
      }
    }else{
      queue.push(...vertices);
      while(queue.length){
        queue.sort((a,b)=>wide?val[b]-val[a]:val[a]-val[b]);
        show(wide?"Ưu tiên đỉnh có sức chứa lớn nhất.":"Ưu tiên đỉnh có ngưỡng nhỏ nhất.");
        const u=queue.shift()!;
        if(val[u]===(wide?0:Infinity)){queue.length=0;break}
        done.push(u);relax(u);
      }
    }
    if(!done.length)done.push(...vertices.filter(v=>val[v]<Infinity));
    show(wide?"Sức chứa tối đa từ A đã chốt. Giá trị 0 là không tới được.":mini?"Đã chốt ngưỡng trọng số nhỏ nhất từ A.":"Đã chốt chi phí ngắn nhất từ A. ∞ là không tới được.");
  }else if(id==="bridges"||id==="cuts"){
    const tin=vertices.map(()=>0),cuts=new Set<number>();
    let clock=0;
    show("DFS đánh số từ 1. low là số nhỏ nhất tới được khi đi xuống cây rồi dùng tối đa một cạnh ngược.");
    function visit(u:number,p=-1){
      tin[u]=val[u]=++clock;queue.push(u);writes++;
      show("Vào "+V(u)+", khởi tạo low = "+clock+".",u);
      let children=0;
      for(const {v,k} of adj[u]){
        ops++;
        if(k===p)continue;
        const child=!tin[v];
        if(child){children++;visit(v,k)}
        const candidate=child?val[v]:tin[v];
        if(candidate<val[u]){
          val[u]=candidate;writes++;
          show("Hạ low của "+V(u)+" xuống "+candidate+" qua "+V(v)+".",u,v);
        }
        if(!child)continue;
        if(id==="bridges"&&val[v]>tin[u]){
          chosen.add(k);show("low con "+val[v]+" > số vào cha "+tin[u]+". Đây là cầu.",u,v);
        }
        if(id==="cuts"&&(p<0?children>1:val[v]>=tin[u])){
          cuts.add(u);show(p<0?"Gốc có ít nhất hai con DFS nên là đỉnh khớp.":"low con ≥ số vào cha nên "+V(u)+" là đỉnh khớp.",u);
        }
      }
      queue.pop();done.push(u);show("Chốt low của "+V(u)+" bằng "+val[u]+".",u);
    }
    for(const u of vertices)if(!tin[u])visit(u);
    if(id==="cuts")done.splice(0,done.length,...cuts);
    show(id==="cuts"?"Có "+cuts.size+" đỉnh khớp. "+done.map(V).join(", "):"Có "+chosen.size+" cầu. "+[...chosen].map(k=>V(es[k].a)+V(es[k].b)).join(", "));
  }else if(id==="coloring"){
    show("Theo thứ tự chữ cái, chọn màu nhỏ nhất chưa xuất hiện ở hàng xóm.");
    for(const u of vertices){
      const used=new Set(adj[u].map(({v})=>val[v]));
      ops+=adj[u].length;
      let color=1;while(used.has(color))color++;
      val[u]=color;writes++;done.push(u);
      show("Gán màu "+color+" cho "+V(u)+".",u);
    }
    show("Dùng "+Math.max(...val)+" màu. Đổi thứ tự đỉnh có thể cần ít màu hơn.");
  }else if(id==="components"||id==="bipartite"){
    const two=id==="bipartite";
    let groups=0;
    show(two?"Dùng BFS tô hai màu xen kẽ. Cạnh nối hai đỉnh cùng màu báo mâu thuẫn.":"Mỗi lượt BFS mới tạo một nhóm liên thông.");
    for(const s of vertices){
      if(val[s]!==Infinity)continue;
      groups++;val[s]=two?1:groups;queue.push(s);writes++;
      show("Bắt đầu từ "+V(s)+".",s);
      while(queue.length){
        const u=queue.shift()!;
        for(const {v,k} of adj[u]){
          ops++;
          if(two&&val[v]===val[u]){
            show("Hai đầu "+V(u)+V(v)+" cùng màu. Đồ thị không hai phía.",u,v);
            return frames;
          }
          if(val[v]!==Infinity)continue;
          val[v]=two?3-val[u]:groups;writes++;chosen.add(k);queue.push(v);
          show("Gán "+V(v)+(two?" màu ":" vào nhóm ")+val[v]+".",u,v);
        }
        done.push(u);
      }
    }
    show(two?"Mọi cạnh đều nối hai màu khác nhau. Đây là đồ thị hai phía.":"Có "+groups+" thành phần liên thông.");
  }else throw new Error("Thuật toán đồ thị không hợp lệ.");
  return frames;
}
