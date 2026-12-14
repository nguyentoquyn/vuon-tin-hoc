import type {ExamPaper} from "./examPapers.ts";
import {examScore,type Attempt} from "./examScore.ts";
import type {Mission} from "./pythonMissions.ts";
import {pythonCard} from "./pythonRecall.ts";
import type {Card} from "./recallDeck.ts";

type Session = {
  paper:string;
  start:number;
  end?:number;
  queue:unknown[];
  attempts:Attempt[];
};

// A history entry means the report was already published. Reopening it must
// neither restore dismissed cards nor erase mistakes from a more recent run.
export function examRecall(
  run:Session, history:Pick<Session,"start">[], paper:ExamPaper, missions:Mission[]
) {
  if(run.paper!==paper.id || !run.end || run.queue.length || history.some(r=>r.start===run.start))
    return [];
  const changes:{card:Card;action:"miss"|"remember"}[]=[];
  const source=paper.level==="HSG"?"hsg":"icpc";
  for(const row of examScore(paper.level,paper.ids,run.attempts).rows) {
    if(!row.best) continue;
    const mission=missions.find(m=>m.id===row.id);
    if(!mission) continue;
    changes.push({
      card:pythonCard(mission,row.solved?"":row.best.problem || "Sai kết quả",source,paper.id),
      action:row.solved?"remember":"miss"
    });
  }
  return changes;
}
