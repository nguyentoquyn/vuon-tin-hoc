import type {Pin} from "./readingPins.ts";
import {limit,type Card} from "./recallDeck.ts";
import {scheduleAfter} from "./recallSchedule.ts";

// Copy the learner's chosen text. Editing or removing the note later must
// not rewrite a card they have already reviewed.
export function pinCard(pin:Pin,question:string,answer:string):Card {
  const slug=/^\/bai-hoc\/([a-z0-9-]{1,240})\/$/.exec(pin.path)?.[1];
  const origin=pin.id===undefined?pin.section:"vt-mark-"+pin.id;
  if(!slug || !pin.title?.trim() || pin.title.length>4000 || !origin?.trim() ||
    origin.length>1000 || /[\s#\uD800-\uDFFF]/u.test(origin) ||
    (pin.id!==undefined && !/^[a-z0-9-]{1,64}$/.test(pin.id)))
    throw new Error("Không xác định được vị trí trong bài học. Hãy ghim lại đoạn này.");
  if(!question.trim() || !answer.trim())
    throw new Error("Hãy điền cả câu hỏi và lời giải.");
  if(question.length>4000 || answer.length>4000)
    throw new Error("Mỗi mặt thẻ chỉ chứa tối đa 4.000 ký tự.");
  return {
    source:"lesson",slug,title:pin.title,origin,topic:pin.label.trim().slice(0,160),
    question:question.trim(),answer:answer.trim()
  };
}

export function addPinCard(rows:Card[],card:Card,today:number):Card[] {
  const lesson=rows.filter(item=>(item.source??"lesson")==="lesson" && item.slug===card.slug);
  if(lesson.some(item=>item.origin===card.origin))
    throw new Error("Mục này đã có thẻ trong Sổ câu hay quên.");
  if(lesson.some(item=>item.question.trim()===card.question))
    throw new Error("Bài học này đã có thẻ cùng câu hỏi. Hãy đổi câu hỏi.");
  if(rows.length>=limit)
    throw new Error("Sổ đã đủ "+limit+" thẻ. Hãy gỡ một thẻ trước khi thêm.");
  // Start due today without a manual review or an assignment to a running session.
  return [...rows,{...card,schedule:scheduleAfter(undefined,"miss",today)}];
}
