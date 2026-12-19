import StudioPath from "./StudioPath";
import {useEffect,useState,useRef} from "react";
import {numeric,parseCsv,statistics,sheetKey,validData,type Sheet} from "../lib/dataModel";
import "./data-studio.css";
import {logicDataset} from "../lib/logicModel";
import {loadPractice} from "../lib/loadPractice";
import type {dataPractice} from "../lib/logicDataPractice";
type Practice=NonNullable<ReturnType<typeof dataPractice>>;

const samples=[
  ["Vườn rau","Ngày,Cao (cm),Lượng nước (ml)\nThứ hai,3,70\nThứ ba,5,90\nThứ tư,6,80\nThứ năm,10,110\nThứ sáu,12,110\nThứ bảy,14,95\nChủ nhật,17,105"],
  ["Giải chạy","Lớp,Quãng đường (km),Số bạn\n10A,32,12\n10B,43,13\n11A,25,8\n11B,62,21\n12A,40,9\n12B,45,15"],
  ["Chợ gây quỹ","Món,Lãi (nghìn đồng),Đã bán\nHoa giấy,31,20\nBánh quy,50,31\nTrà đào,-15,7\nBưu thiếp,19,12\nMóc khóa,-5,4"],
  ["Tự tạo","Nhãn,Giá trị\nA,0"]
];
const fmt=(n:number)=>n!==0&&(Math.abs(n)<0.001||Math.abs(n)>=1e9)?n.toExponential(2):n.toLocaleString("vi-VN",{maximumFractionDigits:3});
const fold=(s:string)=>s.normalize("NFD").replace(/\p{M}/gu,"").toLowerCase().replaceAll("đ","d");
const initial=parseCsv(samples[0][1]);
function Chart({points,line,average}:{points:{label:string,value:number}[],line:boolean,average?:number}){
  const nums=points.map(p=>p.value);
  const min=Math.min(0,...nums),max=Math.max(0,...nums);
  const y=(n:number)=>190-155*(n-min)/(max-min||1);
  const x=(i:number)=>60+i*106;
  return <div className="ds-chart" role="region" aria-label="Biểu đồ dữ liệu" tabIndex={0}>
    {points.length?<svg height="254" width={Math.max(160,points.length*106+15)} role="img" aria-label={(average===undefined?"":"Trung bình "+fmt(average)+". ")+points.map(p=>p.label+" "+fmt(p.value)).join(", ")}>
      {[35,112,190,y(0)].map((h,i)=><line key={i} x1="0" x2="100%" y1={h} y2={h} stroke={i===3?"var(--outline)":"var(--line)"}/>)}
      {line&&<polyline points={nums.map((n,i)=>x(i)+","+y(n)).join(" ")} stroke="var(--accent)" fill="none" strokeWidth="3"/>}
      {average!==undefined&&<line className="ds-average" x1="0" x2="100%" y1={y(average)} y2={y(average)} stroke="var(--vt-sheet)" strokeDasharray="6 4" strokeWidth="2"/>}
      {points.map(({value:v,label},i)=><g key={i} transform={"translate("+x(i)+" 0)"} textAnchor="middle">
        <title>{label+" · "+v}</title>
        {line?<circle cy={y(v)} r="6" fill="var(--accent)"/>:<rect x="-25" y={Math.min(y(v),y(0))} width="50" rx="6" height={Math.max(2,Math.abs(y(v)-y(0)))} fill={v<0?"var(--focus)":"var(--accent)"}/>}
        <text y={y(v)+(v<0?18:-12)} fill="var(--ink)" stroke="var(--well)" strokeWidth="4" paintOrder="stroke" fontWeight="700">{fmt(v)}</text>
        <text y="235" fill="var(--muted)">{label.length>11?label.slice(0,10)+"…":label}</text>
      </g>)}
    </svg>:<p>Chọn cột có số hoặc sửa bộ lọc để vẽ biểu đồ.</p>}
  </div>
}
export default function DataStudio(){
  const [practice,setPractice]=useState<Practice>();
  const [compare,setCompare]=useState(false);
  const [data,set]=useState(initial),[csv,paste]=useState(""),[query,search]=useState("");
  const [label,setLabel]=useState(0),[measure,select]=useState(1),[order,sort]=useState(0),[line,toggle]=useState(false);
  const [message,say]=useState(""),[dirty,mark]=useState(false),[error,fail]=useState("");
  const panel=useRef<HTMLDetailsElement>(null);
  const {headers,rows}=data;
  const [undo,remember]=useState<()=>void>();
  function load(sheet:Sheet,saved=false,fromLesson=false){
    if(!saved&&(!fromLesson||dirty)){
      const preview=sheet.rows.slice(0,2).map(r=>r.join(" · ")).join("\n");
      if(!confirm("Thay bảng "+rows.length+" dòng"+(dirty?" chưa lưu":"")+" bằng "+sheet.rows.length+" dòng?\n"+sheet.headers.join(" · ")+"\n"+preview.slice(0,240)))return false;
      remember(()=>()=>{
        set(data);search(query);sort(order);setLabel(label);select(measure);toggle(line);
        mark(true);say("Đã khôi phục bảng trước. Lưu để giữ thay đổi.");remember(undefined);
      });
    }
    set(sheet);search("");sort(0);setLabel(0);
    const numbers=headersOf(sheet);
    select(numbers.find(i=>i!==0)??numbers[0]??1);
    mark(!saved);say(saved?"Đã mở bảng trên máy.":"");fail("");
    if(panel.current)panel.current.open=false;
    return true;
  }
  function openPractice(example:Practice){
    if(!load(example.sheet,false,!practice))return;
    setPractice(example);select(example.measure);toggle(example.line);
    mark(false);say("Bảng thực hành · Lưu thủ công");
  }
  function headersOf(s:Sheet){
    return s.headers.map((_,i)=>i).filter(i=>s.rows.some(r=>numeric(r[i])!==null));
  }
  useEffect(()=>{
    if(location.hash.startsWith("#hoc=")){
      void loadPractice<Practice>("data").then(ctx=>{
        if(ctx&&validData(ctx.data.sheet))openPractice(ctx.data);
        else say("Không tìm thấy bảng của bài.");
      });
      return;
    }
    try{
      const raw=localStorage.getItem(sheetKey);
      if(raw){const saved=JSON.parse(raw);if(validData(saved))load(saved,true);else say("Bảng đã lưu không hợp lệ.")}
    }catch{say("Không đọc được bảng trên máy.")}
  },[]);
  useEffect(()=>{
    if(!dirty)return;
    function guard(e:BeforeUnloadEvent){e.preventDefault()}
    window.addEventListener("beforeunload",guard);
    return ()=>window.removeEventListener("beforeunload",guard);
  },[dirty]);
  function edit(next:Sheet){set(next);mark(true);say("")}
  function save(){
    try{
      const raw=JSON.stringify(data);
      const old=localStorage.getItem(sheetKey);
      if(old&&old!==raw&&!confirm("Ghi đè bảng đang lưu trên máy?"))return;
      localStorage.setItem(sheetKey,raw);mark(false);say("Đã lưu trên máy.");
    }catch{say("Không lưu được. Hãy kiểm tra dung lượng và quyền lưu.")}
  }
  const needle=fold(query.trim());
  const visible=rows.map((r,i)=>({r,i,value:numeric(r[measure])})).filter(({r})=>!needle||r.some(c=>fold(c).includes(needle)));
  if(order)visible.sort((a,b)=>a.value===null?Number(b.value!==null):b.value===null?-1:order*(a.value-b.value));
  const points=visible.flatMap(({r,i,value})=>value===null?[]:[{value,label:r[label]||"#"+(i+1)}]);
  const stats=statistics(points.map(p=>p.value));
  const columns=headers.map((name,i)=><option key={i} value={i}>{i+1}. {name||"Chưa đặt tên"}</option>);
  return <div className="data-studio">
    <header><h1>Data Studio</h1>
      <a href="#ds-table">Sửa bảng · {rows.length} dòng × {headers.length} cột ↓</a></header>
    <StudioPath kind="data"/>
    <div className="ds-bar">
      {practice&&<button onClick={()=>openPractice(practice)}>Bảng ban đầu</button>}
      <select value="" aria-label="Bảng mẫu" onChange={e=>load(parseCsv(samples[+e.target.value][1]))}>
        <option disabled value="">Chọn bảng mẫu…</option>{samples.map(([name],i)=><option key={i} value={i}>{name}</option>)}
      </select>
      <button onClick={()=>{
        try{
          const circuit=logicDataset(JSON.parse(localStorage.getItem("vt-logic-1")??"null"));
          if(!circuit)throw Error();
          const count=circuit.headers[2]==="C"?3:2;
          load({headers:["Đầu vào","Y",...circuit.headers.slice(0,-1)],
            rows:circuit.rows.map(r=>[r.slice(0,count).join(""),r[r.length-1],...r.slice(0,-1)])});
        }catch{say("Hãy mở Logic Studio và lưu một mạch trước.")}
      }}>Bảng chân trị</button>
      {undo&&<button onClick={undo}>↶ Hoàn tác đổi bảng</button>}
      <button className="ds-save" onClick={save}>Lưu trên máy</button>
      <small role="status">{message||(dirty?"Chưa lưu":"Lưu một bảng trên trình duyệt")}</small>
    </div>
    <details ref={panel}><summary>Nhập CSV</summary>
      <p>Dòng đầu là tiêu đề. Dùng dấu phẩy, chấm phẩy hoặc Tab. Tối đa 300 dòng, 2–16 cột, 200 ký tự mỗi ô. Chọn tệp UTF-8 hoặc dán bên dưới.</p>
      <input aria-label="Tệp CSV" type="file" accept=".csv,.tsv,text/csv" onChange={async e=>{
        const file=e.target.files?.[0];e.target.value="";
        if(!file)return;
        paste("");fail("");
        try{if(file.size>1000000)throw Error();paste(new TextDecoder("utf-8",{fatal:true}).decode(await file.arrayBuffer()))}
        catch{fail("Hãy chọn tệp UTF-8 tối đa 1 MB.")}
      }}/>
      <textarea rows={4} aria-label="Dữ liệu CSV" placeholder={"Lớp,Điểm\n10A,8\n10B,9"} value={csv} maxLength={1000000} onChange={e=>paste(e.target.value)}/>
      <button onClick={()=>{try{load(parseCsv(csv))}catch(e){fail((e as Error).message)}}}>Dùng dữ liệu</button>
      {error&&<p role="alert">{error}</p>}
    </details>
    <section>
      <div className="ds-bar">
        <label>Nhãn<select value={label} onChange={e=>setLabel(+e.target.value)}>{columns}</select></label>
        <label>Cột số<select aria-label="Cột số" value={measure} onChange={e=>select(+e.target.value)}>{columns}</select></label>
        <label>Biểu đồ<select aria-label="Biểu đồ" value={line?"line":"bar"} onChange={e=>toggle(e.target.value==="line")}><option value="bar">Cột</option><option value="line">Đường</option></select></label>
        <label>Thứ tự<select value={order} onChange={e=>sort(+e.target.value)}><option value="0">Gốc</option><option value="1">Tăng dần</option><option value="-1">Giảm dần</option></select></label>
        <label>Lọc dòng<input aria-label="Lọc dòng" type="search" placeholder="Nhập từ khóa…" value={query} onChange={e=>search(e.target.value)}/></label>
      </div>
      <div className="ds-stats">{["Tổng","Trung bình","Trung vị","Nhỏ nhất","Lớn nhất"].map((name,i)=><div key={name}>{name}<strong>{stats.length?fmt(stats[i]):"—"}</strong></div>)}</div>
      <div className="ds-legend">
        <strong>{headers[measure]||"Cột "+(measure+1)} theo {headers[label]||"cột "+(label+1)}</strong>
        <label><input type="checkbox" checked={compare} onChange={e=>setCompare(e.target.checked)}/> Đường trung bình</label>
      </div>
      <Chart points={points} line={line} average={compare?stats[1]:undefined}/>
      <small>{visible.length}/{rows.length} dòng · {points.length} giá trị số · Bỏ qua ô trống và giá trị không phải số.</small>
    </section>
    <section><div className="ds-bar">
      <h2 id="ds-table" tabIndex={-1}>Bảng dữ liệu</h2>
      <button disabled={rows.length>=300} onClick={()=>{search("");sort(0);edit({headers,rows:[...rows,headers.map(()=>"")]})}}>＋ Dòng</button>
      <button disabled={headers.length>=16} onClick={()=>edit({headers:[...headers,"Cột "+(headers.length+1)],rows:rows.map(r=>[...r,""])})}>＋ Cột</button>
    </div>
    <div className="ds-grid"><table><thead><tr><th>#</th>{headers.map((h,j)=><th key={j}><input aria-label={"Tiêu đề "+(j+1)} maxLength={200} value={h} onChange={e=>edit({headers:headers.map((v,k)=>j===k?e.target.value:v),rows})}/></th>)}<th>Xóa</th></tr></thead>
      <tbody>{visible.map(({r,i})=><tr key={i}><th>{i+1}</th>{r.map((c,j)=><td key={j} data-active={measure===j}>
        <input aria-label={"Dòng "+(i+1)+" cột "+(j+1)} maxLength={200} value={c} onChange={e=>edit({headers,rows:rows.map((row,k)=>k!==i?row:row.map((v,l)=>j===l?e.target.value:v))})}/>
      </td>)}<td><button aria-label={"Xóa dòng "+(i+1)} disabled={rows.length===1} onClick={()=>edit({headers,rows:rows.filter((_,k)=>k!==i)})}>×</button></td></tr>)}</tbody>
    </table></div></section>
  </div>
}
