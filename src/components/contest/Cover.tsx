import { sortingCards } from "./Sorting";
import { routeCards } from "./Routes";
import { planCards } from "./Plans";
import { structureCards } from "./Structures";
import { networkCards } from "./Networks";
import { stringCards } from "./Strings";
import { dynamicCards } from "./Dynamic";
import { mathCards } from "./MathGames";
export const groups = ["Đồ thị", "Quy hoạch động", "Dãy & khoảng", "Đồ thị & cây", "Xử lý xâu", "Tối ưu trạng thái", "Toán thuật toán", "Sắp xếp & tham lam", "Mạng & đường đi", "Quy hoạch động nâng cao", "Cấu trúc dữ liệu"] as const;

export const cabinets = [
  ["kruskal", 0, "Nối đảo", "Cây khung nhỏ nhất", "Chọn cạnh để nối mọi trạm với chi phí thấp nhất."],
  ["dijkstra", 0, "Đường đua", "Đường đi ngắn nhất", "Lái qua từng trạm để về đích với quãng đường ngắn nhất."],
  ["matching", 0, "Bắt cặp", "Ghép cặp hai phía", "Ghép hai nhóm sao cho có nhiều cặp hợp lệ nhất."],
  ["balo", 1, "Tàu hàng", "Ba lô 0/1", "Chọn hàng có tổng giá trị lớn nhất trong giới hạn tải."],
  ["lis", 1, "Bậc sóng", "Dãy con tăng dài nhất", "Nối các số tăng dần mà vẫn giữ thứ tự ban đầu."],
  ["luoi", 1, "Vườn sao", "Đường đi trên lưới", "Vạch đường qua các ô để thu nhiều điểm nhất."],
  ["cua-so", 2, "Ống kính", "Cửa sổ trượt", "Di chuyển khung để tìm đoạn có tổng theo yêu cầu."],
  ["cay-doan", 2, "Tháp đoạn", "Segment tree", "Chọn các nút phủ vừa khít khoảng truy vấn."],
  ["lich", 2, "Xếp lịch", "Tham lam", "Xếp nhiều hoạt động nhất mà không trùng giờ."],
  ...networkCards, ...stringCards, ...dynamicCards, ...mathCards,
  ...sortingCards, ...routeCards, ...planCards, ...structureCards,
] as const;

export type Cabinet = typeof cabinets[number];

export function Cover({ id }: {id: string}) {
  const row = cabinets.find(card=>card[0]===id);
  if(row && row[1]>=7) return <BoardArt group={row[1]} id={id}/>;
  const extra = [networkCards,stringCards,dynamicCards,mathCards].findIndex(set=>set.some(([name])=>name===id));
  if(extra>=0) return <Miniature group={extra} id={id}/>;
  const matching = id === "matching";
  const net = id === "kruskal" || id === "dijkstra";
  const blocks = id === "balo" || id === "luoi";
  return <svg className="vt-cover" viewBox="0 0 240 112" aria-hidden="true" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <g stroke="currentColor" strokeWidth="2" opacity=".48">
      <path d="M8 70h12l12 12h12M190 34h15l11-11h15M18 25v10m-5-5h10M223 78v12m-6-6h12"/>
      <circle cx="202" cy="93" r="2"/><circle cx="31" cy="16" r="2"/>
    </g>
    {net || matching ? <>
      <path stroke="#4c6172" strokeWidth="3" strokeDasharray="4 7" d={matching?"M64 20l112 36M64 56l112 36M64 92l112-72":"M36 64L117 88L201 48 107 22 36 64M107 22l10 66"}/>
      <path className="vt-wire" stroke="currentColor" strokeWidth="5" d={matching?"M64 20L176 92M64 56L176 20M64 92L176 56":id==="kruskal"?"M36 64L107 22 117 88 201 48":"M36 64L107 22 201 48"}/>
      {(matching?[[64,20],[64,56],[64,92],[176,20],[176,56],[176,92]]:[[36,64],[107,22],[117,88],[201,48]]).map(([x,y],i)=>
        <g key={i}><circle cx={x} cy={y+3} r="13" fill="#060e19"/><circle cx={x} cy={y} r="12" fill={i===0?"#ffcb68":"currentColor"} stroke="#101928" strokeWidth="3"/><circle cx={x} cy={y} r="4" fill="#0d2333"/></g>)}
    </> : blocks ? Array.from({length:9},(_,i)=>{
      const on = (id==="luoi"?[0,1,4,5,8]:[1,3,5,6,7,8]).includes(i);
      return <g key={i} transform={"translate("+(54+i%3*46)+" "+(9+Math.floor(i/3)*33)+")"}>
        <rect width="40" height="29" rx="6" fill={on?"currentColor":"#263548"}/>
        {on && <path fill="#182038" d={id==="luoi"?"M20 4l3 7 8 1-6 5 2 8-7-5-7 5 2-8-6-5 8-1Z":"M6 7h28v15H6ZM16 7v7h8V7"} fillRule="evenodd"/>}
      </g>}) : id==="lich" ? <>
        {[0,1,2,3].map(i=><rect key={i} x={[30,68,116,173][i]} y={12+i*23} width={[38,48,57,36][i]} height="17" fill="currentColor" rx="5"/>)}
        <path stroke="#ffcc73" strokeWidth="2" d="M25 105H215M68 33v64m48-44v44m57-20v20" strokeDasharray="3 5"/>
      </> : id==="cay-doan" ? <>
        <path d="M120 18L71 48 46 88M71 48l25 40M120 18l50 30-25 40M170 48l25 40" stroke="currentColor" strokeWidth="3"/>
        {[[120,18],[71,48],[170,48],[46,88],[96,88],[145,88],[195,88]].map(([x,y],i)=><rect key={i} x={x-17} y={y-11} width="34" height="22" rx="6" fill={[1,5].includes(i)?"#ffcb68":"currentColor"} stroke="#0a1421" strokeWidth="3"/>)}
      </> : <>
        {[21,43,29,57,42,69,82].map((h,i)=><rect key={i} x={32+i*26} y={96-h} width="19" height={h} rx="5" fill={(id==="lis"?[0,2,4,5,6]:[2,3,4]).includes(i)?"currentColor":"#344358"}/>)}
        {id==="cua-so" && <rect x="79" y="27" width="81" height="76" rx="8" stroke="#ffcf78" strokeWidth="3"/>}
      </>}
  </svg>;
}


