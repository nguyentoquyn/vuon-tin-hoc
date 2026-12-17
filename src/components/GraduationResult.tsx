import { useState } from "react";
import { branches, runName, grade, numberOf, offset, questions, topics, type Paper, type Run, type Topic } from "../lib/graduation.ts";
import "../styles/graduation-result.css";
import "../styles/exam-reasons.css";

const points = (value: number) => (value / 100).toFixed(2).replace(".", ",");
const truth = (value: number) => value ? "Đúng" : "Sai";

export default function GraduationResult({ run, paper, back, train }: {train:(topic:Topic)=>void;run: Run; paper: Paper; back: () => void}) {
  const report = grade(paper, run);
  const drill=run.id==="topic";
  const correct=report.skills.reduce((s,r)=>s+r.correct,0);
  const bank = questions(paper, run.branch);
  const missed = report.results.filter(r => r.correct < r.keys.length);
  const [all, setAll] = useState(!missed.length);
  const [filter, setFilter] = useState<Topic|null>(null);
  const [flagged,showFlags]=useState(false);
  const flags=report.results.filter(r=>run.flags.includes(r.index)&&(!filter||filter===r.topic));
  const visible = flagged ? flags : (all ? report.results : missed).filter(r=>!filter||filter===r.topic);
  function select(topic:Topic){
    showFlags(false);
    setFilter(topic);
    setAll(!missed.some(r=>r.topic===topic));
    requestAnimationFrame(()=>document.getElementById("gr-review")?.focus());
  }
  const weakest = report.skills.filter(s=>s.correct+s.blank<s.total).sort((a,b)=>a.correct*(b.total-b.blank)-b.correct*(a.total-a.blank))[0];
  const seconds = Math.floor(((run.end ?? run.start) - run.start) / 1000);
  return <div className="grad-result">
    <div className="gr-summary">
      <section className="g-card gr-score">
        <h2>{drill?paper.title:runName(run)} · {branches[run.branch]}</h2>
        {run.timed && seconds>=3000 && <p>Đã tự nộp khi hết giờ.</p>}
        <div className="gr-ring">
          <svg aria-hidden="true" viewBox="0 0 120 120" fill="none" strokeWidth="8">
            <circle cx="60" cy="60" r="54" stroke="var(--line)" />
            <circle cx="60" cy="60" r="54" stroke="var(--accent)" pathLength="1000"
              transform="rotate(-90 60 60)" strokeDasharray={(drill?1000*correct/run.answers.length:report.total) + " 1000"} />
          </svg>
          <div><strong>{drill?correct:points(report.total)}</strong> / {drill?run.answers.length+" ý":10}</div>
        </div>
        <dl>
          {!drill&&<><div><dt>Chọn đáp án</dt><dd>{points(report.mc)} / 6</dd></div>
          <div><dt>Đúng sai</dt><dd>{points(report.tf)} / 4</dd></div></>}
          <div><dt>Bỏ trống</dt><dd>{report.blank} / {run.answers.length} ý</dd></div>
          <div><dt>Thời gian</dt><dd>{Math.floor(seconds / 60)} phút {seconds % 60} giây</dd></div>
        </dl>
      </section>
      <section className="g-card gr-skills">
        <h2>Số ý đúng theo chủ đề</h2>
        {report.skills.map(({topic, correct, total, blank}) =>
          <button className="gr-topic" key={topic} aria-pressed={topic===filter} onClick={()=>select(topic)}>
            <span>{topics[topic][0]} ↘</span><b>{correct}/{total}</b>
            <progress aria-hidden="true" max={total} value={correct} />
            {blank>0&&<small>{blank} ý trống</small>}
          </button>)}
        <p>{!missed.length ? "Bíp chúc mừng bạn đã làm đúng toàn bộ đề!" :
          report.blank===run.answers.length ? "Chưa có câu trả lời để đánh giá." : !weakest ? "Các ý đã trả lời đều đúng. Hãy luyện thêm những câu bỏ trống." :
          <>Bíp gợi ý ôn trước · <a href={"/thu-vien/?q=" + encodeURIComponent(topics[weakest.topic][1])}>
            {topics[weakest.topic][0]} ↗</a></>}</p>
        {weakest&&<button className="primary" onClick={()=>train(weakest.topic)}>Luyện {topics[weakest.topic][0]} →</button>}
      </section>
    </div>
    <div className="g-row">
      <h2 id="gr-review" tabIndex={-1}>Xem lại bài{filter&&" · "+topics[filter][0]}</h2>
      {filter&&<button onClick={()=>setFilter(null)}>Bỏ lọc chủ đề ×</button>}
      <button type="button" onClick={back}>Về kho đề</button>
    </div>
    <div className="g-row" role="group" aria-label="Lọc câu hỏi">
      <button type="button" className={!flagged&&!all ? "primary" : ""} aria-pressed={!flagged&&!all}
        onClick={() => {showFlags(false);setAll(false)}}>Sai hoặc thiếu ({missed.filter(r=>!filter||filter===r.topic).length})</button>
      <button type="button" className={!flagged&&all ? "primary" : ""} aria-pressed={!flagged&&all}
        onClick={() => {showFlags(false);setAll(true)}}>Tất cả ({report.results.filter(r=>!filter||filter===r.topic).length})</button>
      {flags.length>0&&<button type="button" className={flagged?"primary":""} aria-pressed={flagged}
        onClick={()=>showFlags(true)}>⚑ Đã đánh dấu ({flags.length})</button>}
    </div>
    {!visible.length && <p>Không có câu sai hoặc bỏ trống.</p>}
    {visible.map(({index, topic, keys, correct: right, blank, points: score}) => {
      const q = bank[index];
      const answer = run.answers[offset(index,run)];
      return <article key={index} className="g-card gr-question">
        <div className="g-row">
          <h3>Câu {numberOf(index, run.branch,run)}</h3>
          <span>{topics[topic][0]}</span>
          <b>{drill?right+"/"+keys.length+" ý đúng":points(score)+" / "+(keys.length===1?"0,25":"1")+" điểm"}</b>
        </div>
        {run.flags.includes(index)&&<small>⚑ Đã đánh dấu khi làm bài</small>}
        {right<keys.length&&<div className="exam-reason">
          <strong>{drill?"Cần ôn thêm": "Thiếu "+points((keys.length===1?25:100)-score)+" điểm"}</strong>
          <span>{[keys.length>1&&right+" ý đúng",keys.length-right-blank>0&&(keys.length-right-blank)+" ý sai",blank>0&&blank+" ý bỏ trống"].filter(Boolean).join(" · ")}</span>
          {keys.length>1&&!drill&&<small>Đúng 1, 2, 3 hoặc 4 ý lần lượt được 0,10 · 0,25 · 0,50 · 1 điểm.</small>}
          <a href={"/thu-vien/?q="+encodeURIComponent(topics[topic][1])}>Ôn {topics[topic][0]} →</a>
        </div>}
        <p>{q.ask}</p>
        {"options" in q ? <>
          <ol type="A">
            {q.options.map((option, i) =>
              <li key={i} className={i === q.answer ? "gr-ok" : i === answer ? "gr-no" : ""}>
                {option}{i === answer && <strong> · Bạn chọn</strong>}{i === q.answer && <strong> · Đáp án</strong>}
              </li>)}
          </ol>
          {answer === null && <b className="gr-no">Bỏ trống</b>}
          <p className="gr-why">{q.why}</p>
        </> : q.items.map((item, i) => {
          const chosen = run.answers[offset(index,run) + i];
          return <div className="gr-item" key={i}>
            <p><strong>{"abcd"[i]}) </strong>{item.text}</p>
            <b className={chosen === keys[i] ? "gr-ok" : "gr-no"}>
              {chosen === null ? "Bỏ trống" : "Bạn chọn " + truth(chosen)} · Đáp án {truth(keys[i])}
            </b>
            <p className="gr-why">{item.why}</p>
          </div>;
        })}
      </article>;
    })}
    {visible.length > 0 && <div className="g-row">
      <button type="button" onClick={back}>Về kho đề</button>
    </div>}
  </div>;
}
