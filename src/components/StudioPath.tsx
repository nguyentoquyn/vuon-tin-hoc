import {useRef,useState} from "react";
import {products,type Product} from "../lib/folioSources";
import {folioKey,parseFolio} from "../lib/folioStore";
import "./studio-path.css";

const paths={
  data:[".ds-bar",".ds-grid input","Bảng","So sánh hai nhóm bằng biểu đồ rồi lưu bảng dữ liệu."],
  logic:[".lg-tools",".lg-pan","Mạch","Nối cổng và thử các tổ hợp đầu vào để kiểm tra Y."],
  sql:['[aria-label="Bộ dữ liệu"]',".sql-body textarea","Truy vấn","Đọc cấu trúc bảng, viết truy vấn rồi đối chiếu kết quả."],
  web:[".web-actions",".web-split textarea","Mã web","Chỉnh một chi tiết và chạy thử trên cả hai cỡ màn hình."]
};
export default function StudioPath({kind}:{kind:keyof typeof paths}){
  const [sample,work,label,goal]=paths[kind];
  const root=useRef<HTMLDivElement>(null);
  const dialog=useRef<HTMLDialogElement>(null);
  const [list,set]=useState<Product[]>([]);
  const [notice,say]=useState("");
  function visit(selector:string){
    const el=root.current?.parentElement?.querySelector<HTMLElement>(selector);
    if(!el)return;
    if(el.tabIndex<0)el.tabIndex=-1;
    el.focus({preventScroll:true});
    el.scrollIntoView({block:"center"});
  }
  function attach(item:Product){
    try{
      const folio=parseFolio(localStorage.getItem(folioKey)??'{"title":"Sản phẩm của tôi","items":[]}');
      if(folio.items.some(i=>i.kind===kind&&JSON.stringify(i.files)===JSON.stringify(item.files)))return say("Bản này đã có trong hồ sơ.");
      folio.items.push({...item,id:crypto.randomUUID(),note:""});
      const checked=parseFolio(JSON.stringify(folio));
      localStorage.setItem(folioKey,JSON.stringify(checked));
      say("Đã thêm “"+item.title+"” vào hồ sơ.");
    }catch{say("Không thể thêm. Kiểm tra dung lượng máy và giới hạn 40 sản phẩm.")}
  }
  return <div className="studio-path" ref={root}>
    <p>{goal}</p>
    <div role="group" aria-label="Các bước thực hành">
      <button onClick={()=>visit(sample)}>① Mẫu</button>
      <button onClick={()=>visit(work)}>② {label}</button>
      <button onClick={()=>{set(products().filter(i=>i.kind===kind));say("");dialog.current?.showModal()}}>③ Sản phẩm</button>
    </div>
    <dialog ref={dialog} aria-label="Đính sản phẩm">
      <strong>Đính vào hồ sơ</strong>
      <p>{list.length?"Chọn một bản đã lưu trên máy. Thay đổi chưa lưu sẽ không được đính kèm.":"Lưu sản phẩm trên máy trước khi đính vào hồ sơ."}</p>
      {list.map((item,i)=><button key={i} onClick={()=>attach(item)}>{item.title} · {item.files.length} tệp</button>)}
      <p role="status">{notice}</p>
      <a href="/ho-so/">Mở hồ sơ</a> <button onClick={()=>dialog.current?.close()}>Đóng</button>
    </dialog>
  </div>
}
