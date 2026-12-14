import styles from "../styles/teach-feedback.css?inline";
import type {Assessment} from "./teachAssessment";

const summary={
  covered:"Bíp nhận ra các ý chính trong phần bạn viết",
  partial:"Bíp tìm thấy một phần ý chính",
  uncertain:"Bíp chưa đủ căn cứ để nhận xét",
  conflict:"Bíp thấy một điểm có thể mâu thuẫn với lời giải"
};


// Keep the live region itself in place for subsequent revisions.
export function renderFeedback(root:HTMLElement,result:Assessment):void {
  const doc=root.ownerDocument;
  if(!doc.head.querySelector("style[data-teach-styles]")) {
    const style=doc.createElement("style");
    style.dataset.teachStyles="";
    style.textContent=styles;
    doc.head.append(style);
  }
  const panel=document.createElement("div");
  panel.dataset.teachFeedback=result.status;
  const heading=document.createElement("strong");
  heading.textContent=result.checks && result.status==="covered"?"Các phần Bíp kiểm tra được đều khớp":summary[result.status];
  panel.append(heading);

  function concepts(kind:"matched"|"missing",label:string,items:string[]) {
    if(!items.length) return;
    const row=document.createElement("div");
    row.dataset[kind]="";
    const name=document.createElement("b");
    name.textContent=label;
    row.append(name);
    for(const item of items) {
      const chip=document.createElement("span");
      chip.textContent=item;
      row.append(chip);
    }
    panel.append(row);
  }
  if(result.checks) {
    const states={matched:"Khớp",missing:"Còn thiếu",conflict:"Kiểm tra lại",uncertain:"Chưa xác định"};
    for(const check of result.checks) {
      const row=elementCheck(check.state,states[check.state]+" · "+check.label);
      if(check.state!=="matched" && check.hint) row.append(doc.createTextNode(check.hint));
      panel.append(row);
    }
  } else {
    concepts("matched","Bạn đã nhắc đến",result.matched);
    concepts("missing","Bíp chưa thấy rõ",result.missing);
  }
  if(result.hint && (!result.checks || result.status==="covered")) {
    const tip=document.createElement("div");
    tip.dataset.teachHint="";
    const label=document.createElement("b");
    label.textContent="Gợi ý · ";
    tip.append(label,result.hint);
    panel.append(tip);
  }
  const note=document.createElement("small");
  note.textContent=result.checks?"Bíp chỉ đối chiếu các mục trên. Bạn hãy tự kiểm tra các bước chứng minh còn lại.":"Bíp đối chiếu từ khóa. Bạn hãy kiểm tra lại cách lập luận với lời giải.";
  panel.append(note);
  root.replaceChildren(panel);
}

function elementCheck(state:string,title:string) {
  const row=document.createElement("div");
  row.dataset.check=state;
  const name=document.createElement("strong");
  name.textContent=title;
  row.append(name);
  return row;
}
