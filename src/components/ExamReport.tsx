import type { Mission } from "../lib/pythonMissions";
import { examScore, wrongRuns, type Attempt } from "../lib/examScore";
import "../styles/exam-report.css";
import "../styles/exam-reasons.css";

type Props = {
  missions: Mission[];
  level: "HSG" | "ICPC";
  attempts: Attempt[];
  elapsed: number;
};

const points = new Intl.NumberFormat("vi-VN", { maximumFractionDigits: 2 });
const time = (seconds: number) => [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, Math.floor(seconds % 60)]
  .map(value => String(value).padStart(2, "0")).join(":");

function tip(mission: Mission, best?: Attempt) {
  if (!best) return "Thử giải ví dụ trên giấy rồi viết phần đọc dữ liệu và in kết quả.";
  const issue = best.problem ?? "";
  if (/quá .*giây|thời gian|timeout/i.test(issue)) return "Ước lượng số lần lặp khi kích thước đầu vào tăng gấp đôi. Tìm phần tính toán có thể dùng lại.";
  if (/SyntaxError|IndentationError|TabError/.test(issue)) return "Kiểm tra thụt lề, dấu hai chấm và cặp ngoặc quanh dòng báo lỗi.";
  if (/EOFError|ValueError/.test(issue)) return "Đối chiếu số dòng, số phần tử và kiểu dữ liệu cần đọc với ví dụ trong đề.";
  if (/IndexError/.test(issue)) return "Thử dãy ngắn nhất hợp lệ. Kiểm tra chỉ số đầu và cuối của mỗi vòng lặp.";
  if (/giới hạn đầu ra/.test(issue)) return "Bỏ các lệnh in để dò lỗi và kiểm tra điều kiện dừng của vòng lặp.";
  if (mission.level==="ICPC" && best.passed >= mission.tests.length) return "Bạn đã qua các ca cơ sở. Hãy kiểm tra dữ liệu biên và ước lượng chi phí khi đầu vào lớn.";
  return mission.hint;
}

export function ExamReport({ missions, level, attempts, elapsed }: Props) {
  const score = examScore(level, missions.map(m => m.id), attempts);
  const hsg = level === "HSG";
  const topics = new Map<string, { solved: number; total: number }>();
  const rows = score.rows.map((row, index) => {
    const mission = missions[index];
    const group = topics.get(mission.topic) ?? { solved: 0, total: 0 };
    group.total++;
    if (row.solved) group.solved++;
    topics.set(mission.topic, group);
    const ratio = row.best?.total ? row.best.passed / row.best.total : 0;
    const submissions = attempts.filter(a => a.id === row.id).sort((a,b) => a.seconds - b.seconds);
    const beforeSuccess = row.best && row.solved ? wrongRuns(submissions,row.best) : 0;
    return { ...row, mission, ratio, submissions, beforeSuccess, letter: String.fromCharCode(65 + index) };
  });
  const focus = rows.filter(row => !row.solved)
    .sort((a, b) => b.ratio - a.ratio || b.tries - a.tries)[0];
  return <section className="exam-report" aria-label="Phân tích bài thi">
    <header>
      <h2>Kết quả thi thử {level}</h2>
      <dl>
        <div><dt>{hsg ? "Điểm" : "Bài đã giải"}</dt>
          <dd>{hsg ? points.format(score.points) + "/100" : score.solved + "/" + missions.length}</dd></div>
        <div><dt>{hsg ? "Bài trọn điểm" : "Thời gian phạt"}</dt>
          <dd>{hsg ? score.solved + "/" + missions.length : score.penalty + " phút"}</dd></div>
        <div><dt>Thời gian làm bài</dt><dd>{time(elapsed)}</dd></div>
        <div><dt>Lượt nộp</dt><dd>{attempts.length}</dd></div>
      </dl>
      <p>{hsg
        ? "Mỗi bài có trọng số như nhau. Điểm tính theo tỉ lệ ca đúng ở lượt tốt nhất của từng bài. Tổng điểm được làm tròn sau khi cộng."
        : "Mỗi bài đã giải tính số phút đến lần đúng đầu tiên cộng 20 phút cho mỗi lần sai trước đó. Bài chưa giải và lỗi cú pháp không cộng phạt."}</p>
    </header>
    <div className="er-insights">
      <div>
        <h3>Số bài đã giải theo chuyên đề</h3>
        {[...topics].map(([topic, group]) => <div className="er-topic" key={topic}>
          <span>{topic}</span>
          <progress aria-label={topic} max={group.total} value={group.solved}/>
          <b>{group.solved}/{group.total}</b>
        </div>)}
      </div>
      <div className="er-coach">
        {focus ? <>
          <h3>Bíp gợi ý ôn bài {focus.letter} · {focus.mission.name}</h3>
          <p>{tip(focus.mission, focus.best)}</p>
          <a href={"/luyen-python/?bai=" + focus.id + "&tu-viet=1"}>Thử lại trong phòng luyện →</a>
        </> : <>
          <h3>Trọn bộ rồi!</h3>
          <p>Thử giải thích vì sao thuật toán của em đúng và ước lượng thời gian, bộ nhớ cần dùng cho bài khó nhất.</p>
        </>}
      </div>
    </div>
    <h3>Chi tiết từng bài</h3>
    <div className="er-grid">
      {rows.map(row => <div key={row.id} className="er-item">
        <span>{row.mission.topic}</span>
        <h4>{row.letter} · {row.mission.name}</h4>
        <strong data-solved={row.solved}>{row.solved ? "✓ Đã giải" : row.tries ? "Chưa đạt" : "Chưa nộp"}
          {hsg && " · " + points.format(row.points) + " điểm"}</strong>
        {row.best && <p>Tốt nhất · {row.best.passed}/{row.best.total} ca đúng ở mốc {time(row.best.seconds)}</p>}
        {!row.solved&&<div className="exam-reason">
          <strong>{row.best ? (row.best.total-row.best.passed)+" ca chưa đạt" : "Chưa có lượt nộp được chấm"}</strong>
          <span>{hsg ? "Điểm tối đa của bài · "+points.format(100/missions.length) : "Cần qua toàn bộ ca để được tính một bài giải."}</span>
          {row.best?.problem&&<small>{row.best.problem}</small>}
          {row!==focus&&<span>{tip(row.mission,row.best)}</span>}
        </div>}
        {!hsg && row.solved && row.best && <p>Phạt {Math.floor(row.best.seconds / 60)} phút làm bài + {20 * row.beforeSuccess} phút do nộp sai.</p>}
        {row.tries > 0 && <details>
          <summary>{row.tries} lượt nộp</summary>
          <ol>{row.submissions.map((a, i) => <li key={i}>
            {time(a.seconds)} · {a.passed}/{a.total} · {a.problem || (a.passed === a.total ? "Đúng" : "Chưa đạt")}
          </li>)}</ol>
        </details>}
        <div className="er-links">
          <a aria-label={"Luyện lại " + row.mission.name} href={"/luyen-python/?bai=" + row.id + "&tu-viet=1"}>Luyện lại</a>
          <a aria-label={"Ôn kiến thức cho " + row.mission.name} href={"/bai-hoc/" + row.mission.lesson + "/"}>Ôn kiến thức</a>
        </div>
      </div>)}
    </div>
  </section>;
}
