import { useEffect, useRef, useState } from "react";
import type { DragEvent } from "react";
import { puzzles, runCards, matchesScreen, elapsedLabel } from "../lib/monitor";
import "./monitor.css";

function Round({ round, next }: { round: number; next: () => void }) {
  const { prompt, target, cards } = puzzles[round];
  const [order, setOrder] = useState<number[]>([]);
  const [output, setOutput] = useState<string[] | null>(null);
  const [won, setWon] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const started = useRef<number | null>(null);
  useEffect(() => {
    if (won) return;
    const id = window.setInterval(() => {
      if (started.current !== null)
        setSeconds(Math.floor((Date.now() - started.current) / 1000));
    }, 250);
    return () => clearInterval(id);
  }, [won]);
  function edit(nextOrder: number[]) {
    if (won) return;
    if (started.current === null) started.current = Date.now();
    setOrder(nextOrder);
    setOutput(null);
  }
  function insert(index: number, at = order.length) {
    if (!Number.isInteger(index) || index < 0 || index >= cards.length) return;
    const remaining = order.filter((x) => x !== index);
    remaining.splice(Math.min(at, remaining.length), 0, index);
    edit(remaining);
  }
  function drop(event: DragEvent, at = order.length) {
    event.preventDefault();
    event.stopPropagation();
    const value = event.dataTransfer.getData("text/plain");
    if (/^\d+$/.test(value)) insert(Number(value), at);
  }
  function run() {
    const lines = runCards(cards, order);
    setOutput(lines);
    if (matchesScreen(lines, target)) {
      setWon(true);
      if (started.current !== null)
        setSeconds(Math.floor((Date.now() - started.current) / 1000));
    }
  }
  const wrong = output?.findIndex((line, i) => line !== target[i]) ?? -1;
  const differentLine = wrong >= 0 ? wrong + 1 : (output?.length ?? 0) + 1;
  return (
    <section className="monitor-game" data-result={output === null ? "waiting" : won ? "hit" : "miss"}>
      <div className="monitor-heading">
        <h2>
          Đề {round + 1}/{puzzles.length}
        </h2>
        <span title="Tính từ khi đặt thẻ đầu tiên" aria-label={"Thời gian làm bài " + elapsedLabel(seconds)}>
          ◷ {elapsedLabel(seconds)}
        </span>
      </div>
      <p>{prompt}</p>
      <div className="monitor-columns">
        <div>
          <h3>Màn hình mẫu</h3>
          <pre className="target-output">{target.join("\n")}</pre>
          <h3>Thẻ lệnh Python</h3>
          <p>Kéo hoặc bấm thẻ để thêm vào chương trình.</p>
          <div className="card-supply">
            {cards.map((line, i) => (
              <button
                key={i}
                disabled={won || order.includes(i)}
                draggable={!won && !order.includes(i)}
                onDragStart={(e) =>
                  e.dataTransfer.setData("text/plain", String(i))
                }
                onClick={() => insert(i)}
              >
                <code>print({JSON.stringify(line)})</code>
              </button>
            ))}
          </div>
          <h3>Chương trình của bạn</h3>
          <ol
            className="drop-program"
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => drop(e)}
          >
            {order.length === 0 && (
              <li className="placeholder">Thả thẻ đầu tiên vào đây</li>
            )}
            {order.map((index, pos) => (
              <li
                key={index}
                draggable={!won}
                onDragStart={(e) =>
                  e.dataTransfer.setData("text/plain", String(index))
                }
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => drop(e, pos)}
              >
                <code>
                  {pos + 1}. print({JSON.stringify(cards[index])})
                </code>
                <div>
                  <button
                    disabled={won || pos === 0}
                    aria-label={"Đưa dòng " + (pos + 1) + " lên"}
                    onClick={() => insert(index, pos - 1)}
                  >
                    ↑
                  </button>
                  <button
                    disabled={won || pos === order.length - 1}
                    aria-label={"Đưa dòng " + (pos + 1) + " xuống"}
                    onClick={() => insert(index, pos + 1)}
                  >
                    ↓
                  </button>
                  <button
                    disabled={won}
                    aria-label={"Bỏ dòng " + (pos + 1)}
                    onClick={() => edit(order.filter((x) => x !== index))}
                  >
                    ×
                  </button>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <h3>Kết quả chạy</h3>
          <div className="computer-frame">
            <pre aria-label="Kết quả chương trình">
              {output ? output.join("\n") : "▍"}
            </pre>
            <div className="computer-base" aria-hidden="true">
              {output === null ? "●" : won ? "(•‿•)" : "(•_•)"}
            </div>
          </div>
          <p className="monitor-feedback" role="status">
            {output === null
              ? "Màn hình đang chờ lệnh."
              : won
                ? "(•‿•) Khớp rồi! Màn hình xin một tràng vỗ tay."
                : "(•_•) Máy rất nghe lời… xem lại dòng " +
                  differentLine +
                  " nhé."}
          </p>
          <div className="monitor-actions">
            <button
              className="primary"
              disabled={!order.length || won}
              onClick={run}
            >
              Chạy chương trình
            </button>
            {won && (
              <button onClick={next}>
                {round === puzzles.length - 1
                  ? "Chơi lại từ đầu"
                  : "Đề tiếp theo"}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
export default function MonitorGame() {
  const [round, setRound] = useState(0),
    [attempt, setAttempt] = useState(0);
  return (
    <>
      <Round
        key={round + "-" + attempt}
        round={round}
        next={() => setRound((round + 1) % puzzles.length)}
      />
      <button className="monitor-reset" onClick={() => setAttempt(attempt + 1)}>
        Làm lại đề này
      </button>
    </>
  );
}
