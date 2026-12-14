import type {Card} from "./recallDeck.ts";
import {weeklyReport, type TopicReport} from "./weeklyReport.ts";
import "../styles/weekly-report.css";

function element<K extends keyof HTMLElementTagNameMap>(tag:K,text="") {
  const node=document.createElement(tag);
  node.textContent=text;
  return node;
}

function rate(label:string,remembered:number,total:number) {
  const row=element("div");
  row.className="report-rate";
  row.append(element("span",label));
  if(!total) {
    row.append(element("span","Chưa có dữ liệu"));
    return row;
  }
  const bar=element("progress");
  bar.max=total;
  bar.value=remembered;
  bar.setAttribute("aria-hidden","true");
  row.append(element("b",remembered+"/"+total+" · "+Math.round(remembered/total*100)+"%"),bar);
  return row;
}

function comparison(row:TopicReport) {
  const {topic,remembered,missed,previousRemembered,previousMissed}=row;
  const total=remembered+missed;
  const before=previousRemembered+previousMissed;
  const card=element("div");
  card.dataset.reportTopic=topic;
  card.append(element("strong",topic));
  if(before) {
    const delta=Math.round(remembered/total*100)-Math.round(previousRemembered/before*100);
    const trend=element("span",delta===0?"Tỷ lệ ổn định":
      (delta>0?"Tăng ":"Giảm ")+Math.abs(delta)+" điểm phần trăm");
    trend.dataset.trend=delta===0?"same":delta>0?"up":"down";
    card.append(trend);
  }
  card.append(rate("Tuần qua",remembered,total),rate("Tuần trước đó",previousRemembered,before));
  return card;
}

export function renderWeeklyReport(root:HTMLElement,cards:Card[],today:number) {
  const {start,end,topics,activeDays}=weeklyReport(cards,today);
  const format=new Intl.DateTimeFormat("vi-VN",{day:"numeric",month:"numeric",timeZone:"UTC"});
  const report=element("details");
  report.dataset.weeklyReport=String(start);
  report.open=!!root.querySelector('details[open][data-weekly-report="'+start+'"]');
  const title=element("summary","Bíp tổng kết tuần "+format.format(start*86400000)+" – "+format.format(end*86400000));
  const remembered=topics.reduce((n,t)=>n+t.remembered,0);
  const total=topics.reduce((n,t)=>n+t.missed,remembered);
  title.append(element("span",total
    ? activeDays+"/7 ngày ôn · "+remembered+"/"+total+" lượt chọn “Đã nhớ”"
    : "Chưa có lượt ôn"));
  const tip=element("div");
  tip.dataset.reportTip="";
  report.append(title,tip);
  const first=topics[0];
  if(!first) {
    tip.textContent="Lật thẻ rồi chọn “Đã nhớ” hoặc “Chưa nhớ”. Mỗi thứ Hai, Bíp sẽ tổng kết tuần vừa qua cho bạn.";
  } else {
    tip.append(first.missed?"Bạn chọn “Chưa nhớ” "+first.missed+" lượt ở phần ":"Bạn đã nhớ hết các thẻ vừa ôn. Thử lấy ví dụ mới về ",
      element("b",first.topic),first.missed?". Lần tới, hãy tự giải thích từng bước trước khi lật thẻ.": " để kiểm tra mình nhé!");
    const grid=element("div");
    grid.className="report-grid";
    grid.append(...topics.map(comparison));
    report.append(grid,element("small","Tỷ lệ “Đã nhớ” dựa trên các thẻ còn trong sổ. Mỗi ngày chỉ tính lựa chọn cuối cùng của từng thẻ."));
  }
  root.replaceChildren(report);
}
