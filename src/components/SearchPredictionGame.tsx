import { useEffect, useReducer, useRef } from "react";
import {
  initialPredictionRun,
  PREDICTION_ROUNDS,
  updatePredictionRun,
} from "../lib/activityGames.ts";
import "./search-prediction.css";

function Bip() {
  return (
    <div className="prediction__bip" aria-hidden="true">
      <div className="prediction__face"><i /><i /><b /></div>
      <span className="prediction__light" />
    </div>
  );
}

export default function SearchPredictionGame() {
  const [run, dispatch] = useReducer(updatePredictionRun, initialPredictionRun);
  const heading = useRef<HTMLHeadingElement>(null);
  const advance = useRef<HTMLButtonElement>(null);
  const hasStarted = useRef(false);
  const total = PREDICTION_ROUNDS.length;
  const index = run.stage === "playing" || run.stage === "feedback" ? run.index : 0;
  const round = PREDICTION_ROUNDS[index];
  const feedback = run.stage === "feedback";
  const ready = run.stage === "ready";
  const finished = run.stage === "finished";
  const correct = feedback && run.selected === round.answer;
  const score = ready ? 0 : run.score;
  const state = feedback ? round.after.search : round.before.search;
  const lastChecked = feedback ? round.answer : round.before.search.checked.at(-1);
  const isBinary = state.method === "binary";
  const method = isBinary ? "Tìm kiếm nhị phân" : "Tìm kiếm tuần tự";
  let range = isBinary ? `Khoảng xét ${state.low}–${state.high}` : "Dò từ trái sang phải";
  if (state.low > state.high) range = "Khoảng đã rỗng";
  if (state.phase === "found") range = `Tìm thấy ở ô ${state.found}`;

  useEffect(() => {
    if (run.stage === "feedback") {
      advance.current?.focus({ preventScroll: true });
    } else if (run.stage !== "ready" || hasStarted.current) {
      heading.current?.focus();
      hasStarted.current = true;
    }
  }, [run.stage, index]);

  const tone = feedback ? (correct ? "hit" : "miss") : finished ? "finish" : "idle";

  return (
    <section className="prediction" data-tone={tone} aria-labelledby="prediction-heading">
      <div className="prediction__cabinet">
        <header className="prediction__hud">
          <span className="prediction__station"><i aria-hidden="true" /> Bíp dò số</span>
          <span className="prediction__score">Điểm <strong>{score} / {total}</strong></span>
        </header>
        <div className="prediction__brief">
          <div>
            <p className="prediction__mode">{ready ? "Thử thách tìm kiếm" : finished ? "Kết quả lượt chơi" : method}</p>
            <h2 id="prediction-heading" tabIndex={-1} ref={heading}>
              {ready ? "Ô nào sẽ sáng tiếp?" : finished ? "Dò số xong rồi!" : round.title}
            </h2>
            {ready ? (
              <p>Quan sát dãy số rồi chọn ô Bíp sẽ kiểm tra tiếp. Mỗi câu ghi nhận một lần chọn và cho 1 điểm nếu đúng.</p>
            ) : finished ? (
              <p>Bạn dự đoán đúng <strong>{score} trên {total} câu</strong>. Mở mô phỏng để xem toàn bộ các bước tìm kiếm.</p>
            ) : (
              <p>
                {lastChecked !== undefined && <>Bíp vừa xét ô <strong>{lastChecked}</strong> có số <strong>{state.values[lastChecked]}</strong>. </>}
                Số cần tìm là <strong>{state.target}</strong>.
                {!feedback && " Chọn ô sẽ xét tiếp."}
              </p>
            )}
          </div>
          <div className="prediction__radar" aria-hidden="true">
            <Bip />
            <span className="prediction__signal" />
          </div>
        </div>
        <div className="prediction__progress">
          <span>{finished ? "Đã hoàn thành" : ready ? `${total} câu` : `Câu ${index + 1} / ${total}`}</span>
          <div className="prediction__ticks" aria-hidden="true">
            {PREDICTION_ROUNDS.map((item, position) => (
              <i
                key={item.title}
                data-step={finished || (!ready && position < index) ? "done" : !ready && position === index ? (feedback ? tone : "active") : undefined}
              />
            ))}
          </div>
        </div>
      </div>

      {ready || finished ? (
        <div className="prediction__actions">
          <button
            type="button"
            className="game-button primary"
            onClick={() => dispatch({ type: ready ? "start" : "replay" })}
          >
            {ready ? "Bắt đầu dò" : "Chơi lại"}
          </button>
          {finished && <a className="game-button" href="/mo-phong/tim-kiem/">Xem mô phỏng</a>}
        </div>
      ) : (
        <>
          <div className="prediction__board">
            <div className="prediction__board-heading">
              <strong>{range}</strong>
              <span>Số cần tìm <b>{state.target}</b></span>
            </div>
            <ol className="prediction__rail" aria-label="Các ô trong dãy" role="list">
              {state.values.map((value, cell) => {
                const inRange = isBinary ? cell >= state.low && cell <= state.high : !state.checked.includes(cell);
                const solution = feedback && cell === round.answer;
                const missed = feedback && !correct && cell === run.selected;
                const edge = isBinary && inRange && (cell === state.low || cell === state.high);
                const mark = solution ? "Bíp xét" : missed ? "Bạn chọn" : state.checked.includes(cell) ? "Đã xét" : !inRange ? "Đã loại" : "";
                return (
                  <li
                    key={cell}
                    data-range={inRange || undefined}
                    data-edge={edge || undefined}
                    data-answer={solution ? "yes" : missed ? "miss" : undefined}
                  >
                    <button
                      type="button"
                      className="prediction__cell"
                      aria-label={`Ô ${cell}, giá trị ${value}${mark ? ", " + mark : ""}`}
                      disabled={feedback}
                      onClick={() => dispatch({ type: "select", round: index, index: cell })}
                    >
                      <span className="prediction__index">Ô {cell}</span>
                      <b>{value}</b>
                      <span className="prediction__mark">{mark}</span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
          <div className="prediction__response" role="status">
            {feedback && (
              <>
                <strong>{correct ? "Bắt đúng sóng! +1 điểm" : `Lệch sóng rồi! Bíp sẽ xét ô ${round.answer}.`}</strong>
                <p>{round.probe.explanation} {round.after.search.phase === "inspect" ? "" : round.after.explanation}</p>
              </>
            )}
          </div>
          {feedback && (
            <div className="prediction__actions">
              <button
                ref={advance}
                type="button"
                className="game-button primary"
                onClick={() => dispatch({ type: "advance", round: index })}
              >
                {index + 1 === total ? "Xem kết quả" : "Câu tiếp theo"}
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