function Miniature({group,id}:{group:number;id:string}) {
  const i=[networkCards,stringCards,dynamicCards,mathCards][group].findIndex(([key])=>key===id);
  const gold="#ffcf79", ink="#0b1930", mint="#93f4cd";
  const pts=i>=5?[[120,17],[75,54],[165,54],[34,92],[105,92],[191,92]]:[[36,53],[79,18],[161,18],[204,53],[161,94],[79,94]];
  const walk=["01234501","054321","012354","123450","012345","013","132","52013"][i];
  const letters=["ABABA","ABCABC","ABABAC","RADAR","BCDA","ANANA","BANANA","TINHOC"][i];
  const labels=["2×3×7","φ(12)","8−6=2","7 mod 3","0110","3⊕2","↗↗↘↘","A B C"][i];
  return <svg className="vt-cover" viewBox="0 0 240 112" aria-hidden="true" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 20h10m-5-5v10m202 58h10m-5-5v10" stroke="currentColor" opacity=".6" strokeWidth="3"/>
    {group===0 ? <>
      <path stroke="#365470" strokeWidth="4" d={i>=5?"M34 92L75 54 120 17 165 54 191 92M75 54 105 92":"M36 53L79 18H161L204 53 161 94H79ZM79 18L161 94M79 94L161 18"}/>
      <polyline className="vt-wire" points={[...walk].map(n=>pts[+n].join(",")).join(" ")} stroke="currentColor" strokeWidth="5"/>
      {pts.map(([x,y],j)=><circle key={j} cx={x} cy={y} r="12" stroke={ink} strokeWidth="4" fill={j===i%6?gold:i===3&&j%2?mint:"currentColor"}/>)}
    </>:group===1 ? <>
      <path d="M28 58h184" stroke="currentColor" strokeDasharray="3 5"/>
      {[...letters].map((c,j)=><g key={j} transform={"translate("+(120+34*(j-letters.length/2))+" "+(i===4?25-12*Math.sin(j):14)+")"}>
        <rect width="30" height="36" rx="7" fill={c===letters[0]?gold:"currentColor"}/>
        <text x="15" y="25" textAnchor="middle" fill={ink} fontSize="22" fontWeight="800">{c}</text>
        <rect x="1" y="55" width="28" height={i===5||i===6?6+4*j:20} rx="4" fill={j<=i%4?mint:"#3c465d"}/>
      </g>)}
    </>:group===2 ? <>
      {Array.from({length:15},(_,j)=>{
        const x=34+j%5*35,y=13+Math.floor(j/5)*30;
        const on=(j+i*3)%7<3;
        return i===0||i===4?<circle key={j} cx={x+15} cy={y+13} r="12" fill={on?gold:"#384659"} stroke={on?"#fff2ac":ink} strokeWidth="2"/>:
          <rect key={j} x={x} y={y} width="31" height="26" rx="6" fill={on?(j%2?gold:"currentColor"):"#324257"}/>;
      })}
    </>:<>
      <ellipse cx="120" cy="56" rx="91" ry="36" stroke="currentColor" strokeDasharray="4 6" strokeWidth="2" transform={"rotate("+(i%2?12:-12)+" 120 56)"}/>
      <rect x="54" y="32" width="132" height="48" rx="16" fill="#142e3a" stroke="currentColor" strokeWidth="3"/>
      <text x="120" y="65" textAnchor="middle" fontSize="26" fontWeight="800" fill={gold}>{labels}</text>
      <circle cx="32" cy={i%2?39:73} r="8" fill={mint}/><circle cx="208" cy={i%2?73:39} r="7" fill={gold}/>
    </>}
  </svg>
}

