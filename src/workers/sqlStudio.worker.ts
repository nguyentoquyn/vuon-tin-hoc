import initSqlJs from "sql.js";
import wasm from "sql.js/dist/sql-wasm-browser.wasm?url";
import type {Database} from "sql.js";

export type Grid={columns:string[],values:(string|number|null)[][],limited:boolean};
export type Table={name:string,fields:{name:string,type:string,key:boolean,reference:string,target?:string,column?:string}[],data:Grid};
export type Result={tables:Table[],grids:Grid[],passed?:boolean,expected?:Grid,error?:string};
function execute(db:Database,sql:string){
  const grids:Grid[]=[];
  let count=0;
  for(const stmt of db.iterateStatements(sql)){
    if(++count>20)throw Error("Mỗi lượt chạy tối đa 20 câu lệnh.");
    const columns=stmt.getColumnNames();
    if(columns.length>50)throw Error("Hãy chọn tối đa 50 cột.");
    const grid:Grid={columns,values:[],limited:false};
    while(stmt.step()){
      if(grid.values.length===100){grid.limited=true;break}
      grid.values.push(stmt.get().map(v=>{
        if(v instanceof Uint8Array){grid.limited=true;return "[BLOB]"}
        if(typeof v==="string"&&v.length>500){grid.limited=true;return v.slice(0,500)+"…"}
        return v;
      }));
    }
    if(columns.length)grids.push(grid);
  }
  return grids;
}
function schema(db:Database):Table[]{
  const names=db.exec("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' ORDER BY name LIMIT 12")[0]?.values??[];
  return names.map(([value])=>{
    const name=String(value),quote='"'+name.replaceAll('"','""')+'"';
    const keys=db.exec("PRAGMA foreign_key_list("+quote+")")[0]?.values??[];
    const fields=db.exec("PRAGMA table_info("+quote+")")[0].values.map(row=>{
      const fk=keys.find(k=>k[3]===row[1]);
      return {name:String(row[1]),type:String(row[2]),key:!!row[5],reference:fk?fk[2]+"."+fk[4]:"",target:fk?String(fk[2]):undefined,column:fk?String(fk[4]):undefined};
    });
    return {name,fields,data:execute(db,"SELECT * FROM "+quote)[0]};
  });
}
self.onmessage=async({data}:{data:{setup:string,sql:string,answer?:string}})=>{
  try{
    const SQL=await initSqlJs({locateFile:()=>wasm});
    const db=new SQL.Database();
    db.run("PRAGMA foreign_keys=ON;"+data.setup);
    const expected=data.answer?execute(db,data.answer)[0]:undefined;
    const grids=execute(db,data.sql);
    const actual=grids.at(-1);
    const passed=expected?!!actual&&!actual.limited&&actual.columns.length===expected.columns.length&&
      JSON.stringify(actual.values)===JSON.stringify(expected.values):undefined;
    const reply:Result={tables:schema(db),grids,expected,passed};
    db.close();
    self.postMessage(reply);
  }catch(e){self.postMessage({error:e instanceof Error?e.message:"Không chạy được SQL."})}
};
