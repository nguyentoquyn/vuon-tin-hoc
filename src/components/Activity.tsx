import { useEffect, useId, useRef, useState } from "react";
import type { ReactNode } from "react";
import {
  createBranchTrace,
  createLoopTrace,
  createSearchTrace,
  createSequenceTrace,
  isSimulationSlug,
  SEARCH_DATASETS,
} from "../lib/activity.ts";
import type { SearchDataset, SearchMethod, SearchState, SequenceOrder, SimulationSlug, Trace, TraceFrame, Variables } from "../lib/activity.ts";
import { DEBUG_ROUNDS, isCorrectOrder, moveInstruction, ORDER_ROUNDS } from "../lib/activityGames.ts";
import type { ChoiceQuestion, OrderRound } from "../lib/activityGames.ts";
import type { ActivityKind } from "../lib/resourceContract.ts";
import SearchPredictionGame from "./SearchPredictionGame";
import "./activity.css";

function CodeListing({ code, line, caption = "Mã Python" }: {
  code: readonly string[];
  line?: number | null;
  caption?: string;
}) {
  return (
    <div className="activity__code">
      <div className="activity__code-label">{caption}</div>
      <div className="activity__code-scroll" tabIndex={0} role="region" aria-label={caption}>
        <ol>
          {code.map((command, index) => (
            <li key={index} aria-current={index + 1 === line ? "step" : undefined}>
              <span className="activity__line-number" aria-hidden="true">{index + 1}</span>
              <code>{command}</code>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

function VariableList({ variables }: { variables: Variables }) {
  const entries = Object.entries(variables);
  if (!entries.length) return <p className="activity__muted">Chưa có biến.</p>;

  return (
    <dl className="activity__variables">
      {entries.map(([name, value]) => (
        <div key={name}>
          <dt><code>{name}</code></dt>
          <dd><code>{value}</code></dd>
        </div>
      ))}
    </dl>
  );
}

function SearchArray({ state }: { state: SearchState }) {
  let range = `Xét từ chỉ số ${state.low} đến ${state.high}`;
  if (state.phase === "blocked") range = "Chưa chạy";
  else if (state.phase === "found") range = `Tìm thấy ở chỉ số ${state.found}`;
  else if (state.low > state.high) range = "Khoảng tìm đã rỗng";

  return (
    <div className="activity__array">
      <div className="activity__array-heading">
        <strong>Dãy số</strong>
        <div className="activity__array-stats">
          {state.target !== null && <span>Số cần tìm <strong>{state.target}</strong></span>}
          <span>Đã so sánh <strong>{state.checked.length}</strong> ô</span>
        </div>
      </div>
      <p className="activity__array-range">{range}</p>
      {state.values.length === 0 ? (
        <p className="activity__empty-array">Dãy rỗng. Không có ô nào để xét.</p>
      ) : (
        <ol aria-label="Dãy số theo thứ tự chỉ số" role="list">
          {state.values.map((value, index) => {
            const current = index === state.current;
            const found = index === state.found;
            const outside = index < state.low || index > state.high;
            const checked = state.checked.includes(index);
            const status = found ? "Tìm thấy" : current ? "Đang xét" : checked ? "Đã xét" : outside ? "Đã loại" : "";

            return (
              <li
                key={index}
                aria-current={current ? "true" : undefined}
                data-current={current || undefined}
                data-found={found || undefined}
                data-outside={outside || undefined}
              >
                <span className="activity__array-index">
                  <span className="activity__sr-only">Chỉ số </span>{index}
                </span>
                <code>{value}</code>
                {status && <span className="activity__array-mark">{status}</span>}
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}

const FRAME_DURATION_MS = 1050;

function SimulationDiagram({ slug, frame, previous, loops }: {
  slug: SimulationSlug;
  frame: TraceFrame;
  previous: TraceFrame | undefined;
  loops: number;
}) {
  if (frame.search) return <SearchArray state={frame.search} />;

  if (slug === "thu-tu-lenh") {
    const score = frame.variables.diem;
    const before = previous?.variables.diem;
    return (
      <div className="activity__diagram">
        <strong>Điểm hiện tại</strong>
        {score === undefined ? <p className="activity__muted">Chưa gán điểm.</p> : (
          <p className="activity__value">
            {before !== undefined && before !== score && (
              <><span className="activity__sr-only">Điểm trước đó </span><code>{before}</code> <span aria-hidden="true">→</span>{" "}</>
            )}
            <code>{score}</code>
          </p>
        )}
      </div>
    );
  }

  if (slug === "re-nhanh") {
    return (
      <div className="activity__diagram">
        <strong>Điều kiện <code>diem &gt;= 5</code></strong>
        <ul className="activity__paths" aria-label="Hai nhánh" role="list">
          <li data-active={frame.branch === "if" || undefined}>
            <strong>Đúng · Đạt</strong>
            {frame.branch === "if" && <span>Nhánh được chọn</span>}
          </li>
          <li data-active={frame.branch === "else" || undefined}>
            <strong>Sai · Thử lại</strong>
            {frame.branch === "else" && <span>Nhánh được chọn</span>}
          </li>
        </ul>
      </div>
    );
  }

  const completed = frame.completedLoops ?? 0;
  const total = frame.variables.tong;
  return (
    <div className="activity__diagram">
      <div className="activity__array-heading">
        <strong>Đã cộng {completed}/{loops} số</strong>
        {total !== undefined && <span>Tổng tạm <strong>{total}</strong></span>}
      </div>
      {loops === 0 ? <p>Không có số để cộng.</p> : (
        <ol className="activity__terms" aria-label="Các số sẽ cộng" role="list">
          {Array.from({ length: loops }, (_, index) => {
            const value = index + 1;
            const done = value <= completed;
            const current = !done && value === frame.variables.so;
            return (
              <li key={value} data-active={current || undefined} data-done={done || undefined}>
                <strong>{value}</strong>
                <span>{done ? "Đã cộng" : current ? "Đang lấy" : "Chờ"}</span>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}

function SimulationRunner({ trace, slug, loops }: { trace: Trace; slug: SimulationSlug; loops: number }) {
  const [index, setIndex] = useState(0);
  const [playback, setPlayback] = useState<"idle" | "playing" | "paused">("idle");
  const playing = playback === "playing";
  const lastIndex = trace.frames.length - 1;
  const blocked = lastIndex === 0;
  const frame = trace.frames[index];

  useEffect(() => {
    if (!playing || index >= lastIndex) return;

    const timer = window.setTimeout(() => {
      const nextIndex = index + 1;
      setIndex(nextIndex);
      if (nextIndex === lastIndex) setPlayback("idle");
    }, FRAME_DURATION_MS);

    function pauseOnExit() {
      window.clearTimeout(timer);
      setPlayback("paused");
    }
    window.addEventListener("pagehide", pauseOnExit);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("pagehide", pauseOnExit);
    };
  }, [playing, index, lastIndex]);

  function goTo(nextIndex: number) {
    setPlayback("idle");
    setIndex(nextIndex);
  }

  function togglePlaying() {
    if (playing) {
      setPlayback("paused");
      return;
    }
    if (index === lastIndex) setIndex(0);
    setPlayback("playing");
  }

  const progress = blocked ? "Chờ dữ liệu" : `Bước ${index} / ${lastIndex}`;
  let playLabel = "Chạy tự động";
  if (playing) playLabel = "Tạm dừng";
  else if (playback === "paused") playLabel = "Tiếp tục";
  else if (!blocked && index === lastIndex) playLabel = "Chạy lại";
  const codeDetails = (
    <div className="activity__execution">
      <CodeListing code={trace.code} line={frame.line} />
      <div className="activity__readout">
        <h3>Giá trị biến</h3>
        <VariableList variables={frame.variables} />
      </div>
    </div>
  );

  return (
    <>
      <SimulationDiagram slug={slug} frame={frame} previous={trace.frames[index - 1]} loops={loops} />
      <div className="activity__player">
        <div className="activity__timeline">
          <strong>{progress}</strong>
          <progress aria-label="Tiến độ mô phỏng" max={Math.max(lastIndex, 1)} value={index} />
        </div>
        <div className="activity__buttons" role="group" aria-label="Điều khiển mô phỏng">
          <button type="button" onClick={() => goTo(index - 1)} disabled={index === 0}>
            <span aria-hidden="true">←</span> Bước trước
          </button>
          <button
            type="button"
            className="activity__primary"
            onClick={() => goTo(index + 1)}
            disabled={index === lastIndex}
          >
            Bước tiếp <span aria-hidden="true">→</span>
          </button>
          <button type="button" onClick={togglePlaying} disabled={blocked}>
            {playLabel}
          </button>
          <button type="button" onClick={() => goTo(0)} disabled={playback === "idle" && index === 0}>
            Đặt lại
          </button>
        </div>
      </div>
      <div className="activity__step" data-phase={frame.search?.phase}>
        <h3>{frame.title}</h3>
        <p>{frame.explanation}</p>
        {frame.output !== undefined && (
          <div className="activity__result">
            <span>{frame.search ? "Giá trị trả về" : "Kết quả in ra"}</span>
            <output className="activity__output" aria-live="off">{frame.output}</output>
          </div>
        )}
      </div>
      <div className="activity__sr-only" role="status">
        {!playing && `${progress}. ${frame.title}. ${frame.explanation}`}
      </div>
      {frame.search ? (
        <details className="activity__code-details">
          <summary>Mã Python và giá trị biến</summary>
          {codeDetails}
        </details>
      ) : codeDetails}
    </>
  );
}

const SIMULATION_PROMPTS: Record<SimulationSlug, string> = {
  "thu-tu-lenh": "Dự đoán điểm cuối nếu nhân trước rồi cộng. Đổi thứ tự lệnh để kiểm tra.",
  "re-nhanh": "Thử điểm 4 và 5. Quan sát nhánh được chọn ngay khi điều kiện được kiểm tra.",
  "vong-lap": "Thử 4 lượt rồi 0 lượt. Đếm số đã cộng và so sánh tổng cuối.",
  "tim-kiem": "Tìm số 25 trên dãy tăng dần bằng cả hai thuật toán. So sánh số ô đã xét và chỉ số trả về.",
};

function Simulation({ slug }: { slug: SimulationSlug }) {
  const settingsId = useId();
  const [order, setOrder] = useState<SequenceOrder>("add-first");
  const [score, setScore] = useState(7);
  const [loops, setLoops] = useState(4);
  const [dataset, setDataset] = useState<SearchDataset>("sorted");
  const [method, setMethod] = useState<SearchMethod>("linear");
  const [targetInput, setTargetInput] = useState("25");
  const enteredNumber = Number(targetInput);
  const target = targetInput.trim() !== "" && Number.isSafeInteger(enteredNumber) ? enteredNumber : null;
  let trace: Trace;
  let settings: ReactNode;
  let runKey: string = slug;

  switch (slug) {
    case "re-nhanh":
      trace = createBranchTrace(score);
      runKey = `${slug}-${score}`;
      settings = (
        <label className="activity__range">
          <span>Điểm đầu vào <strong>{score}</strong></span>
          <input type="range" min={0} max={10} value={score} onChange={(e) => setScore(e.currentTarget.valueAsNumber)} />
        </label>
      );
      break;
    case "vong-lap":
      trace = createLoopTrace(loops);
      runKey = `${slug}-${loops}`;
      settings = (
        <label className="activity__range">
          <span>Số lượt lặp <strong>{loops}</strong></span>
          <input type="range" min={0} max={6} value={loops} onChange={(e) => setLoops(e.currentTarget.valueAsNumber)} />
        </label>
      );
      break;
    case "tim-kiem":
      trace = createSearchTrace(SEARCH_DATASETS[dataset], target, method);
      runKey = `${slug}-${dataset}-${method}-${target}`;
      settings = (
        <>
          <div>
            <label htmlFor={`${settingsId}-method`}>Thuật toán</label>
            <select
              id={`${settingsId}-method`}
              value={method}
              onChange={(e) => setMethod(e.currentTarget.value === "binary" ? "binary" : "linear")}
            >
              <option value="linear">Tìm kiếm tuần tự</option>
              <option value="binary">Tìm kiếm nhị phân</option>
            </select>
          </div>
          <div>
            <label htmlFor={`${settingsId}-dataset`}>Dãy số</label>
            <select
              id={`${settingsId}-dataset`}
              value={dataset}
              onChange={(e) => setDataset(e.currentTarget.value as SearchDataset)}
            >
              <option value="sorted">Tăng dần</option>
              <option value="unsorted">Xáo trộn</option>
              <option value="empty">Dãy rỗng</option>
            </select>
          </div>
          <div>
            <label htmlFor={`${settingsId}-target`}>Số muốn tìm</label>
            <input
              id={`${settingsId}-target`}
              type="number"
              step={1}
              value={targetInput}
              aria-invalid={target === null || undefined}
              onChange={(e) => setTargetInput(e.currentTarget.value)}
            />
          </div>
        </>
      );
      break;
    case "thu-tu-lenh":
      trace = createSequenceTrace(order);
      runKey = `${slug}-${order}`;
      settings = (
        <label>
          Thứ tự lệnh
          <select value={order} onChange={(event) =>
            setOrder(event.currentTarget.value === "multiply-first" ? "multiply-first" : "add-first")
          }>
            <option value="add-first">Cộng 3, rồi nhân 2</option>
            <option value="multiply-first">Nhân 2, rồi cộng 3</option>
          </select>
        </label>
      );
      break;
  }

  return (
    <section className="activity activity--simulation" aria-label="Mô phỏng tương tác">
      <p className="activity__guide">
        {SIMULATION_PROMPTS[slug]}{" "}
        Bấm <strong>Bước tiếp</strong> để quan sát từng bước hoặc <strong>Chạy tự động</strong> để xem liền mạch.
      </p>
      {settings && (
        <div className={slug === "tim-kiem" ? "activity__settings activity__settings--search" : "activity__settings"}>
          {settings}
        </div>
      )}
      <SimulationRunner key={runKey} trace={trace} slug={slug} loops={loops} />
    </section>
  );
}

function GameHeading({ index, total, title, prompt, focus }: {
  index: number;
  total: number;
  title: string;
  prompt: string;
  focus: boolean;
}) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (focus) heading.current?.focus();
  }, [focus]);

  return (
    <header className="activity__game-heading">
      <p className="activity__round">Câu {index + 1} / {total}</p>
      <h2 ref={heading} tabIndex={-1}>{title}</h2>
      <p>{prompt}</p>
    </header>
  );
}

function GameSummary({ message, onReplay }: { message: string; onReplay: () => void }) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    heading.current?.focus();
  }, []);

  return (
    <div className="activity__summary">
      <h2 tabIndex={-1} ref={heading}>Kết quả</h2>
      <p>{message}</p>
      <button type="button" className="activity__primary" onClick={onReplay}>Chơi lại</button>
    </div>
  );
}

function Feedback({ correct, children }: { correct: boolean; children: ReactNode }) {
  return (
    <div className="activity__feedback" data-correct={correct}>
      <strong>{correct ? "Chính xác!" : "Chưa chính xác."}</strong>
      <div>{children}</div>
    </div>
  );
}

function OrderRoundView({ round, onAdvance, last }: {
  round: OrderRound;
  onAdvance: () => void;
  last: boolean;
}) {
  const [order, setOrder] = useState(round.initialOrder);
  const [correct, setCorrect] = useState<boolean | null>(null);
  const [dragged, setDragged] = useState<number | null>(null);
  const [dropTarget, setDropTarget] = useState<number | null>(null);
  const [announcement, setAnnouncement] = useState("");
  const passed = correct === true;
  const advanceButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (passed) advanceButton.current?.focus();
  }, [passed]);

  function move(from: number, to: number) {
    if (passed) return;
    const nextOrder = moveInstruction(order, from, to);
    if (order === nextOrder) return;

    setOrder(nextOrder);
    setCorrect(null);
    setAnnouncement(`Đã chuyển dòng lệnh từ vị trí ${from + 1} đến vị trí ${to + 1}.`);
  }

  function stopDragging() {
    setDragged(null);
    setDropTarget(null);
  }

  return (
    <>
      <p className="activity__muted">Kéo thả hoặc dùng nút mũi tên để đổi vị trí các dòng.</p>
      <ol className="activity__order" aria-label="Thứ tự hiện tại">
        {order.map((line, position) => (
          <li
            key={line}
            draggable={!passed}
            data-dragging={dragged === line || undefined}
            data-drop={dropTarget === line || undefined}
            onDragStart={(event) => {
              if (passed) return;
              event.dataTransfer.effectAllowed = "move";
              event.dataTransfer.setData("text/plain", round.code[line]);
              setDragged(line);
            }}
            onDragOver={(event) => {
              if (dragged === null || dragged === line) return;
              event.preventDefault();
              event.dataTransfer.dropEffect = "move";
              setDropTarget(line);
            }}
            onDrop={(event) => {
              if (dragged === null) return;
              event.preventDefault();
              move(order.indexOf(dragged), position);
              stopDragging();
            }}
            onDragEnd={stopDragging}
          >
            <span className="activity__order-index" aria-hidden="true">{position + 1}</span>
            <code>{round.code[line]}</code>
            <div className="activity__move">
              <button
                type="button"
                aria-label={`Đưa dòng “${round.code[line]}” lên`}
                aria-disabled={passed || position === 0}
                tabIndex={passed || position === 0 ? -1 : undefined}
                onClick={() => move(position, position - 1)}
              >↑</button>
              <button
                type="button"
                aria-label={`Đưa dòng “${round.code[line]}” xuống`}
                aria-disabled={passed || position === order.length - 1}
                tabIndex={passed || position === order.length - 1 ? -1 : undefined}
                onClick={() => move(position, position + 1)}
              >↓</button>
            </div>
          </li>
        ))}
      </ol>
      <div aria-live="polite" className="activity__sr-only">{announcement}</div>
      <div aria-live="polite">
        {correct !== null && <Feedback correct={correct}>{correct ? round.explanation : round.hint}</Feedback>}
      </div>
      <div className="activity__buttons">
        {passed ? (
          <button ref={advanceButton} type="button" className="activity__primary" onClick={onAdvance}>
            {last ? "Xem kết quả" : "Câu tiếp theo"}
          </button>
        ) : (
          <>
            <button type="button" className="activity__primary" onClick={() => setCorrect(isCorrectOrder(order, round))}>
              Kiểm tra thứ tự
            </button>
            <button
              type="button"
              onClick={() => {
                setOrder(round.initialOrder);
                setCorrect(null);
                setAnnouncement("Đã đặt lại thứ tự ban đầu.");
              }}
            >
              Đặt lại
            </button>
          </>
        )}
      </div>
    </>
  );
}

function OrderGame() {
  const [index, setIndex] = useState(0);
  const [played, setPlayed] = useState(false);
  const round = ORDER_ROUNDS[index];

  return (
    <section className="activity activity__game" aria-label="Trò chơi xếp lệnh">
      {round ? (
        <>
          <GameHeading key={index} index={index} total={ORDER_ROUNDS.length} title={round.title} prompt={round.prompt} focus={played} />
          <OrderRoundView
            key={index}
            round={round}
            last={index === ORDER_ROUNDS.length - 1}
            onAdvance={() => {
              setPlayed(true);
              setIndex(index + 1);
            }}
          />
        </>
      ) : (
        <GameSummary message={`Bạn đã xếp đúng ${ORDER_ROUNDS.length} chương trình.`} onReplay={() => setIndex(0)} />
      )}
    </section>
  );
}

function ChoiceRound({ question, onCheck, onAdvance, last }: {
  question: ChoiceQuestion;
  onCheck: (correct: boolean) => void;
  onAdvance: () => void;
  last: boolean;
}) {
  const [selected, setSelected] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);
  const radioGroup = useId();
  const advanceButton = useRef<HTMLButtonElement>(null);
  const correct = selected === question.answer;

  useEffect(() => {
    if (checked) advanceButton.current?.focus();
  }, [checked]);

  return (
    <div className="activity__quiz">
      <div className="activity__quiz-code">
        <CodeListing
          code={question.code}
          line={question.frame?.line ?? question.line}
          caption={question.frame ? "Mã Python · Dòng vừa chạy" : "Mã Python · Dòng cần sửa"}
        />
        {question.frame && (
          <div className="activity__quiz-variables">
            <h3>Giá trị hiện tại</h3>
            <VariableList variables={question.frame.variables} />
          </div>
        )}
      </div>
      <form onSubmit={(event) => {
        event.preventDefault();
        if (selected === null || checked) return;
        setChecked(true);
        onCheck(correct);
      }}>
        <fieldset className="activity__choices" disabled={checked}>
          <legend>Chọn một đáp án</legend>
          {question.choices.map((choice) => (
            <label
              key={choice}
              data-selected={selected === choice || undefined}
              data-correct={checked && question.answer === choice || undefined}
            >
              <input type="radio" name={radioGroup} value={choice} checked={selected === choice} onChange={() => setSelected(choice)} />
              <code>{choice}</code>
            </label>
          ))}
        </fieldset>
        <div aria-live="polite">
          {checked && (
            <Feedback correct={correct}>
              {!correct && <p>Đáp án đúng là <code>{question.answer}</code>.</p>}
              <p>{question.explanation}</p>
            </Feedback>
          )}
        </div>
        <div className="activity__buttons">
          {checked ? (
            <button type="button" ref={advanceButton} className="activity__primary" onClick={onAdvance}>
              {last ? "Xem kết quả" : "Câu tiếp theo"}
            </button>
          ) : (
            <button type="submit" className="activity__primary" disabled={selected === null}>Kiểm tra đáp án</button>
          )}
        </div>
      </form>
    </div>
  );
}

function ChoiceGame({ questions, name }: { questions: readonly ChoiceQuestion[]; name: string }) {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [played, setPlayed] = useState(false);
  const question = questions[index];

  return (
    <section className="activity activity__game" aria-label={name}>
      {question ? (
        <>
          <GameHeading key={index} index={index} total={questions.length} title={question.title} prompt={question.prompt} focus={played} />
          <ChoiceRound
            key={index}
            question={question}
            onCheck={(correct) => setScore((previous) => previous + Number(correct))}
            last={index === questions.length - 1}
            onAdvance={() => {
              setPlayed(true);
              setIndex(index + 1);
            }}
          />
        </>
      ) : (
        <GameSummary
          message={`Bạn trả lời đúng ${score}/${questions.length} câu.`}
          onReplay={() => {
            setIndex(0);
            setScore(0);
          }}
        />
      )}
    </section>
  );
}

export default function Activity({ kind, slug }: { kind: ActivityKind; slug: string }) {
  if (kind === "mo-phong") {
    return isSimulationSlug(slug) ? <Simulation key={slug} slug={slug} /> : null;
  }
  if (slug === "xep-lenh") return <OrderGame />;
  if (slug === "doan-buoc") return <SearchPredictionGame />;
  if (slug === "tim-loi") return <ChoiceGame key={slug} questions={DEBUG_ROUNDS} name="Trò chơi tìm lỗi" />;
  return null;
}
