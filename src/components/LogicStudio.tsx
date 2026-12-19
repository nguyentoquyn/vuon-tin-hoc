import StudioPath from "./StudioPath";
import {useState,useEffect,useRef} from "react";
import {truth,runCircuit,source,presets,validLogic,gates,limit,challenges,type Logic,type Gate} from "../lib/logicModel";
import {logicProduct} from "../lib/folioSources";
import {folioKey,parseFolio,type Folio} from "../lib/folioStore";
import ClinicBip from "./ClinicBip";
import {loadPractice} from "../lib/loadPractice";
import type {logicPractice} from "../lib/logicDataPractice";
import "./logic-studio.css";

const key="vt-logic-1";
const meanings={AND:"Cả hai cùng bật",OR:"Ít nhất một bật",XOR:"Đúng một bật",NOT:"Đảo tín hiệu",NAND:"Không cùng bật",NOR:"Cả hai cùng tắt",XNOR:"Hai tín hiệu giống nhau"};
export default function LogicStudio(){
  const [c,set]=useState(presets[0].model);
  const [selected,select]=useState(0);
  const [task,challenge]=useState(0);
  const [notice,say]=useState("");
  const [history,remember]=useState<{model:Logic;task:number;selected:number}[]>([]);
  const dialog=useRef<HTMLDialogElement>(null);
  const [pending,preview]=useState<{name:string;model:Logic;task:number}>();
  function propose(name:string,model:Logic,task=0){
    preview({name,model,task});
    dialog.current?.showModal();
  }
  function attach(){
    try{
      const product=logicProduct(c);
      if(!product)return;
      const raw=localStorage.getItem(folioKey);
      const f:Folio=raw?parseFolio(raw):{title:"Sản phẩm của tôi",items:[]};
      if(f.items.some(p=>p.kind==="logic"&&JSON.stringify(p.files)===JSON.stringify(product.files))){
        say("Mạch này đã có trong hồ sơ.");return;
      }
      if(f.items.length>=40){say("Hồ sơ đã đủ 40 sản phẩm.");return}
      f.items.push({...product,id:crypto.randomUUID(),note:task?challenges[task].goal:""});
      localStorage.setItem(folioKey,JSON.stringify(f));
      say("Đã đính mạch và bảng chân trị vào hồ sơ.");
    }catch{say("Chưa thể thêm vào hồ sơ. Hãy kiểm tra bộ nhớ thiết bị.")}
  }
  const [practice,setPractice]=useState<Logic>();
  const board=useRef<HTMLDivElement>(null);
  function save(next:Logic,explicit=false){
    set(next);
    if((practice||location.hash.startsWith("#hoc="))&&!explicit){say("Mạch thực hành chưa lưu");return}
    try{
      const raw=JSON.stringify(next);
      const old=localStorage.getItem(key);
      if(explicit&&old&&old!==raw&&!confirm("Thay mạch đã lưu trên máy bằng mạch này?"))return;
      localStorage.setItem(key,raw);say("Đã lưu mạch trên máy")
    }
    catch{say("Chỉ giữ mạch trong phiên này")}
  }
  useEffect(()=>{
    if(location.hash.startsWith("#hoc=")){
      void loadPractice<NonNullable<ReturnType<typeof logicPractice>>>("logic").then(ctx=>{
        if(ctx&&validLogic(ctx.data.model)){
          setPractice(ctx.data.model);set(ctx.data.model);say("Mạch thực hành · Lưu thủ công");
        }else say("Không tìm thấy mạch của bài.");
      });
      return;
    }
    try{
      const stored=localStorage.getItem(key);
      if(stored){
        const next=JSON.parse(stored);
        if(validLogic(next)){set(next);say("Đã mở mạch trên máy")}else say("Mạch thiếu đầu vào hoặc dây không hợp lệ. Đang hiển thị mạch mẫu.")
      }
    }catch{say("Chỉ giữ mạch trong phiên này")}
  },[]);
  function focus(i:number){
    select(i);
    requestAnimationFrame(()=>{
      const el=board.current;
      const btn=el?.querySelectorAll<HTMLElement>(".logic-gate")[i];
      if(el&&btn)el.scrollLeft=btn.offsetLeft-el.clientWidth/2;
    });
  }
  function change(next:Logic,i=selected){
    remember(prev=>[...prev.slice(-19),{model:c,task,selected}]);save(next);focus(i);
  }
  function update(patch:Partial<Gate>){
    change({...c,gates:c.gates.map((g,i)=>i===selected?{...g,...patch}:g)});
  }
  const signals=runCircuit(c), rows=truth(c), g=c.gates[selected];
  const count=c.three?3:2,last=signals.length-1;
  const inputs=Array.from({length:count},(_,i)=>i);
  const options=[...inputs,...c.gates.slice(0,selected).map((_,i)=>i+3)];
  const target=task?truth(presets[task].model).map(r=>r[r.length-1]):[];
  const score=rows.filter((r,i)=>target[i]===r[last]).length;
  const won=!!task&&score===rows.length;
  const levels=[0,0,0];
  for(const gate of c.gates)levels.push(1+Math.max(levels[gate.a],gate.op==="NOT"?0:levels[gate.b]));
  const depth=Math.max(...levels);
  const width=240+depth*166;
  const ids=[...inputs,...c.gates.map((_,i)=>3+i)];
  const peers=(i:number)=>ids.filter(j=>levels[j]===levels[i]);
  const height=Math.max(300,...ids.map(i=>peers(i).length*94));
  const x=(i:number)=>levels[i]===0?52:levels[i]*166+32;
  const y=(i:number)=>height*(peers(i).indexOf(i)+.5)/peers(i).length;
  function wire(from:number,end:number,dy:number,id:string){
    const start=x(from)+(from<3?37:55),mid=(start+end)/2;
    return <path key={id} className={signals[from]?"on":""} d={`M${start} ${y(from)} C${mid} ${y(from)} ${mid} ${dy} ${end} ${dy}`}/>;
  }
  return <div className="logic">
    <header><ClinicBip pose={won?"correct":task?"think":"watch"} signal={selected}/><div><h1>Logic Studio</h1>
      <p>Bật A, B để truyền tín hiệu. Chọn cổng để đổi phép toán và nối dây.</p></div></header>
    <StudioPath kind="logic"/>
    <div className="lg-tools">
      {practice&&<>
        <button onClick={()=>{propose("Mạch ban đầu",practice)}}>Mạch ban đầu</button>
        <button onClick={()=>save(c,true)}>Lưu trên máy</button>
      </>}
      <select aria-label="Mạch mẫu" value="" onChange={e=>{const p=presets[+e.target.value];propose(p.name,p.model)}}>
        <option value="" disabled>Mạch mẫu…</option>{presets.map((p,i)=><option key={i} value={i}>{p.name}</option>)}
      </select>
      <select aria-label="Thử thách" value={task} onChange={e=>{
        const i=+e.target.value;
        if(i)propose(challenges[i].name,{...presets[0].model,three:challenges[i].three},i);else challenge(0);
      }}>{challenges.map((t,i)=><option key={i} value={i}>{i?"Thử · ":""}{t.name}</option>)}</select>
      <button disabled={!!task||(c.three&&c.gates.some(v=>v.a===2||v.b===2))} aria-pressed={c.three} onClick={()=>change({...c,three:!c.three})}>{c.three?"Bỏ đầu vào C":"+ Đầu vào C"}</button>
      <button disabled={!history.length} onClick={()=>{
        const prev=history[history.length-1];remember(history.slice(0,-1));
        challenge(prev.task);
        save(prev.model);focus(prev.selected);
      }}>↶ Hoàn tác</button>
    </div>
    <dialog className="lg-preview" ref={dialog} aria-labelledby="lg-preview-title">
      {pending&&<>
        <strong>Xem trước</strong>
        <h2 id="lg-preview-title">{pending.name}</h2>
        {pending.task>0&&<p>{challenges[pending.task].goal}</p>}
        <p>Đầu vào · {count} → {pending.model.three?3:2}</p>
        <p>Cổng · {c.gates.map(v=>v.op).join(" · ")} → <b>{pending.model.gates.map(v=>v.op).join(" · ")}</b></p>
        <p>Đầu ra Y · {signals[last]} → {runCircuit(pending.model).at(-1)}</p>
        <small>{practice?"Mạch thực hành chưa lưu.":"Mạch mới sẽ thay mạch trên máy."} Bạn có thể hoàn tác trước khi rời trang.</small>
        <div className="lg-tools">
          <button onClick={()=>dialog.current?.close()}>Giữ mạch cũ</button>
          <button className="lg-add" onClick={()=>{dialog.current?.close();change(pending.model,0);challenge(pending.task)}}>Dùng mạch này</button>
        </div>
      </>}
    </dialog>
    {task>0&&<p className="lg-mission" role="status">{challenges[task].goal} <b>{score}/{rows.length} đúng {won?"· Hoàn thành!":"· Xem các dòng lệch bên dưới"}</b></p>}
    <div className="lg-layout">
      <section>
        <div ref={board} className="lg-pan" tabIndex={0} aria-label="Sơ đồ mạch">
          <div style={{width,height}} className="lg-world">
            <svg width={width} height={height} aria-hidden="true">
              {c.gates.map((v,i)=>[wire(v.a,x(i+3)-55,y(i+3)-(v.op==="NOT"?0:16),i+"a"),v.op!=="NOT"&&wire(v.b,x(i+3)-55,y(i+3)+16,i+"b")])}
              {wire(last,width-94,height/2,"end")}
            </svg>
            {inputs.map(i=><button key={i} aria-pressed={!!signals[i]} aria-label={"Đầu vào "+source(i)+" · "+signals[i]} style={{left:x(i),top:y(i)}} onClick={()=>change({...c,bits:c.bits.map((b,j)=>j===i?1-b:b)})}>{source(i)} · {signals[i]}</button>)}
            {c.gates.map((v,i)=><button className="logic-gate" key={i} style={{left:x(i+3),top:y(i+3)}} aria-pressed={selected===i} onClick={()=>focus(i)}>
              <small>{source(i+3)} · {signals[i+3]}</small>{v.op}</button>)}
            <output className="logic-output" data-on={signals[last]} style={{left:width-54,top:height/2}}>Y = {signals[last]}</output>
          </div>
        </div>
        <div className="lg-tools">
          <button className="lg-add" disabled={c.gates.length===limit} onClick={()=>change({...c,gates:[...c.gates,{op:"AND",a:last,b:1}]},last-2)}>Thêm cổng</button>
          <button disabled={c.gates.length===1} onClick={()=>change({...c,gates:c.gates.slice(0,-1)},c.gates.length-2)}>Bỏ cổng cuối</button>
          <small role="status">{notice}</small>
        </div>
      </section>
      <section className="lg-edit">
        <b>{source(selected+3)} · {meanings[g.op]}</b>
        <div className="lg-equation" role="status">
          {g.op!=="NOT"&&<code>{signals[g.a]}</code>}
          {g.op}
          <code>{signals[g.op==="NOT"?g.a:g.b]}</code>
          = <code data-on={signals[selected+3]}>{signals[selected+3]}</code>
        </div>
        <label>Loại cổng<select aria-label="Loại cổng" value={g.op} onChange={e=>update({op:e.target.value as Gate["op"]})}>{gates.map(op=><option key={op}>{op}</option>)}</select></label>
        {(["a","b"] as const).map((port,i)=>g.op==="NOT"&&i===1?null:<label key={port}>Dây {i+1}
          <select value={g[port]} onChange={e=>update({[port]:+e.target.value})}>{options.map(j=><option key={j} value={j}>{source(j)} · {signals[j]}</option>)}</select></label>)}
        <small>Y lấy từ cổng cuối. Mỗi dây chỉ nhận tín hiệu từ đầu vào hoặc cổng trước.</small>
      </section>
    </div>
    <div className="lg-tools">
      <h2>Bảng chân trị</h2>
      <button onClick={attach}>Đính mạch vào hồ sơ</button>
      <a href="/ho-so/">Xem hồ sơ →</a>
    </div>
    <div className="lg-scroll"><table className="logic-table"><thead><tr><th>Thử</th>{ids.map(i=><th key={i}>{i===last?"Y":source(i)}</th>)}{task>0&&<th>Cần đạt</th>}</tr></thead>
      <tbody>{rows.map((r,i)=><tr key={i} data-current={inputs.every(j=>r[j]===signals[j])}>
        <td><button aria-label={"Thử "+r.slice(0,count).join("")} onClick={()=>change({...c,bits:r.slice(0,3)})}>▶</button></td>
        {ids.map(j=><td key={j} data-bit={r[j]}>{r[j]}</td>)}{task>0&&<td>{target[i]} {target[i]===r[last]?"✓":"✕"}</td>}
      </tr>)}</tbody></table></div>
  </div>
}