function BoardArt({group,id}:{group:number;id:string}) {
  const i=cabinets.filter(card=>card[1]===group).findIndex(card=>card[0]===id);
  const gold="#ffd77a", dark="#102235", dim="#354862", accent="currentColor";
  const node=(x:number,y:number,n:number,lit:boolean)=><g key={n}>
    <circle cx={x} cy={y} r="14" fill={lit?gold:accent} stroke={dark} strokeWidth="3"/>
    <circle cx={x} cy={y} r="4" fill={dark}/>
  </g>;
  const net=[[28,56],[85,20],[85,92],[155,20],[155,92],[212,56]];
  const path=["013542","01453","01340","0245","20135","213","12345","03142","013245","02135"][i];
  const row=["ABCAD","ABBAC","ABABA","AABCA","31415","23431","11221","01110","35792","01010"][i];
  return <svg className="vt-cover" viewBox="0 0 240 112" aria-hidden="true" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path stroke={accent} strokeWidth="2" opacity=".55" d="M13 16h8m-4-4v8m202 76h8m-4-4v8"/>
    {group===7?<g>
      {[4,2,5,1,3,6].map((v,j)=>{
        const h=18+((v+i*3+j*i)%7)*9;
        return <rect key={j} x={33+30*j} y={94-h} width="24" height={h} rx="6" fill={j===i%6?gold:j%3===i%3?dim:accent}/>
      })}
      <path d="M32 101H208M62 16H173l-7-7m7 7-7 7" stroke={gold} strokeWidth="3"/>
    </g>:group===8?<g>
      <path stroke={dim} strokeWidth="4" d="M28 56L85 20H155L212 56 155 92H85ZM85 20V92L155 20V92L85 20"/>
      <polyline className="vt-wire" points={[...path].map(n=>net[+n].join(",")).join(" ")} strokeWidth="5" stroke={accent}/>
      {net.map(([x,y],j)=>node(x,y,j,path.startsWith(String(j))||path.endsWith(String(j))))}
    </g>:group===9?<g>
      {[...row].map((c,j)=><g key={j} transform={"translate("+(31+j*37)+" 10)"}>
        <rect width="31" height="29" rx="6" fill={accent}/>
        <text x="15" y="21" fontWeight="800" fontSize="19" fill={dark} textAnchor="middle">{c}</text>
        {[0,1].map(k=><rect key={k} y={36+k*28} width="31" height="22" rx="5" fill={(i+j*2+k)%4===0?gold:(i+j+k)%3?dim:accent}/>)}
      </g>)}
    </g>:["dsu","rollback","heap","xor","phien-ban"].includes(id)?<g>
      <path stroke={accent} strokeWidth="4" d="M120 18 69 54 39 92M69 54 99 92M120 18 171 54 141 92M171 54 201 92"/>
      {[[120,18],[69,54],[171,54],[39,92],[99,92],[141,92],[201,92]].map(([x,y],j)=>node(x,y,j,(j+i)%3===0))}
    </g>:<g>
      {[0,1,2,3,4,5].map(j=><g key={j}>
        <rect x={34+j*29} y="67" width="25" height="29" rx="5" fill={j===i%6?gold:accent}/>
        <text x={47+j*29} y="87" fill={dark} fontWeight="800" fontSize="15" textAnchor="middle">{j+1}</text>
      </g>)}
      <rect x={34+(i%3)*29} y="39" width="83" height="19" rx="6" fill={gold}/>
      <rect x={34+(i%2)*58} y="13" width="112" height="18" rx="6" fill={accent}/>
    </g>}
  </svg>
}
