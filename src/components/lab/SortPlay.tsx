import { bubble } from "../../lib/sorting-core";
import "./sprout-lab.css";
import "../../styles/playback-rails.css";


function Sprout({
  value,
  index,

  count,
}: {
  value: number;
  index: number;

  count: number;
}) {
  return (
    <div
      className="sprout-slot"
      data-active="false"
      data-done="false"
      style={{
        transform: "translateX(" + index * 100 + "%)",
        width: 100 / count + "%",
      }}
    >
      <div
        className="sprout-stem"
        style={{
          height: "calc(44px + (100% - 44px) * " + (value - 1) / 8 + ")",
        }}
      >
        <svg className="sprout-leaf" viewBox="0 0 40 24" fill="currentColor">
          <path d="M21 24h-3v-7Q2 17 2 2q15 0 18 12Q24 5 38 6q-1 13-17 13Z" />
          <path
            d="M20 21 10 11M20 21l9-8"
            fill="none"
            stroke="#183425"
            strokeWidth="1.6"
            strokeLinecap="round"
            opacity=".4"
          />
        </svg>
        <svg className="sprout-face" viewBox="0 0 32 16" fill="currentColor">
          <path
            d="M4 7q3-6 6 0M22 7q3-6 6 0"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
          />

          <g className="sprout-eyes">
            <rect x="5" y="2" width="4" height="7" rx="2" />
            <rect x="23" y="2" width="4" height="7" rx="2" />
          </g>

          <circle cx="16" cy="11" r="2.5" />

          <path
            d="M12 10q4 6 8 0"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
        <b>{value}</b>
      </div>
    </div>
  );
}

export default function SortPlay() {
  const values = [6, 2, 8, 4, 7, 1, 5];
  const total = bubble.run(values.join(" ")).length - 1;
  return (
    <>
      <div className="sprout-switch" role="group" aria-label="Chọn bàn thử">
        <button aria-pressed="true">
          <svg aria-hidden="true" viewBox="0 0 20 20">
            <path d="M4 16v-4m6 4V8m6 8V4" strokeWidth="3.5" />
          </svg>
          Sắp xếp
        </button>
        <button aria-pressed="false">
          <svg aria-hidden="true" viewBox="0 0 20 20">
            <rect x="3" y="2" width="14" height="16" rx="3" />
            <path d="M7 6h6M7 10h1m4 0h1m-6 4h1m4 0h1" />
          </svg>
          Máy tính 4 bit
        </button>
      </div>

      <section className="sprout-lab" aria-label="Sắp xếp nổi bọt">
        <header>
          <strong>Sắp xếp nổi bọt</strong>
          <a
            href={"/mo-phong/" + bubble.slug + "/?du-lieu=" + values.join("+")}
          >
            Mở mô phỏng ↗
          </a>
        </header>
        <div className="sprout-plot">
          <svg className="sprout-horizon" viewBox="0 0 600 250" preserveAspectRatio="none" aria-hidden="true">
            <circle cx="480" cy="77" r="43" fill="#ffcc71"/>
            <path fill="#75b8b0" opacity=".35" d="M0 137Q84 38 167 110T308 128Q407 56 481 101T600 80V250H0Z"/>
            <path fill="#407567" d="M0 114Q100 88 200 157T405 155Q494 74 600 110V250H0Z"/>
            <path fill="#235045" d="M0 170Q125 83 286 178T600 140V250H0Z"/>
            <g stroke="#a1d9a1" opacity=".55" fill="none" strokeWidth="1.5">
              {[0,12,24,36,48].map(d=><path key={d} transform={"translate(0 "+d+")"} d="M0 179Q125 92 286 187T600 149"/>)}
            </g>
            <g className="sprout-flight">
              <path d="M-4 74Q75 7 125 39C161 62 92 74 110 43Q129 15 194 32" stroke="#b7e1d7" strokeDasharray="5 6" fill="none" strokeWidth="2"/>
              <path d="M184 24l50-9-31 30-3-13Z" fill="#fff7db"/><path d="M200 32l34-17-27 21-4 9Z" fill="#e89d56"/>
            </g>
          </svg>
          <div className="sprout-row" aria-hidden="true">
            {values.map((value, i) => (
              <Sprout key={i} value={value} index={i} count={values.length} />
            ))}
          </div>
          {values.map((value, i) => (
            <label key={i}>
              <input
                type="range"
                min="1"
                max="9"
                aria-label={"Cột " + (i + 1)}
                defaultValue={value}
              />
            </label>
          ))}
        </div>
        <div className="sprout-timeline">
          <input type="range" min="0" max={total} defaultValue="0" aria-label="Tua đến bước sắp xếp" />
          <button className="sprout-prev" aria-label="Bước trước" disabled>←</button><span className="sprout-count">0 / {total}</span>
        </div>
        <div className="sprout-info">
          <span className="sprout-operation" aria-hidden="true">↕</span>
          <p aria-live="polite">Kéo cột để đổi độ cao. Kéo thanh trượt để xem lại từng bước.</p>
        </div>
        <footer>
          <button className="sprout-run"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 3L21 12L6 21Z"/></svg><span>Chạy</span></button>
          <button>Từng bước →</button>
          <button>Đổi dãy</button>
        </footer>
      </section>
    </>
  );
}
