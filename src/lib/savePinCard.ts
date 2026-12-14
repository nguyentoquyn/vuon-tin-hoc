import {dayIndex} from "./lessonSchedule";
import {pinCard,addPinCard} from "./pinCards";
import {decodeCards,recallKey} from "./recallDeck";
import type {Pin} from "./readingPins";

export function savePinCard(pin:Pin,question:string,answer:string) {
  const card=pinCard(pin,question,answer);
  let rows;
  try {
    const raw=localStorage.getItem(recallKey);
    rows=decodeCards(raw);
    const stored=JSON.parse(raw??"[]");
    if(!Array.isArray(stored) || rows.length!==stored.length)throw new Error();
  } catch {
    throw new Error("Không đọc được sổ hiện tại. Bíp giữ nguyên dữ liệu trên máy.");
  }
  const next=addPinCard(rows,card,dayIndex(new Date()));
  try {
    localStorage.setItem(recallKey,JSON.stringify(next));
  } catch {
    throw new Error("Chưa lưu được thẻ. Hãy kiểm tra dung lượng và quyền lưu của trình duyệt.");
  }
  window.dispatchEvent(new Event("vt-pin-cards-change"));
}
