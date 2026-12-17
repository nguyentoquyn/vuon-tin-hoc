import {listProjects} from "./playProjects.ts";
import {readDrafts} from "./practiceDrafts.ts";
import {validSites,webKey} from "./webProjects.ts";
import {listQueries} from "./sqlSaved.ts";
import {databases} from "./sqlSamples.ts";
import {logicDataset,runCircuit,source,validLogic} from "./logicModel.ts";
import {numeric,sheetKey,validData,type Sheet} from "./dataModel.ts";

export type Product={
  kind:"python"|"web"|"sql"|"logic"|"data";
  title:string;
  files:{name:string,text:string}[];
};

function csv(sheet:Sheet){
  // Escape spreadsheet formulas, keeping signed numeric measurements numeric.
  function cell(value:string){
    const protect=/^[\s\u200b-\u200f]*[=+@\-＝＋＠－]/u.test(value)&&numeric(value)===null;
    return '"'+(protect?"'":"")+value.replaceAll('"','""')+'"';
  }
  return [sheet.headers,...sheet.rows].map(r=>r.map(cell).join(",")).join("\r\n");
}

// Snapshot only explicitly selected fields. Never render, import or run saved source.
export function products():Product[]{
  const out:Product[]=[];
  function collect(read:()=>void){
    try{read()}catch{/* An unavailable or corrupt Studio must not hide the others. */}
  }
  collect(()=>{
    for(const p of listProjects()){
      if(!p.code.trim())continue;
      const files=[{name:"main.py",text:p.code}];
      if(p.input)files.push({name:"input.txt",text:p.input});
      out.push({kind:"python",title:p.name,files});
    }
    for(const [key,text] of readDrafts()){
      const [,slug,mode]=key.split(":");
      const title=(mode==="fix"?"Sửa lỗi · ":"Tự viết · ")+slug.replaceAll("-"," ");
      out.push({kind:"python",title:title.slice(0,60),files:[{name:"main.py",text}]});
    }
  });
  collect(()=>{
    const sites=JSON.parse(localStorage.getItem(webKey)??"[]");
    if(!validSites(sites))return;
    for(const site of sites){
      const files=[{name:"index.html",text:site.html},{name:"style.css",text:site.css},{name:"script.js",text:site.js}];
      if(files.some(f=>f.text.trim()))out.push({kind:"web",title:site.name,files});
    }
  });
  collect(()=>{
    for(const q of listQueries()){
      const db=q.db==="lesson"?{name:"Ví dụ bài học",setup:"PRAGMA foreign_keys = ON;"}:databases[q.db];
      out.push({kind:"sql",title:q.name,files:[
        {name:"query.sql",text:q.sql},
        {name:"setup.sql",text:"-- "+db.name+"\n"+db.setup}
      ]});
    }
  });
  collect(()=>{
    const c=JSON.parse(localStorage.getItem("vt-logic-1")??"null");
    if(!validLogic(c))return;
    const product=logicProduct(c);
    if(product)out.push(product);
  });
  collect(()=>{
    const sheet=JSON.parse(localStorage.getItem(sheetKey)??"null");
    if(validData(sheet))out.push({kind:"data",title:"Bảng dữ liệu · "+sheet.rows.length+" dòng",files:[{name:"data.csv",text:csv(sheet)}]});
  });
  return out;
}

export function logicProduct(c:import("./logicModel.ts").Logic):Product|undefined{
    const sheet=logicDataset(c);
    if(!sheet)return;
    const lines=c.gates.map((g,i)=>{
      const inputs=g.op==="NOT"?source(g.a):source(g.a)+", "+source(g.b);
      return source(i+3)+" = "+g.op+"("+inputs+")";
    });
    lines.push("Y = "+source(c.gates.length+2),"",c.bits.slice(0,c.three?3:2).map((b,i)=>source(i)+" = "+b).join(", ")+" → Y = "+runCircuit(c).at(-1));
    return {kind:"logic",title:"Mạch logic · "+c.gates.length+" cổng",files:[
      {name:"circuit.txt",text:lines.join("\n")},{name:"truth.csv",text:csv(sheet)}
    ]};
}
